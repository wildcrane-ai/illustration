#!/usr/bin/env node
/**
 * Compress and resize illustrations and web images for delivery.
 *
 * Usage:
 *   node compress-images.mjs <files-or-dirs...> [options]
 *
 * Options:
 *   --format <webp|jpg|png>  Target format (default: webp; inferred from --out file)
 *   --max-width <px>         Maximum pixel width without upscaling (default: 1600, 0 = no resize)
 *   --quality <1-100>        Encoder quality (default: 85)
 *   --out <file-or-dir>      Output file (single input) or directory (default: beside each input)
 *   --replace                Delete source file after writing a different output path
 *   --backend <name>         Force encoder: auto|sharp|cwebp|magick|ffmpeg|pillow|sips|uv-pillow
 */

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const INPUT_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.tif', '.tiff', '.bmp']);
const FORMAT_EXT = { webp: '.webp', jpg: '.jpg', png: '.png' };

function printHelp() {
  console.log(`Usage: node compress-images.mjs <files-or-dirs...> [options]

Options:
  --format <webp|jpg|png>  Target format (default: webp)
  --max-width <px>         Max width in pixels without upscaling (default: 1600, 0 disables)
  --quality <1-100>        Compression quality (default: 85)
  --out <file-or-dir>      Output file or directory (default: beside each input)
  --replace                Remove original file when output path differs
  --backend <name>         Encoder: auto|sharp|cwebp|magick|ffmpeg|pillow|sips|uv-pillow
  -h, --help               Show this help`);
}

function normalizeFormat(raw) {
  const f = String(raw || '').toLowerCase().replace(/^\./, '');
  if (f === 'jpeg') return 'jpg';
  if (f === 'webp' || f === 'jpg' || f === 'png') return f;
  throw new Error(`Unsupported format "${raw}". Use webp, jpg, or png.`);
}

function parseArgs(argv) {
  const args = {
    inputs: [],
    format: null,
    maxWidth: 1600,
    quality: 85,
    out: '',
    replace: false,
    backend: 'auto',
  };

  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') {
      printHelp();
      process.exit(0);
    } else if (a === '--format' || a === '-f') {
      args.format = normalizeFormat(argv[++i]);
    } else if (a === '--max-width' || a === '-w') {
      const n = Number(argv[++i]);
      if (!Number.isFinite(n) || n < 0) throw new Error('--max-width must be a non-negative number.');
      args.maxWidth = Math.round(n);
    } else if (a === '--quality' || a === '-q') {
      const n = Number(argv[++i]);
      if (!Number.isFinite(n) || n < 1 || n > 100) throw new Error('--quality must be between 1 and 100.');
      args.quality = Math.round(n);
    } else if (a === '--out' || a === '-o') {
      args.out = argv[++i] || '';
    } else if (a === '--replace') {
      args.replace = true;
    } else if (a === '--backend') {
      args.backend = String(argv[++i] || 'auto').toLowerCase();
    } else if (a.startsWith('-')) {
      throw new Error(`Unknown option: ${a}`);
    } else {
      args.inputs.push(a);
    }
  }

  if (!args.inputs.length) {
    printHelp();
    throw new Error('Provide at least one input image file or directory.');
  }

  if (!args.format && args.out) {
    const ext = path.extname(args.out).toLowerCase();
    if (ext === '.webp' || ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
      args.format = normalizeFormat(ext);
    }
  }
  if (!args.format) args.format = 'webp';

  return args;
}

function readDimensions(filePath) {
  let fd;
  try {
    fd = fs.openSync(filePath, 'r');
    const stat = fs.fstatSync(fd);
    const len = Math.min(stat.size, 65536);
    const buf = Buffer.alloc(len);
    fs.readSync(fd, buf, 0, len, 0);

    // PNG
    if (len >= 24 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }

    // WebP
    if (len >= 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8X') {
        const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        return { width: w, height: h };
      }
      if (chunk === 'VP8 ' && buf[23] === 0x9d && buf[24] === 0x01 && buf[25] === 0x2a) {
        return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      }
      if (chunk === 'VP8L' && buf[20] === 0x2f) {
        const bits = buf.readUInt32LE(21);
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      }
    }

    // JPEG
    if (len >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let off = 2;
      while (off + 4 < len) {
        while (off < len && buf[off] !== 0xff) off++;
        while (off < len && buf[off] === 0xff) off++;
        if (off >= len) break;
        const marker = buf[off++];
        if (marker === 0xd9 || marker === 0xda) break;
        if (off + 2 > len) break;
        const segLen = buf.readUInt16BE(off);
        const isSof =
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf);
        if (isSof && off + 7 < len) {
          return { width: buf.readUInt16BE(off + 5), height: buf.readUInt16BE(off + 3) };
        }
        if (segLen < 2) break;
        off += segLen;
      }
    }
  } catch {
    // ignore
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
  return null;
}

