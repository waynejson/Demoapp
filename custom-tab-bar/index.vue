<template>
	<view class="tab-bar" :style="{ paddingBottom: safeBottom + 'px' }">
		<view class="tab-bar-inner">
			<view
				v-for="item in tabs"
				:key="item.pagePath"
				class="tab-item"
				:class="{ active: currentTab === item.pagePath, center: item.center }"
				@click="onTab(item)"
			>
				<template v-if="item.center">
					<view class="center-btn">
						<text class="center-icon">+</text>
					</view>
					<text class="tab-text">{{ item.text }}</text>
				</template>
				<template v-else>
					<image class="tab-icon" :src="currentTab === item.pagePath ? item.selectedIconPath : item.iconPath" mode="aspectFit"></image>
					<text class="tab-text">{{ item.text }}</text>
				</template>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const tabs = [
	{ pagePath: 'pages/index/index', text: '首页', iconPath: '/static/tabbar/tab-home.png', selectedIconPath: '/static/tabbar/tab-home-active.png' },
	{ pagePath: 'pages/chart/chart', text: '数据', iconPath: '/static/tabbar/tab-chart.png', selectedIconPath: '/static/tabbar/tab-chart-active.png' },
	{ pagePath: 'pages/add/add', text: '添加', center: true },
	{ pagePath: 'pages/news/news', text: '资讯', iconPath: '/static/tabbar/tab-news.png', selectedIconPath: '/static/tabbar/tab-news-active.png' },
	{ pagePath: 'pages/mine/mine', text: '我的', iconPath: '/static/tabbar/tab-mine.png', selectedIconPath: '/static/tabbar/tab-mine-active.png' }
]

const currentTab = ref('')
const safeBottom = ref(0)

function updateCurrent() {
	const pages = getCurrentPages()
	if (pages.length) {
		const route = pages[pages.length - 1].route
		currentTab.value = route || ''
	}
}

let timer = null
onMounted(() => {
	updateCurrent()
	timer = setInterval(updateCurrent, 200)
	const sys = uni.getSystemInfoSync()
	safeBottom.value = sys.safeAreaInsets ? sys.safeAreaInsets.bottom : 0
})

onUnmounted(() => {
	if (timer) clearInterval(timer)
})

function onTab(item) {
	if (item.center) {
		uni.switchTab({ url: '/' + item.pagePath })
		return
	}
	uni.switchTab({ url: '/' + item.pagePath })
}
</script>

<style scoped>
.tab-bar {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	z-index: 999;
	background: #ffffff;
	border-top: 1rpx solid #f0f0f0;
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.tab-bar-inner {
	display: flex;
	align-items: center;
	justify-content: space-around;
	height: 100rpx;
	padding: 0 20rpx;
}

.tab-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	height: 100rpx;
}

.tab-icon {
	width: 44rpx;
	height: 44rpx;
	margin-bottom: 6rpx;
}

.tab-text {
	font-size: 20rpx;
	color: #999999;
}

.tab-item.active .tab-text {
	color: #6366f1;
}

.tab-item.center {
	position: relative;
	margin-top: -40rpx;
}

.center-btn {
	width: 96rpx;
	height: 96rpx;
	border-radius: 50%;
	background: linear-gradient(135deg, #6366f1, #8b5cf6);
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 24rpx rgba(99, 102, 241, 0.35);
	margin-bottom: 10rpx;
}

.center-icon {
	font-size: 56rpx;
	color: #fff;
	font-weight: 300;
	line-height: 1;
}
</style>
