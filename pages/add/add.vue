<template>
	<view class="page">
		<view class="header">
			<text class="back" @click="goBack">‹</text>
			<text class="title">添加设备</text>
			<text class="placeholder"></text>
		</view>

		<view class="search-box">
			<text class="search-icon">🔍</text>
			<input class="search-input" placeholder="搜索设备名称" />
		</view>

		<view class="category-title">设备分类</view>
		<view class="category-grid">
			<view v-for="item in categories" :key="item.name" class="category-card" @click="onAdd(item)">
				<text class="category-icon">{{ item.icon }}</text>
				<text class="category-name">{{ item.name }}</text>
			</view>
		</view>

		<view class="category-title">快捷场景</view>
		<view class="scene-list">
			<view v-for="item in scenes" :key="item.name" class="scene-item" @click="onAdd(item)">
				<text class="scene-icon">{{ item.icon }}</text>
				<view class="scene-info">
					<text class="scene-name">{{ item.name }}</text>
					<text class="scene-desc">{{ item.desc }}</text>
				</view>
				<text class="scene-arrow">›</text>
			</view>
		</view>
	</view>
</template>

<script setup>
const categories = [
	{ name: '灯光', icon: '💡' },
	{ name: '空调', icon: '❄️' },
	{ name: '窗帘', icon: '🪟' },
	{ name: '安防', icon: '🛡️' },
	{ name: '插座', icon: '🔌' },
	{ name: '摄像头', icon: '📷' }
]

const scenes = [
	{ name: '回家模式', desc: '开门自动开灯、开空调', icon: '🏠' },
	{ name: '睡眠模式', desc: '关闭所有灯光与窗帘', icon: '🌙' },
	{ name: '离家模式', desc: '开启安防、关闭电器', icon: '🚪' }
]

function onAdd(item) {
	uni.showToast({ title: '添加 ' + item.name, icon: 'none' })
}

function goBack() {
	uni.switchTab({ url: '/pages/index/index' })
}
</script>

<style scoped>
.page {
	min-height: 100vh;
	background: #f5f6fa;
	padding: 0 24rpx 40rpx;
}

.header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 88rpx;
	padding-top: var(--status-bar-height, 0);
}

.back {
	font-size: 48rpx;
	color: #1f2937;
	padding: 0 12rpx;
}

.title {
	font-size: 32rpx;
	font-weight: 600;
	color: #1f2937;
}

.placeholder {
	width: 60rpx;
}

.search-box {
	display: flex;
	align-items: center;
	background: #fff;
	border-radius: 48rpx;
	padding: 20rpx 28rpx;
	margin: 20rpx 0 32rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.search-icon {
	font-size: 28rpx;
	margin-right: 16rpx;
	color: #9ca3af;
}

.search-input {
	flex: 1;
	font-size: 28rpx;
	color: #374151;
}

.category-title {
	font-size: 30rpx;
	font-weight: 600;
	color: #1f2937;
	margin: 32rpx 0 20rpx;
}

.category-grid {
	display: flex;
	flex-wrap: wrap;
	gap: 20rpx;
}

.category-card {
	width: calc((100% - 40rpx) / 3);
	background: #fff;
	border-radius: 20rpx;
	padding: 32rpx 0;
	display: flex;
	flex-direction: column;
	align-items: center;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.category-icon {
	font-size: 48rpx;
	margin-bottom: 12rpx;
}

.category-name {
	font-size: 26rpx;
	color: #374151;
}

.scene-list {
	background: #fff;
	border-radius: 20rpx;
	padding: 8rpx 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.scene-item {
	display: flex;
	align-items: center;
	padding: 24rpx 0;
	border-bottom: 1rpx solid #f3f4f6;
}

.scene-item:last-child {
	border-bottom: none;
}

.scene-icon {
	font-size: 40rpx;
	margin-right: 20rpx;
}

.scene-info {
	flex: 1;
}

.scene-name {
	display: block;
	font-size: 28rpx;
	font-weight: 600;
	color: #1f2937;
}

.scene-desc {
	display: block;
	font-size: 22rpx;
	color: #9ca3af;
	margin-top: 4rpx;
}

.scene-arrow {
	font-size: 36rpx;
	color: #d1d5db;
}
</style>
