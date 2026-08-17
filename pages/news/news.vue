<template>
	<view class="page">
		<view class="header">
			<text class="back" @click="goBack">‹</text>
			<text class="title">智能家居资讯</text>
			<text class="search" @click="onSearch">🔍</text>
		</view>

		<view class="tabs">
			<text
				v-for="tab in tabs"
				:key="tab"
				class="tab-item"
				:class="{ active: currentTab === tab }"
				@click="currentTab = tab"
			>{{ tab }}</text>
		</view>

		<view class="news-grid">
			<view
				v-for="item in filteredList"
				:key="item.id"
				class="news-card"
				@click="openNews(item)"
			>
				<view class="cover-wrap">
					<image class="news-cover" :src="item.cover" mode="aspectFill"></image>
					<text class="news-tag">{{ item.tag }}</text>
				</view>
				<text class="news-title">{{ item.title }}</text>
				<text class="news-desc">{{ item.desc }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'

const tabs = ['推荐', '设备', '安全', '节能']
const currentTab = ref('推荐')

const newsList = ref([
	{
		id: 1,
		category: '推荐',
		tag: '节能',
		title: '如何提升家庭设备联动效率',
		desc: '将智能家居设备场景联动统一管理，轻松实现一键控制。',
		cover: 'https://picsum.photos/seed/smart1/400/300'
	},
	{
		id: 2,
		category: '设备',
		tag: '节电',
		title: '如何提升家庭设备联动效率',
		desc: '通过智能插座与传感器配合，自动切断待机电器电源。',
		cover: 'https://picsum.photos/seed/smart2/400/300'
	},
	{
		id: 3,
		category: '安全',
		tag: '节能',
		title: '安防摄像头安装注意事项',
		desc: '合理规划监控角度与存储方案，确保家庭安全无死角。',
		cover: 'https://picsum.photos/seed/smart3/400/300'
	},
	{
		id: 4,
		category: '节能',
		tag: '节电',
		title: '空调节能使用指南',
		desc: '掌握温度设定与定时开关技巧，夏季用电更省心。',
		cover: 'https://picsum.photos/seed/smart4/400/300'
	},
	{
		id: 5,
		category: '推荐',
		tag: '节能',
		title: '智能家居入门套装推荐',
		desc: '新手搭建智能家居，这几款设备性价比最高。',
		cover: 'https://picsum.photos/seed/smart5/400/300'
	},
	{
		id: 6,
		category: '设备',
		tag: '节电',
		title: '智能门锁选购攻略',
		desc: '从解锁方式到续航管理，选购前必看的几个要点。',
		cover: 'https://picsum.photos/seed/smart6/400/300'
	}
])

const filteredList = computed(() => {
	if (currentTab.value === '推荐') return newsList.value
	return newsList.value.filter(item => item.category === currentTab.value)
})

function openNews(item) {
	uni.showModal({
		title: item.title,
		content: item.desc,
		showCancel: false
	})
}

function onSearch() {
	uni.showToast({ title: '搜索功能演示', icon: 'none' })
}

function goBack() {
	uni.switchTab({ url: '/pages/index/index' })
}
</script>

<style scoped>
.page {
	min-height: 100vh;
	background: #f5f6fa;
	padding: 0 24rpx 160rpx;
}

.header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 88rpx;
	padding-top: var(--status-bar-height, 0);
}

.back,
.search {
	font-size: 40rpx;
	color: #1f2937;
	padding: 0 12rpx;
}

.title {
	font-size: 32rpx;
	font-weight: 600;
	color: #1f2937;
}

.tabs {
	display: flex;
	gap: 16rpx;
	margin: 20rpx 0 24rpx;
}

.tab-item {
	flex-shrink: 0;
	padding: 14rpx 36rpx;
	background: #fff;
	border-radius: 36rpx;
	font-size: 26rpx;
	color: #6b7280;
}

.tab-item.active {
	background: #6366f1;
	color: #fff;
}

.news-grid {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}

.news-card {
	width: calc(50% - 10rpx);
	background: #fff;
	border-radius: 20rpx;
	overflow: hidden;
	margin-bottom: 20rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.cover-wrap {
	position: relative;
	width: 100%;
	height: 220rpx;
}

.news-cover {
	width: 100%;
	height: 100%;
	background: #e5e7eb;
}

.news-tag {
	position: absolute;
	top: 12rpx;
	right: 12rpx;
	font-size: 20rpx;
	color: #fff;
	background: #6366f1;
	padding: 4rpx 14rpx;
	border-radius: 12rpx;
}

.news-title {
	display: block;
	font-size: 26rpx;
	font-weight: 600;
	color: #1f2937;
	line-height: 1.4;
	margin: 16rpx 16rpx 8rpx;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.news-desc {
	display: block;
	font-size: 20rpx;
	color: #9ca3af;
	line-height: 1.4;
	margin: 0 16rpx 16rpx;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}
</style>
