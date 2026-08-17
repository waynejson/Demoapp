<template>
	<view class="page">
		<view class="header-gradient">
			<!--顶部-->
			<view class="header-top">
				<view>
					<text class="greeting">你好，欢迎使用</text>
				</view>
				<view class="notify-btn" @click="onNotify">
					<text class="notify-icon">🔔</text>
					<text class="notify-dot"></text>
				</view>
			</view>
<!--卡片-->
			<view class="stats-card">
				<view class="stats-header">
					<view class="device-icon">📡</view>
					<text class="arrow">›</text>
				</view>
				<view class="stats-row">
					<view class="stat-item">
						<text class="stat-label">设备总数</text>
						<text class="stat-value">1286</text>
					</view>
					<view class="stat-item">
						<text class="stat-label">在线设备</text>
						<text class="stat-value">368</text>
					</view>
					<view class="stat-item">
						<text class="stat-label">能耗</text>
						<text class="stat-value">23.6%</text>
					</view>
				</view>
			</view>
		</view>
		<view class="section">
			<view class="grid">
				<view
					v-for="item in shortcuts"
					:key="item.name"
					class="grid-item"
					@click="onShortcut(item)"
				>
					<view class="grid-icon-wrap" :style="{ background: item.bg }">
						<text class="grid-icon">{{ item.icon }}</text>
					</view>
					<text class="grid-name">{{ item.name }}</text>
				</view>
			</view>
		</view>

		<!-- 第三部分 -->
		<view class="section activity-section">
			<text class="section-title">今日动态</text>
			<view v-for="item in activities" :key="item.id" class="activity-item">
				<view class="activity-icon" :style="{ background: item.bg }">
					<text>{{ item.icon }}</text>
				</view>
				<view class="activity-body">
					<text class="activity-title">{{ item.title }}</text>
					<text class="activity-time">{{ item.time }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
const shortcuts = [
	{ name: '设备总数', icon: '📊', bg: 'rgba(99,102,241,0.12)', tab: '/pages/chart/chart' },
	{ name: '设备状态', icon: '📟', bg: 'rgba(16,185,129,0.12)', tab: '/pages/chart/chart' },
	{ name: '灯光', icon: '💡', bg: 'rgba(245,158,11,0.12)', tab: '' },
	{ name: '空调', icon: '❄️', bg: 'rgba(59,130,246,0.12)', tab: '' },
	{ name: '窗帘', icon: '🪟', bg: 'rgba(139,92,246,0.12)', tab: '' },
	{ name: '安防', icon: '🛡️', bg: 'rgba(236,72,153,0.12)', tab: '' }
]

const activities = [
	{ id: 1, title: '客厅空调已开启，温度 26℃', time: '10 分钟前', icon: '❄️', bg: '#dbeafe' },
	{ id: 2, title: '主卧窗帘已关闭', time: '32 分钟前', icon: '🪟', bg: '#ede9fe' },
	{ id: 3, title: '门铃检测到访客', time: '1 小时前', icon: '🔔', bg: '#fce7f3' },
	{ id: 4, title: '设备能耗日报已生成', time: '2 小时前', icon: '📊', bg: '#e0e7ff' }
]

function onShortcut(item) {
	if (item.tab) {
		uni.switchTab({ url: item.tab })
		return
	}
	uni.showToast({ title: item.name + ' 演示', icon: 'none' })
}

function onNotify() {
	uni.showToast({ title: '暂无新消息', icon: 'none' })
}
</script>

<style scoped>
.page {
	min-height: 100vh;
	background: #f5f6fa;
	padding-bottom: 160rpx;
}

.header-gradient {
	background: linear-gradient(180deg, #6366f1 0%, #8b5cf6 100%);
	padding: 48rpx 24rpx 90rpx;
	border-radius: 0 0 40rpx 40rpx;
}

.header-top {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 32rpx;
}

.greeting {
	font-size: 40rpx;
	font-weight: 700;
	color: #fff;
}

.notify-btn {
	position: relative;
	width: 72rpx;
	height: 72rpx;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.2);
	display: flex;
	align-items: center;
	justify-content: center;
}

.notify-icon {
	font-size: 36rpx;
}

.notify-dot {
	position: absolute;
	top: 14rpx;
	right: 16rpx;
	width: 14rpx;
	height: 14rpx;
	border-radius: 50%;
	background: #ef4444;
	border: 2rpx solid #fff;
}

.stats-card {
	background: rgba(255, 255, 255, 0.18);
	border-radius: 28rpx;
	padding: 28rpx;
	backdrop-filter: blur(10rpx);
	border: 1rpx solid rgba(255, 255, 255, 0.25);
}

.stats-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 20rpx;
}

.device-icon {
	width: 64rpx;
	height: 64rpx;
	border-radius: 16rpx;
	background: rgba(255, 255, 255, 0.25);
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
}

.arrow {
	font-size: 40rpx;
	color: rgba(255, 255, 255, 0.7);
}

.stats-row {
	display: flex;
	justify-content: space-between;
}

.stat-item {
	flex: 1;
}

.stat-label {
	display: block;
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.75);
	margin-bottom: 8rpx;
}

.stat-value {
	display: block;
	font-size: 40rpx;
	font-weight: 700;
	color: #fff;
}

.section {
	margin: -50rpx 24rpx 24rpx;
	background: #fff;
	border-radius: 24rpx;
	padding: 28rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.grid {
	display: flex;
	flex-wrap: wrap;
}

.grid-item {
	width: 33.333%;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 24rpx 0;
}

.grid-icon-wrap {
	width: 96rpx;
	height: 96rpx;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 16rpx;
}

.grid-icon {
	font-size: 44rpx;
}

.grid-name {
	font-size: 26rpx;
	color: #374151;
}

.activity-section {
	margin-top: 24rpx;
}

.section-title {
	display: block;
	font-size: 30rpx;
	font-weight: 600;
	color: #1f2937;
	margin-bottom: 20rpx;
}

.activity-item {
	display: flex;
	align-items: center;
	padding: 20rpx 0;
	border-bottom: 1rpx solid #f3f4f6;
}

.activity-item:last-child {
	border-bottom: none;
}

.activity-icon {
	width: 72rpx;
	height: 72rpx;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	margin-right: 20rpx;
	flex-shrink: 0;
}

.activity-body {
	flex: 1;
}

.activity-title {
	display: block;
	font-size: 28rpx;
	color: #374151;
}

.activity-time {
	display: block;
	font-size: 22rpx;
	color: #9ca3af;
	margin-top: 6rpx;
}
</style>
