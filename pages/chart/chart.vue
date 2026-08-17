<template>
	<view class="page">
		<!-- 顶部 -->
		<view class="header-card">
			<text class="header-title">数据图表</text>
			<view class="header-meta">
				<text class="meta-dot"></text>
				<text class="meta-text">已连接 · 368 台设备</text>
			</view>
		</view>

	<!-- 图一 -->
		<view class="card">
			<view class="card-header">
				<text class="card-title">设备使用趋势</text>
				<view class="legend">
					<text class="legend-dot"></text>
					<text class="legend-text">已连接</text>
				</view>
			</view>
			<view class="chart-box">
				<qiun-data-charts
					type="area"
					:chartData="areaChartData"
					:opts="areaOpts"
					canvasId="areaChart"
				/>
			</view>
		</view>

		<!-- 图二 -->
		<view class="card">
			<view class="card-header">
				<text class="card-title">设备使用趋势</text>
				<view class="legend">
					<text class="legend-dot blue"></text>
					<text class="legend-text">活跃量</text>
				</view>
			</view>
			<view class="chart-box">
				<qiun-data-charts
					type="column"
					:chartData="barChartData"
					:opts="barOpts"
					canvasId="barChart"
				/>
			</view>
		</view>

		<!-- 图三 -->
		<view class="card">
			<text class="card-title">本周能耗统计</text>
			<view class="energy-grid">
				<view class="energy-item">
					<text class="energy-label">今日运行</text>
					<view class="energy-row">
						<text class="energy-value">24</text>
						<text class="energy-unit">h</text>
					</view>
					<view class="energy-sub">
						<text class="energy-sub-label">今日运行</text>
						<text class="energy-sub-value">24h</text>
					</view>
				</view>
				<view class="energy-item">
					<text class="energy-label">异常设备</text>
					<view class="energy-row">
						<text class="energy-value">2</text>
					</view>
					<view class="energy-sub">
						<text class="energy-sub-label">节能率</text>
						<text class="energy-sub-value">18%</text>
					</view>
				</view>
			</view>
		</view>

		<button class="refresh-btn" @click="refreshData">刷新数据</button>
	</view>
</template>

<script setup>
import { reactive, ref } from 'vue'

const weekLabels = ['10月', '11月', '12月', '1月', '2月', '3月', '4月']
const areaData = ref([120, 320, 580, 520, 780, 950, 1080])
const barData = ref([280, 420, 360, 400, 520, 480, 300])

const areaChartData = reactive({
	categories: ['0', '100', '200', '300', '400', '500', '600'],
	series: [{ name: '已连接', data: areaData.value }]
})

const barChartData = reactive({
	categories: weekLabels,
	series: [{ name: '活跃量', data: barData.value }]
})

const areaOpts = reactive({
	color: ['#6366f1'],
	padding: [15, 10, 0, 15],
	extra: {
		area: {
			type: 'curve',
			opacity: 0.4,
			addLine: true,
			width: 2,
			gradient: true
		}
	},
	xAxis: { disableGrid: true },
	yAxis: { data: [{ min: 0 }] },
	legend: { show: false }
})

const barOpts = reactive({
	color: ['#6366f1'],
	padding: [15, 15, 0, 5],
	extra: {
		column: {
			type: 'group',
			width: 24,
			activeBgColor: '#000000',
			activeBgOpacity: 0.08
		}
	},
	xAxis: { disableGrid: true },
	yAxis: { data: [{ min: 0 }] },
	legend: { show: false }
})

function randomize() {
	areaData.value = areaData.value.map(() => Math.floor(Math.random() * 900 + 100))
	barData.value = barData.value.map(() => Math.floor(Math.random() * 500 + 200))
}

function refreshData() {
	randomize()
	areaChartData.series[0].data = [...areaData.value]
	barChartData.series[0].data = [...barData.value]
}
</script>

<style scoped>
.page {
	min-height: 100vh;
	background: #f5f6fa;
	padding: 24rpx;
	padding-bottom: 160rpx;
}
.header-card {
	background: linear-gradient(135deg, #6366f1, #8b5cf6);
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
}
.header-title {
	display: block;
	font-size: 36rpx;
	font-weight: 700;
	color: #fff;
	margin-bottom: 12rpx;
}
.header-meta {
	display: flex;
	align-items: center;
}
.meta-dot {
	width: 16rpx;
	height: 16rpx;
	border-radius: 50%;
	background: #10b981;
	margin-right: 12rpx;
}
.meta-text {
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.85);
}
.card {
	background: #fff;
	border-radius: 24rpx;
	padding: 28rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}
.card-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 16rpx;
}
.card-title {
	font-size: 30rpx;
	font-weight: 600;
	color: #1f2937;
}
.legend {
	display: flex;
	align-items: center;
}
.legend-dot {
	width: 16rpx;
	height: 16rpx;
	border-radius: 50%;
	background: #6366f1;
	margin-right: 10rpx;
}
.legend-dot.blue {
	background: #3b82f6;
}
.legend-text {
	font-size: 22rpx;
	color: #6b7280;
}
.chart-box {
	width: 100%;
	height: 420rpx;
}
.energy-grid {
	display: flex;
	gap: 20rpx;
	margin-top: 8rpx;
}
.energy-item {
	flex: 1;
	background: #f9fafb;
	border-radius: 20rpx;
	padding: 24rpx;
}
.energy-label {
	display: block;
	font-size: 24rpx;
	color: #9ca3af;
	margin-bottom: 12rpx;
}
.energy-row {
	display: flex;
	align-items: baseline;
	margin-bottom: 16rpx;
}
.energy-value {
	font-size: 44rpx;
	font-weight: 700;
	color: #1f2937;
}

.energy-unit {
	font-size: 26rpx;
	color: #6b7280;
	margin-left: 4rpx;
}

.energy-sub {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-top: 16rpx;
	border-top: 1rpx solid #e5e7eb;
}

.energy-sub-label {
	font-size: 22rpx;
	color: #9ca3af;
}

.energy-sub-value {
	font-size: 28rpx;
	font-weight: 600;
	color: #6366f1;
}

.refresh-btn {
	background: linear-gradient(135deg, #6366f1, #8b5cf6);
	color: #fff;
	border: none;
	border-radius: 48rpx;
	font-size: 30rpx;
	margin-top: 8rpx;
}

.refresh-btn::after {
	border: none;
}
</style>
