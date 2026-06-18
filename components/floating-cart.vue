<template>
	<view v-if="count > 0" class="floating-cart" @click="goCart">
		<view class="cart-icon-wrap">
			<image class="cart-icon" src="/static/cart-active.png" mode="aspectFit" />
			<text class="cart-badge">{{ badgeCount }}</text>
		</view>

		<view class="cart-summary">
			<view class="cart-price">
				<text class="price-symbol">¥</text>
				<text class="price-value">{{ formatPrice(total) }}</text>
			</view>
			<text class="cart-tip">已选 {{ count }} 件商品</text>
		</view>

		<view class="cart-action">
			<text>去购物车</text>
			<text class="action-arrow">›</text>
		</view>
	</view>
</template>

<script>
export default {
	name: 'FloatingCart',
	props: {
		count: {
			type: Number,
			default: 0
		},
		total: {
			type: Number,
			default: 0
		}
	},
	computed: {
		badgeCount() {
			return this.count > 99 ? '99+' : this.count
		}
	},
	methods: {
		formatPrice(value) {
			return Number(value || 0).toFixed(2)
		},
		goCart() {
			uni.switchTab({
				url: '/pages/cart/index'
			})
		}
	}
}
</script>

<style scoped>
.floating-cart {
	position: fixed;
	z-index: 90;
	right: 24rpx;
	bottom: calc(118rpx + env(safe-area-inset-bottom));
	left: 24rpx;
	display: flex;
	align-items: center;
	height: 104rpx;
	padding: 0 14rpx 0 18rpx;
	overflow: visible;
	color: #fff;
	background: linear-gradient(100deg, #29241f 0%, #40372f 100%);
	border: 1rpx solid rgba(255, 255, 255, 0.08);
	border-radius: 24rpx;
	box-shadow: 0 18rpx 42rpx rgba(39, 29, 22, 0.28);
}

.cart-icon-wrap {
	position: relative;
	display: flex;
	flex: 0 0 72rpx;
	align-items: center;
	justify-content: center;
	width: 72rpx;
	height: 72rpx;
	background: #fff6eb;
	border-radius: 50%;
}

.cart-icon {
	width: 42rpx;
	height: 42rpx;
}

.cart-badge {
	position: absolute;
	top: -9rpx;
	right: -9rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	min-width: 34rpx;
	height: 34rpx;
	padding: 0 7rpx;
	font-size: 19rpx;
	font-weight: 700;
	line-height: 34rpx;
	color: #fff;
	text-align: center;
	background: #c92228;
	border: 3rpx solid #39312b;
	border-radius: 999rpx;
}

.cart-summary {
	flex: 1;
	min-width: 0;
	margin-left: 20rpx;
}

.cart-price {
	display: flex;
	align-items: baseline;
}

.price-symbol {
	font-size: 22rpx;
	font-weight: 700;
	color: #f3d6a9;
}

.price-value {
	margin-left: 2rpx;
	font-size: 34rpx;
	font-weight: 750;
	line-height: 1;
	color: #fff;
}

.cart-tip {
	display: block;
	margin-top: 7rpx;
	font-size: 20rpx;
	color: rgba(255, 255, 255, 0.58);
}

.cart-action {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 72rpx;
	padding: 0 25rpx;
	font-size: 25rpx;
	font-weight: 650;
	color: #fff;
	background: #c92228;
	border-radius: 18rpx;
	box-shadow: 0 8rpx 18rpx rgba(201, 34, 40, 0.25);
}

.action-arrow {
	margin-left: 7rpx;
	font-size: 34rpx;
	font-weight: 300;
	line-height: 1;
}
</style>
