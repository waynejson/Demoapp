/**
 * Canvas 图表绘制工具（纯 Canvas，无第三方依赖）
 */

export function drawBarChart(ctx, options) {
	const {
		width,
		height,
		padding = 40,
		labels = [],
		values = [],
		colors = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#818cf8', '#4f46e5', '#7c3aed']
	} = options

	ctx.clearRect(0, 0, width, height)

	const chartW = width - padding * 2
	const chartH = height - padding * 2 - 20
	const maxVal = Math.max(...values, 1)
	const barGap = 12
	const barW = (chartW - barGap * (values.length - 1)) / values.length
	const baseY = padding + chartH

	ctx.setFillStyle('#f0f0f5')
	ctx.fillRect(padding, baseY, chartW, 1)

	values.forEach((val, i) => {
		const barH = (val / maxVal) * chartH
		const x = padding + i * (barW + barGap)
		const y = baseY - barH

		ctx.setFillStyle(colors[i % colors.length])
		ctx.fillRect(x, y, barW, barH)

		ctx.setFillStyle('#666')
		ctx.setFontSize(11)
		ctx.setTextAlign('center')
		ctx.fillText(String(labels[i] || ''), x + barW / 2, height - 8)

		ctx.setFillStyle('#333')
		ctx.setFontSize(10)
		ctx.fillText(String(val), x + barW / 2, y - 6)
	})
}

export function drawLineChart(ctx, options) {
	const {
		width,
		height,
		padding = 40,
		labels = [],
		values = [],
		lineColor = '#6366f1',
		fillColor = 'rgba(99, 102, 241, 0.15)'
	} = options

	ctx.clearRect(0, 0, width, height)

	const chartW = width - padding * 2
	const chartH = height - padding * 2 - 20
	const maxVal = Math.max(...values, 1)
	const baseY = padding + chartH
	const stepX = values.length > 1 ? chartW / (values.length - 1) : chartW

	const points = values.map((val, i) => ({
		x: padding + i * stepX,
		y: baseY - (val / maxVal) * chartH
	}))

	ctx.beginPath()
	ctx.moveTo(points[0].x, baseY)
	points.forEach(p => ctx.lineTo(p.x, p.y))
	ctx.lineTo(points[points.length - 1].x, baseY)
	ctx.closePath()
	ctx.setFillStyle(fillColor)
	ctx.fill()

	ctx.beginPath()
	ctx.setStrokeStyle(lineColor)
	ctx.setLineWidth(2.5)
	ctx.setLineJoin('round')
	points.forEach((p, i) => {
		if (i === 0) ctx.moveTo(p.x, p.y)
		else ctx.lineTo(p.x, p.y)
	})
	ctx.stroke()

	points.forEach((p, i) => {
		ctx.beginPath()
		ctx.setFillStyle('#fff')
		ctx.arc(p.x, p.y, 5, 0, Math.PI * 2)
		ctx.fill()
		ctx.beginPath()
		ctx.setFillStyle(lineColor)
		ctx.arc(p.x, p.y, 3, 0, Math.PI * 2)
		ctx.fill()

		ctx.setFillStyle('#666')
		ctx.setFontSize(11)
		ctx.setTextAlign('center')
		ctx.fillText(String(labels[i] || ''), p.x, height - 8)
	})
}

export function drawPieChart(ctx, options) {
	const {
		width,
		height,
		data = [],
		colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']
	} = options

	ctx.clearRect(0, 0, width, height)

	const cx = width / 2
	const cy = height / 2 - 10
	const radius = Math.min(width, height) / 2 - 50
	const total = data.reduce((sum, d) => sum + d.value, 0) || 1

	let startAngle = -Math.PI / 2
	data.forEach((item, i) => {
		const sliceAngle = (item.value / total) * Math.PI * 2
		const endAngle = startAngle + sliceAngle

		ctx.beginPath()
		ctx.moveTo(cx, cy)
		ctx.setFillStyle(colors[i % colors.length])
		ctx.arc(cx, cy, radius, startAngle, endAngle)
		ctx.closePath()
		ctx.fill()

		const midAngle = startAngle + sliceAngle / 2
		const labelR = radius * 0.65
		const lx = cx + Math.cos(midAngle) * labelR
		const ly = cy + Math.sin(midAngle) * labelR
		const pct = Math.round((item.value / total) * 100)

		ctx.setFillStyle('#fff')
		ctx.setFontSize(11)
		ctx.setTextAlign('center')
		ctx.fillText(`${pct}%`, lx, ly + 4)

		startAngle = endAngle
	})

	const legendY = height - 20
	const legendItemW = width / data.length
	data.forEach((item, i) => {
		const lx = legendItemW * i + legendItemW / 2
		ctx.setFillStyle(colors[i % colors.length])
		ctx.fillRect(lx - 30, legendY - 6, 10, 10)
		ctx.setFillStyle('#666')
		ctx.setFontSize(10)
		ctx.setTextAlign('left')
		ctx.fillText(item.label, lx - 16, legendY + 2)
	})
}
