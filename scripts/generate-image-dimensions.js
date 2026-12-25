const fs = require('node:fs')
const path = require('node:path')
const { imageSize } = require('image-size')
const portfolio = require('../app/lib/portfolio.json')

const sources = new Set(portfolio.map(item => item.src))
const directory = path.join(__dirname, '../app/content/case-studies')
for (const file of fs.readdirSync(directory)) {
  if (!file.endsWith('.mdx')) continue
  const content = fs.readFileSync(path.join(directory, file), 'utf8')
  for (const match of content.matchAll(/^!\[[^\]]*\]\(([^)]+)\)/gm)) {
    sources.add(match[1])
  }
}

const dimensions = {}
for (const src of [...sources].sort()) {
  if (!src.startsWith('/')) continue
  try {
    const { width, height, orientation } = imageSize(fs.readFileSync(path.join(__dirname, '../public', src)))
    dimensions[src] = orientation >= 5 ? { width: height, height: width } : { width, height }
  } catch (error) {
    console.warn('Skipping', src, error.message)
  }
}

fs.writeFileSync(path.join(__dirname, '../app/lib/image-dimensions.json'), JSON.stringify(dimensions, null, 2) + '\n')
