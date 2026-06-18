<template>
	<view class="page">
		<view v-if="cartItems.length" class="cart-content">
			<view class="cart-header">
				<view>
					<text class="cart-title">购物车</text>
					<text class="cart-subtitle">已选择 {{ cartCount }} 件商品</text>
				</view>
				<text class="cart-total-label">合计 ¥{{ formatPrice(cartTotal) }}</text>
			</view>

			<view class="cart-list">
				<view v-for="item in cartItems" :key="item.id" class="cart-item">
					<view class="item-image-wrap">
						<image v-if="item.thumb" class="item-image" :src="item.thumb" mode="aspectFit" />
						<text v-else class="item-placeholder">{{ item.shortName || '酒' }}</text>
					</view>
					<view class="item-info">
						<text class="item-name">{{ item.product_name }}</text>
						<text class="item-price">¥{{ formatPrice(item.price) }}</text>
					</view>
					<view class="quantity-control">
						<view class="quantity-button" @click="changeQuantity(item.id, -1)">−</view>
						<text class="quantity">{{ item.quantity }}</text>
						<view class="quantity-button active" @click="changeQuantity(item.id, 1)">+</view>
					</view>
				</view>
			</view>

			<view class="checkout-bar">
				<view>
					<text class="checkout-label">合计</text>
					<text class="checkout-price">¥{{ formatPrice(cartTotal) }}</text>
				</view>
				<view class="checkout-button">去结算</view>
			</view>
		</view>

		<view v-else class="empty-box">
			<text class="title">购物车还是空的</text>
			<text class="desc">先去首页挑选几瓶好酒，再回来结算吧。</text>
			<view class="btn" @click="goHome">去首页逛逛</view>
		</view>
	</view>
</template>

<script>
import { cartState, changeCartQuantity, getCartCount, getCartTotal } from '@/utils/cart-store.js'

export default {
	computed: {
		cartItems() {
			return cartState.items
		},
		cartCount() {
			cartState.items
			return getCartCount()
		},
		cartTotal() {
			cartState.items
			return getCartTotal()
		}
	},
	methods: {
		formatPrice(value) {
			return Number(value || 0).toFixed(2)
		},
		changeQuantity(productId, step) {
			changeCartQuantity(productId, step)
		},
		goHome() {
			uni.switchTab({ url: '/pages/index/index' })
		}
	}
}
</script>

<style scoped>
.page { min-height: 100vh; padding: 32rpx 24rpx calc(140rpx + env(safe-area-inset-bottom)); background: #f5f3f0; box-sizing: border-box; }
.cart-content { width: 100%; }
.cart-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 24rpx; }
.cart-title, .cart-subtitle { display: block; }
.cart-title { font-size: 38rpx; font-weight: 750; color: #25211d; }
.cart-subtitle { margin-top: 8rpx; font-size: 22rpx; color: #9b928a; }
.cart-total-label { margin-bottom: 4rpx; font-size: 23rpx; font-weight: 650; color: #c92228; }
.cart-list { display: flex; flex-direction: column; gap: 18rpx; }
.cart-item { display: flex; align-items: center; padding: 20rpx; background: #fff; border-radius: 22rpx; box-shadow: 0 9rpx 24rpx rgba(35, 24, 13, .05); }
.item-image-wrap { display: flex; flex: 0 0 118rpx; align-items: center; justify-content: center; width: 118rpx; height: 118rpx; overflow: hidden; background: #f3eee8; border-radius: 17rpx; }
.item-image { width: 100%; height: 100%; }
.item-placeholder { font-size: 25rpx; font-weight: 700; color: #7b5a38; }
.item-info { flex: 1; min-width: 0; padding: 0 19rpx; }
.item-name { display: -webkit-box; overflow: hidden; font-size: 26rpx; font-weight: 650; line-height: 1.45; color: #2d2925; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.item-price { display: block; margin-top: 13rpx; font-size: 28rpx; font-weight: 700; color: #c92228; }
.quantity-control { display: flex; align-items: center; }
.quantity-button { display: flex; align-items: center; justify-content: center; width: 45rpx; height: 45rpx; font-size: 29rpx; color: #665f58; background: #f1ede9; border-radius: 50%; }
.quantity-button.active { color: #fff; background: #c92228; }
.quantity { min-width: 49rpx; font-size: 25rpx; text-align: center; color: #332e2a; }
.checkout-bar { display: flex; align-items: center; justify-content: space-between; margin-top: 27rpx; padding: 18rpx 18rpx 18rpx 26rpx; color: #fff; background: #332c26; border-radius: 24rpx; box-shadow: 0 15rpx 32rpx rgba(39, 29, 22, .18); }
.checkout-label { margin-right: 10rpx; font-size: 22rpx; color: rgba(255,255,255,.62); }
.checkout-price { font-size: 34rpx; font-weight: 750; }
.checkout-button { padding: 21rpx 35rpx; font-size: 26rpx; font-weight: 650; background: #c92228; border-radius: 17rpx; }
.empty-box { width: 100%; background: #fff; border-radius: 24rpx; padding: 60rpx 32rpx; text-align: center; }
.title { display: block; font-size: 34rpx; color: #222; font-weight: 700; }
.desc { display: block; margin-top: 18rpx; font-size: 24rpx; color: #666; line-height: 1.7; }
.btn { width: 260rpx; margin: 32rpx auto 0; background: #c81e1e; color: #fff; border-radius: 999rpx; padding: 20rpx 0; font-size: 26rpx; }
</style>
