const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const pngToIco = require('png-to-ico');

(async () => {
  const src = path.join(__dirname, '..', 'image.png');
  const outDir = path.join(__dirname, '..', 'build');
  const out = path.join(outDir, 'icon.ico');

  if (!fs.existsSync(src)) {
    console.error('missing source image: ' + src);
    console.error('drop image.png at the repo root');
    process.exit(1);
  }

  fs.mkdirSync(outDir, { recursive: true });

  // Re-encode through sharp to guarantee valid PNGs regardless of source format
  const sizes = [16, 32, 48, 64, 128, 256];
  const buffers = await Promise.all(
    sizes.map(size =>
      sharp(src)
        .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer()
    )
  );

  const buf = await pngToIco(buffers);
  fs.writeFileSync(out, buf);
  console.log('wrote ' + out + ' (' + buf.length + ' bytes)');
})().catch(err => {
  console.error(err);
  process.exit(1);
});
