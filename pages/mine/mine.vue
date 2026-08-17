<template>
	<view class="page">
		<view class="header">
			<text class="title">我的</text>
		</view>

		<view class="body">
			<!-- 一部分 -->
			<view class="left-panel">
				<view class="profile-card">
					<view class="avatar">C</view>
					<view class="profile-info">
						<text class="username">Vtimes 用户</text>
						<text class="level">普通会员</text>
					</view>
				</view>

				<view class="menu-list">
					<view v-for="item in menuList" :key="item.title" class="menu-item" @click="onMenu(item)">
						<text class="menu-icon">{{ item.icon }}</text>
						<text class="menu-title">{{ item.title }}</text>
						<text class="menu-arrow">›</text>
					</view>
				</view>
			</view>

			<!-- 二部分 -->
			<view class="right-panel">
				<view class="float-logo">C</view>
			</view>
		</view>
	</view>
</template>

<script setup>
const menuList = [
	{ icon: '📱', title: '设备管理' },
	{ icon: '👨‍👩‍👧', title: '家庭成员' },
	{ icon: '⚡', title: '能耗报告' },
	{ icon: '🔔', title: '消息通知' },
	{ icon: '⚙️', title: '设置' }
]

function onMenu(item) {
	uni.showToast({ title: item.title, icon: 'none' })
}
</script>

<style scoped>
.page {
	min-height: 100vh;
	background: #f5f6fa;
	padding-bottom: 160rpx;
}

.header {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 88rpx;
	padding-top: var(--status-bar-height, 0);
}

.title {
	font-size: 32rpx;
	font-weight: 600;
	color: #1f2937;
}

.body {
	display: flex;
	height: calc(100vh - 88rpx - var(--status-bar-height, 0));
	padding: 24rpx 0 24rpx 24rpx;
	box-sizing: border-box;
}

.left-panel {
	width: 72%;
	height: 100%;
	background: #fff;
	border-radius: 32rpx 0 0 32rpx;
	padding: 32rpx;
	box-shadow: 8rpx 0 30rpx rgba(0, 0, 0, 0.06);
	z-index: 2;
	overflow-y: auto;
}

.right-panel {
	flex: 1;
	height: 100%;
	background: linear-gradient(180deg, #6366f1 0%, #8b5cf6 100%);
	border-radius: 0 32rpx 32rpx 0;
	display: flex;
	align-items: center;
	justify-content: center;
	position: relative;
}

.profile-card {
	display: flex;
	align-items: center;
	background: #fff;
	border-radius: 24rpx;
	padding: 28rpx;
	margin-bottom: 32rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.avatar {
	width: 88rpx;
	height: 88rpx;
	border-radius: 50%;
	background: #6366f1;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 40rpx;
	font-weight: 700;
	color: #fff;
	margin-right: 20rpx;
}

.profile-info {
	display: flex;
	flex-direction: column;
}

.username {
	font-size: 32rpx;
	font-weight: 700;
	color: #1f2937;
}

.level {
	font-size: 24rpx;
	color: #9ca3af;
	margin-top: 4rpx;
}

.menu-list {
	background: #fff;
	border-radius: 24rpx;
	padding: 0 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.menu-item {
	display: flex;
	align-items: center;
	padding: 32rpx 0;
	border-bottom: 1rpx solid #f3f4f6;
}

.menu-item:last-child {
	border-bottom: none;
}

.menu-icon {
	font-size: 36rpx;
	margin-right: 20rpx;
}

.menu-title {
	flex: 1;
	font-size: 28rpx;
	color: #374151;
}

.menu-arrow {
	font-size: 36rpx;
	color: #d1d5db;
}

.float-logo {
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.25);
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 40rpx;
	font-weight: 700;
	color: #fff;
	border: 2rpx solid rgba(255, 255, 255, 0.4);
}
</style>
