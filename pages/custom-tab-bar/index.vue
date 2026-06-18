<template>
	<view class="tabbar">
		<view 
			v-for="(item,index) in tabList" 
			:key="index"
			class="tab-item"
			@click="switchTab(item)"
		>
			<text class="label" :class="currentPath===item.pagePath?'active':''">{{item.text}}</text>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			tabList: [
				{
					pagePath: "pages/index/index",
					text: "首页"
				},
				{
					pagePath: "pages/category/index",
					text: "分类"
				},
				{
					pagePath: "pages/cart/index",
					text: "购物车"
				},
				{
					pagePath: "pages/mine/index",
					text: "我的"
				}
			],
			currentPath: ""
		}
	},
	mounted() {
		// 实时监听当前页面
		this.getCurrentPage()
	},
	methods: {
		getCurrentPage() {
			const page = getCurrentPages().pop()
			if(page) this.currentPath = page.route
		},
		switchTab(item) {
			if(this.currentPath !== item.pagePath) {
				uni.switchTab({
					url: `/${item.pagePath}`,
					success: ()=>{
						this.currentPath = item.pagePath
					}
				})
			}
		}
	}
}
</script>

<style scoped>
.tabbar {
	display: flex;
	position: fixed;
	bottom: 0;
	left: 0;
	width: 100%;
	height: 100rpx;
	background: #fff;
	border-top: 1rpx solid #eee;
	padding-bottom: env(safe-area-inset-bottom);
}
.tab-item {
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: center;
}
.label {
	font-size: 28rpx;
	color: #666;
}
.active {
	color: #f00;
	font-weight: 600;
}
</style>