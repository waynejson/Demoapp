/**
 * 生成 TabBar 占位图标（24x24 PNG）
 * 运行: node scripts/generate-icons.js
 */
const fs = require('fs')
const path = require('path')
const zlib = require('zlib')

function crc32(buf) {
	let c = 0xffffffff
	for (let i = 0; i < buf.length; i++) {
		c ^= buf[i]
		for (let j = 0; j < 8; j++) {
			c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
		}
	}
	return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
	const len = Buffer.alloc(4)
	len.writeUInt32BE(data.length)
	const typeBuf = Buffer.from(type)
	const combined = Buffer.concat([typeBuf, data])
	const crc = Buffer.alloc(4)
	crc.writeUInt32BE(crc32(combined))
	return Buffer.concat([len, combined, crc])
}

function createPng(size, r, g, b) {
	const width = size
	const height = size
	const raw = Buffer.alloc((width * 4 + 1) * height)
	for (let y = 0; y < height; y++) {
		const rowStart = y * (width * 4 + 1)
		raw[rowStart] = 0
		const cx = width / 2
		const cy = height / 2
		const radius = size * 0.38
		for (let x = 0; x < width; x++) {
			const i = rowStart + 1 + x * 4
			const dx = x + 0.5 - cx
			const dy = y + 0.5 - cy
			if (Math.sqrt(dx * dx + dy * dy) <= radius) {
				raw[i] = r
				raw[i + 1] = g
				raw[i + 2] = b
				raw[i + 3] = 255
			} else {
				raw[i + 3] = 0
			}
		}
	}
	const compressed = zlib.deflateSync(raw, { level: 9 })
	const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
	const ihdr = Buffer.alloc(13)
	ihdr.writeUInt32BE(width, 0)
	ihdr.writeUInt32BE(height, 4)
	ihdr[8] = 8
	ihdr[9] = 6
	return Buffer.concat([
		signature,
		chunk('IHDR', ihdr),
		chunk('IDAT', compressed),
		chunk('IEND', Buffer.alloc(0))
	])
}

const icons = [
	['tab-home', [153, 153, 153], [99, 102, 241]],
	['tab-chart', [153, 153, 153], [99, 102, 241]],
	['tab-news', [153, 153, 153], [99, 102, 241]],
	['tab-mine', [153, 153, 153], [99, 102, 241]]
]

const outDir = path.join(__dirname, '..', 'static', 'tabbar')
fs.mkdirSync(outDir, { recursive: true })

for (const [name, normal, active] of icons) {
	fs.writeFileSync(path.join(outDir, `${name}.png`), createPng(48, ...normal))
	fs.writeFileSync(path.join(outDir, `${name}-active.png`), createPng(48, ...active))
}

console.log('TabBar icons generated in static/tabbar/')