function resolveSharp() {
  const roots = new Set();
  const addAncestors = (start) => {
    let cur = path.resolve(start);
    for (let i = 0; i < 8; i++) {
      roots.add(cur);
      for (const sub of ['cli', 'web', 'runner']) {
        const cand = path.join(cur, sub);
        if (fs.existsSync(path.join(cand, 'node_modules'))) roots.add(cand);
      }
      const next = path.dirname(cur);
      if (next === cur) break;
      cur = next;
    }
  };
  addAncestors(process.cwd());
  if (process.env.NODE_PATH) {
    for (const p of process.env.NODE_PATH.split(path.delimiter)) {
      if (p) roots.add(p);
    }
  }
  for (const root of roots) {
    try {
      const req = createRequire(path.join(root, 'package.json'));
      const mod = req('sharp');
      return mod?.default || mod;
    } catch {
      // continue
    }
  }
  return null;
}

function run(cmd, cmdArgs) {
  return spawnSync(cmd, cmdArgs, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
}

function hasCmd(cmd, testArgs = ['--version']) {
  const res = run(cmd, testArgs);
  return !res.error && res.status === 0;
}

function detectBackends(format) {
  const available = [];

  const sharpMod = resolveSharp();
  if (sharpMod) available.push({ name: 'sharp', sharp: sharpMod });

  if (format === 'webp' && hasCmd('cwebp', ['-version'])) {
    const help = run('cwebp', ['-longhelp']);
    const sharpYuv = `${help.stdout || ''}${help.stderr || ''}`.includes('-sharp_yuv');
    available.push({ name: 'cwebp', sharpYuv });
  }

  for (const bin of ['magick', 'convert']) {
    if (!hasCmd(bin, ['-version'])) continue;
    if (format === 'webp') {
      const list = run(bin, ['-list', 'format']);
      if (!/\bWEBP\b/i.test(list.stdout || '')) continue;
    }
    available.push({ name: 'magick', bin });
    break;
  }

  if (hasCmd('ffmpeg', ['-version'])) {
    const enc = run('ffmpeg', ['-hide_banner', '-encoders']);
    const out = enc.stdout || '';
    if (format !== 'webp' || /\blibwebp\b/.test(out)) {
      available.push({ name: 'ffmpeg' });
    }
  }

  if (hasCmd('python3', ['-c', `from PIL import Image, features; assert "${format}" != "webp" or features.check("webp")`])) {
    available.push({ name: 'pillow', cmd: 'python3', prefix: [] });
  }

  if (format !== 'webp' && process.platform === 'darwin' && hasCmd('sips', ['--help'])) {
    available.push({ name: 'sips' });
  }

  if (hasCmd('uv', ['--version'])) {
    available.push({ name: 'uv-pillow', cmd: 'uv', prefix: ['run', '--with', 'pillow', 'python'] });
  }

  return available;
}

function pickBackend(format, requested) {
  const available = detectBackends(format);
  if (requested !== 'auto') {
    const hit = available.find((b) => b.name === requested);
    if (!hit) {
      const names = available.map((b) => b.name).join(', ') || 'none';
      throw new Error(`Requested backend "${requested}" is unavailable for ${format}. Available: ${names}`);
    }
    return hit;
  }
  if (!available.length) {
    throw new Error(
      `No ${format} image encoder found. Install one of: cwebp (brew install webp / apt install webp), ImageMagick, FFmpeg with libwebp, Python Pillow, or sharp.`,
    );
  }
  return available[0];
}

function collectFiles(inputs, targetFormat) {
  const targetExt = FORMAT_EXT[targetFormat];
  const files = [];
  for (const raw of inputs) {
    const resolved = path.resolve(raw);
    if (!fs.existsSync(resolved)) throw new Error(`Input not found: ${raw}`);
    const stat = fs.statSync(resolved);
    if (stat.isFile()) {
      const ext = path.extname(resolved).toLowerCase();
      if (!INPUT_EXTS.has(ext)) throw new Error(`Unsupported image file: ${raw}`);
      files.push(resolved);
    } else if (stat.isDirectory()) {
      const entries = fs
        .readdirSync(resolved, { withFileTypes: true })
        .filter((e) => e.isFile() && INPUT_EXTS.has(path.extname(e.name).toLowerCase()))
        .map((e) => path.join(resolved, e.name))
        .sort();
      // In directory mode, avoid double-processing when both source (e.g. .png) and target (.webp) exist.
      const nonTargetStems = new Set(
        entries
          .filter((f) => path.extname(f).toLowerCase() !== targetExt)
          .map((f) => path.basename(f, path.extname(f))),
      );
      for (const f of entries) {
        const ext = path.extname(f).toLowerCase();
        const stem = path.basename(f, ext);
        if (ext === targetExt && nonTargetStems.has(stem)) continue;
        files.push(f);
      }
    }
  }
  if (!files.length) throw new Error('No image files found in the specified input(s).');
  return files;
}

function resolveOutPath(inFile, outArg, format, singleInput) {
  const ext = FORMAT_EXT[format];
  const stem = path.basename(inFile, path.extname(inFile));
  if (!outArg) {
    return path.join(path.dirname(inFile), `${stem}${ext}`);
  }
  const resolvedOut = path.resolve(outArg);
  const looksLikeFile = singleInput && INPUT_EXTS.has(path.extname(resolvedOut).toLowerCase());
  if (looksLikeFile) {
    fs.mkdirSync(path.dirname(resolvedOut), { recursive: true });
    return resolvedOut;
  }
  fs.mkdirSync(resolvedOut, { recursive: true });
  return path.join(resolvedOut, `${stem}${ext}`);
}

const PILLOW_SCRIPT = `
import sys
from PIL import Image, ImageOps

src, dst, fmt, max_w, quality = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
with Image.open(src) as im:
    im = ImageOps.exif_transpose(im)
    if max_w > 0 and im.width > max_w:
        new_h = max(1, round(im.height * (max_w / im.width)))
        im = im.resize((max_w, new_h), Image.Resampling.LANCZOS)
    if fmt == "webp":
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
        im.save(dst, format="WEBP", quality=quality, method=6)
    elif fmt == "jpg":
        if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
            rgba = im.convert("RGBA")
            bg = Image.new("RGB", rgba.size, (255, 255, 255))
            bg.paste(rgba, mask=rgba.getchannel("A"))
            im = bg
        elif im.mode != "RGB":
            im = im.convert("RGB")
        im.save(dst, format="JPEG", quality=quality, optimize=True, progressive=True)
    elif fmt == "png":
        im.save(dst, format="PNG", optimize=True, compress_level=9)
`;

async function encodeImage(backend, inFile, tmpOut, format, maxWidth, quality, srcDims) {
  const needsResize = maxWidth > 0 && srcDims && srcDims.width > maxWidth;

  if (backend.name === 'sharp') {
    let pipe = backend.sharp(inFile).rotate();
    if (maxWidth > 0) {
      pipe = pipe.resize({ width: maxWidth, withoutEnlargement: true });
    }
    if (format === 'webp') {
      pipe = pipe.webp({ quality, effort: 6, smartSubsample: true });
    } else if (format === 'jpg') {
      pipe = pipe.flatten({ background: '#ffffff' }).jpeg({ quality, mozjpeg: true });
    } else if (format === 'png') {
      pipe = pipe.png({ compressionLevel: 9, palette: true, quality });
    }
    await pipe.toFile(tmpOut);
    return;
  }

  if (backend.name === 'cwebp') {
    const cmdArgs = ['-q', String(quality), '-m', '6', '-mt', '-quiet'];
    if (backend.sharpYuv) cmdArgs.push('-sharp_yuv');
    if (needsResize) cmdArgs.push('-resize', String(maxWidth), '0');
    cmdArgs.push(inFile, '-o', tmpOut);
    const res = run('cwebp', cmdArgs);
    if (res.status !== 0) throw new Error(`cwebp failed: ${(res.stderr || res.stdout || '').trim()}`);
    return;
  }

  if (backend.name === 'magick') {
    const cmdArgs = [inFile, '-auto-orient'];
    if (maxWidth > 0) cmdArgs.push('-resize', `${maxWidth}x>`);
    cmdArgs.push('-strip');
    if (format === 'jpg') {
      cmdArgs.push('-background', 'white', '-alpha', 'remove', '-alpha', 'off', '-quality', String(quality));
    } else if (format === 'webp') {
      cmdArgs.push('-quality', String(quality), '-define', 'webp:method=6');
    } else if (format === 'png') {
      cmdArgs.push('-define', 'png:compression-level=9');
    }
    cmdArgs.push(tmpOut);
    const res = run(backend.bin, cmdArgs);
    if (res.status !== 0) throw new Error(`${backend.bin} failed: ${(res.stderr || res.stdout || '').trim()}`);
    return;
  }

  if (backend.name === 'ffmpeg') {
    const cmdArgs = ['-hide_banner', '-loglevel', 'error', '-y', '-i', inFile];
    const filters = [];
    if (maxWidth > 0) filters.push(`scale='min(iw,${maxWidth})':-1:flags=lanczos`);
    if (format === 'jpg') {
      // Map quality 1-100 to FFmpeg mjpeg qscale 31..2
      const qscale = Math.max(2, Math.min(31, Math.round(31 - ((quality - 1) / 99) * 29)));
      if (filters.length) cmdArgs.push('-vf', filters.join(','));
      cmdArgs.push('-frames:v', '1', '-q:v', String(qscale), tmpOut);
    } else if (format === 'webp') {
      if (filters.length) cmdArgs.push('-vf', filters.join(','));
      cmdArgs.push('-frames:v', '1', '-c:v', 'libwebp', '-quality', String(quality), '-compression_level', '6', tmpOut);
    } else {
      if (filters.length) cmdArgs.push('-vf', filters.join(','));
      cmdArgs.push('-frames:v', '1', '-compression_level', '9', tmpOut);
    }
    const res = run('ffmpeg', cmdArgs);
    if (res.status !== 0) throw new Error(`ffmpeg failed: ${(res.stderr || res.stdout || '').trim()}`);
    return;
  }

  if (backend.name === 'pillow' || backend.name === 'uv-pillow') {
    const cmdArgs = [
      ...backend.prefix,
      '-c',
      PILLOW_SCRIPT,
      inFile,
      tmpOut,
      format,
      String(maxWidth),
      String(quality),
    ];
    const res = run(backend.cmd, cmdArgs);
    if (res.status !== 0) throw new Error(`${backend.name} failed: ${(res.stderr || res.stdout || '').trim()}`);
    return;
  }

  if (backend.name === 'sips') {
    const cmdArgs = ['-s', 'format', format === 'jpg' ? 'jpeg' : 'png'];
    if (format === 'jpg') cmdArgs.push('-s', 'formatOptions', String(quality));
    if (needsResize) cmdArgs.push('--resampleWidth', String(maxWidth));
    cmdArgs.push(inFile, '--out', tmpOut);
    const res = run('sips', cmdArgs);
    if (res.status !== 0) throw new Error(`sips failed: ${(res.stderr || res.stdout || '').trim()}`);
    return;
  }

  throw new Error(`Unsupported backend: ${backend.name}`);
}

function fmtBytes(n) {
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  if (n >= 1024) return `${Math.round(n / 1024)} KB`;
  return `${n} B`;
}

function fmtDims(d) {
  return d ? `${d.width}x${d.height}` : '?';
}

async function main() {
  const args = parseArgs(process.argv);
  const files = collectFiles(args.inputs, args.format);
  const backend = pickBackend(args.format, args.backend);
  const single = files.length === 1;

  for (const inFile of files) {
    const outFile = resolveOutPath(inFile, args.out, args.format, single);
    const samePath = path.resolve(inFile) === path.resolve(outFile);
    const srcSize = fs.statSync(inFile).size;
    const srcDims = readDimensions(inFile);
    const needsResize = args.maxWidth > 0 && srcDims && srcDims.width > args.maxWidth;

    const tmpOut = path.join(
      path.dirname(outFile),
      `.compress-tmp-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}${FORMAT_EXT[args.format]}`,
    );

    try {
      await encodeImage(backend, inFile, tmpOut, args.format, args.maxWidth, args.quality, srcDims);
      const outSize = fs.statSync(tmpOut).size;
      if (outSize === 0) throw new Error(`Encoder produced empty output for ${inFile}`);

      if (samePath && !needsResize && outSize >= srcSize) {
        fs.unlinkSync(tmpOut);
        console.log(`${path.relative(process.cwd(), inFile)} (kept original, ${fmtDims(srcDims)}, ${fmtBytes(srcSize)})`);
        continue;
      }

      fs.renameSync(tmpOut, outFile);
      const outDims = readDimensions(outFile);
      const delta = (((outSize - srcSize) / srcSize) * 100).toFixed(1);
      const sign = outSize <= srcSize ? '' : '+';
      if (args.replace && !samePath) fs.unlinkSync(inFile);

      console.log(
        `${path.relative(process.cwd(), inFile)} -> ${path.relative(process.cwd(), outFile)} ` +
          `(${fmtDims(srcDims)} -> ${fmtDims(outDims)}, ${fmtBytes(srcSize)} -> ${fmtBytes(outSize)}, ${sign}${delta}%, via ${backend.name})`,
      );
    } catch (err) {
      try { fs.unlinkSync(tmpOut); } catch {}
      throw err;
    }
  }
}

main().catch((err) => {
  console.error(err.message || String(err));
  process.exit(1);
});
