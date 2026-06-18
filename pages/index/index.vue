<template>
	<view class="page">
		<swiper
			class="activity-swiper"
			:indicator-dots="activities.length > 1"
			:autoplay="activities.length > 1"
			:circular="activities.length > 1"
			:interval="4500"
			indicator-color="rgba(255,255,255,.45)"
			indicator-active-color="#ffffff"
		>
			<swiper-item v-for="activity in activities" :key="activity.id">
				<view class="activity-card" :class="`activity-${activity.theme}`">
					<image
						v-if="activity.banner"
						class="activity-image"
						:src="activity.banner"
						mode="aspectFill"
					/>
					<view v-else class="activity-content">
						<text class="activity-eyebrow">{{ activity.eyebrow }}</text>
						<text class="activity-title">{{ activity.activity_name }}</text>
						<text class="activity-desc">{{ activity.desc }}</text>
						<view class="activity-action">
							<text>立即选购</text>
							<text class="activity-arrow">›</text>
						</view>
					</view>
					<view v-if="!activity.banner" class="activity-decoration">
						<view class="glass glass-back"></view>
						<view class="glass glass-front"></view>
					</view>
				</view>
			</swiper-item>
		</swiper>

		<view class="section-header">
			<view>
				<text class="section-title">热销臻品</text>
				<text class="section-subtitle">大家都在买的好酒</text>
			</view>
			<view class="section-mark">
				<text class="mark-line"></text>
				<text class="mark-text">HOT</text>
			</view>
		</view>

		<view class="product-list">
			<product-card
				v-for="product in hotProducts"
				:key="product.id"
				:product="product"
				@click="handleProductClick"
				@add="handleAddCart"
			/>
		</view>

		<floating-cart :count="cartCount" :total="cartTotal" />
	</view>
</template>

<script>
import ProductCard from '@/components/product-card.vue'
import FloatingCart from '@/components/floating-cart.vue'
import { addToCart, cartState, getCartCount, getCartTotal } from '@/utils/cart-store.js'

export default {
	components: {
		ProductCard,
		FloatingCart
	},
	data() {
		return {
			// 对应 GET /wx/product/activity_list，接入接口后直接替换此数组
			activities: [
				{
					id: 1,
					activity_name: '今夜好酒 · 限时直降',
					eyebrow: 'WEEKEND SPECIAL',
					desc: '精选人气酒款，低至 8 折',
					banner: '',
					theme: 'red'
				},
				{
					id: 2,
					activity_name: '精酿啤酒畅饮季',
					eyebrow: 'CRAFT BEER FESTIVAL',
					desc: '满 99 元免配送费',
					banner: '',
					theme: 'gold'
				}
			],
			// 对应 GET /wx/product/hot_list，字段与 openapi.json 保持一致
			hotProducts: [
				{ id: 1, cate_id: 1, product_name: '青岛经典啤酒 500ml×12听', price: 59, market_price: 72, thumb: '', stock: 128, is_hot: 1, desc: '麦香清爽 · 聚会常备', tag: '热销', shortName: '青啤', theme: 'green' },
				{ id: 2, cate_id: 2, product_name: '贵州酱香型白酒 53度 500ml', price: 198, market_price: 258, thumb: '', stock: 46, is_hot: 1, desc: '酱香突出 · 醇厚细腻', tag: '推荐', shortName: '酱香', theme: 'red' },
				{ id: 3, cate_id: 3, product_name: '法国波尔多干红葡萄酒 750ml', price: 88, market_price: 118, thumb: '', stock: 72, is_hot: 1, desc: '果香馥郁 · 柔顺平衡', shortName: '干红', theme: 'amber' },
				{ id: 4, cate_id: 4, product_name: '苏格兰调和威士忌 700ml', price: 168, market_price: 199, thumb: '', stock: 34, is_hot: 1, desc: '橡木桶香 · 口感圆润', shortName: '威士忌', theme: 'blue' }
			]
		}
	},
	computed: {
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
		handleProductClick(product) {
			// 预留商品详情跳转：/wx/product/detail/{product_id}
			console.log('product click', product.id)
		},
		handleAddCart(product) {
			addToCart(product)
			uni.showToast({
				title: '已加入购物车',
				icon: 'none'
			})
		}
	}
}
</script>

<style scoped>
.page {
	min-height: 100vh;
	padding: 24rpx 24rpx calc(258rpx + env(safe-area-inset-bottom));
	box-sizing: border-box;
	background: #f5f3f0;
}

.activity-swiper {
	width: 100%;
	height: 330rpx;
}

.activity-card {
	position: relative;
	height: 100%;
	overflow: hidden;
	border-radius: 28rpx;
	box-shadow: 0 16rpx 36rpx rgba(69, 29, 20, 0.15);
}

.activity-red {
	background: linear-gradient(125deg, #711c1d 0%, #b72a2d 58%, #d85d45 100%);
}

.activity-gold {
	background: linear-gradient(125deg, #32271c 0%, #72552f 58%, #b48a4a 100%);
}

.activity-image {
	width: 100%;
	height: 100%;
}

.activity-content {
	position: relative;
	z-index: 2;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	padding: 45rpx 38rpx;
	color: #fff;
}

.activity-eyebrow {
	font-size: 19rpx;
	letter-spacing: 4rpx;
	opacity: 0.72;
}

.activity-title {
	margin-top: 18rpx;
	font-size: 41rpx;
	font-weight: 750;
	letter-spacing: 1rpx;
}

.activity-desc {
	margin-top: 13rpx;
	font-size: 24rpx;
	opacity: 0.84;
}

.activity-action {
	display: flex;
	align-items: center;
	margin-top: 27rpx;
	padding: 12rpx 21rpx;
	font-size: 22rpx;
	color: #7b2523;
	background: #f8e8cf;
	border-radius: 999rpx;
}

.activity-arrow {
	margin-left: 8rpx;
	font-size: 31rpx;
	line-height: 20rpx;
}

.activity-decoration {
	position: absolute;
	right: 28rpx;
	bottom: -16rpx;
	width: 210rpx;
	height: 280rpx;
	transform: rotate(7deg);
}

.glass {
	position: absolute;
	bottom: 0;
	width: 78rpx;
	background: linear-gradient(90deg, rgba(255,255,255,.15), rgba(255,255,255,.42), rgba(255,255,255,.08));
	border: 3rpx solid rgba(255,255,255,.42);
	border-radius: 15rpx 15rpx 22rpx 22rpx;
	box-shadow: inset 0 -72rpx 0 rgba(238, 184, 78, 0.58);
}

.glass-front {
	right: 8rpx;
	height: 222rpx;
}

.glass-back {
	right: 102rpx;
	bottom: 12rpx;
	height: 182rpx;
	opacity: 0.68;
	transform: rotate(-10deg);
}

.section-header {
	display: flex;
	align-items: flex-end;
	justify-content: space-between;
	margin: 39rpx 5rpx 22rpx;
}

.section-title,
.section-subtitle {
	display: block;
}

.section-title {
	font-size: 36rpx;
	font-weight: 750;
	color: #24201c;
}

.section-subtitle {
	margin-top: 7rpx;
	font-size: 22rpx;
	color: #9b928a;
}

.section-mark {
	display: flex;
	align-items: center;
	margin-bottom: 6rpx;
}

.mark-line {
	width: 34rpx;
	height: 2rpx;
	margin-right: 10rpx;
	background: #c92228;
}

.mark-text {
	font-size: 19rpx;
	font-weight: 700;
	color: #c92228;
	letter-spacing: 2rpx;
}

.product-list {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}
</style>
