/**
 * Turns every photo in assets/photos/ into web-ready WebP files.
 *
 *   npm run images
 *
 * - Writes public/images/photos/<name>.webp (1600px) plus smaller <name>-<width>.webp
 *   versions for phones.
 * - Drops all photo metadata, including the GPS location phones save in each picture.
 * - Records each photo's size in src/config/photo-sizes.json so pages don't jump on load.
 *
 * Files in assets/photos/archive/ are kept for later use and are not published.
 */
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = path.join(root, 'assets/photos')
const outputDir = path.join(root, 'public/images/photos')
const MAX_WIDTH = 1600
const SMALL_WIDTHS = [480, 960]
const MAX_BYTES = 250 * 1024

async function encode(image, width) {
  let result
  for (const quality of [80, 72, 64, 56]) {
    result = await image.clone().resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5 }).toBuffer({ resolveWithObject: true })
    if (result.data.length <= MAX_BYTES) break
  }
  return result
}

const files = (await readdir(sourceDir)).filter((file) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(file)).sort()
const names = files.map((file) => path.parse(file).name)
const duplicate = names.find((name, index) => names.indexOf(name) !== index)
if (duplicate) throw new Error(`Two photos are both named "${duplicate}". Rename one of them.`)

await rm(outputDir, { recursive: true, force: true })
await mkdir(outputDir, { recursive: true })

const entries = await Promise.all(files.map(async (file, index) => {
  const name = names[index]
  // rotate() applies the camera orientation before the metadata is dropped.
  const image = sharp(path.join(sourceDir, file)).rotate()
  const full = await encode(image, MAX_WIDTH)
  await writeFile(path.join(outputDir, `${name}.webp`), full.data)

  const widths = SMALL_WIDTHS.filter((width) => width < full.info.width)
  for (const width of widths) {
    await writeFile(path.join(outputDir, `${name}-${width}.webp`), (await encode(image, width)).data)
  }
  console.log(`${name}: ${full.info.width}x${full.info.height}, ${Math.round(full.data.length / 1024)} KB`)
  return [name, { width: full.info.width, height: full.info.height, widths }]
}))
const sizes = Object.fromEntries(entries)

await writeFile(path.join(root, 'src/config/photo-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`)
