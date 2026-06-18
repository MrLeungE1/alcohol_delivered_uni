<template>
	<view class="page">
		<view class="profile">
			<text class="name">Hi，欢迎来到酒快送</text>
			<text class="sub">登录后可查看订单、地址和优惠信息</text>
		</view>
		<view class="menu">
			<view v-for="item in menus" :key="item" class="menu-item">{{ item }}</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			menus: ['我的订单', '收货地址', '优惠券', '联系客服']
		}
	}
}
</script>

<style scoped>
.page { min-height: 100vh; padding: 32rpx 24rpx 140rpx; background: #f7f8fa; box-sizing: border-box; }
.profile { background: linear-gradient(135deg, #1f2937, #374151); color: #fff; padding: 40rpx 32rpx; border-radius: 24rpx; }
.name { display: block; font-size: 34rpx; font-weight: 700; }
.sub { display: block; margin-top: 14rpx; font-size: 24rpx; opacity: 0.9; }
.menu { margin-top: 28rpx; background: #fff; border-radius: 24rpx; overflow: hidden; }
.menu-item { padding: 28rpx 24rpx; font-size: 28rpx; color: #222; border-bottom: 1rpx solid #f1f1f1; }
.menu-item:last-child { border-bottom: 0; }
</style>