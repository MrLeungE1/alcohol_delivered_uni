<template>
	<view class="product-card" @click="$emit('click', product)">
		<view class="product-media">
			<image
				v-if="product.thumb"
				class="product-image"
				:src="product.thumb"
				mode="aspectFit"
			/>
			<view v-else class="product-placeholder" :class="`theme-${product.theme || 'amber'}`">
				<view class="bottle">
					<view class="bottle-cap"></view>
					<view class="bottle-neck"></view>
					<view class="bottle-body">
						<text class="bottle-mark">{{ product.shortName || '酒' }}</text>
					</view>
				</view>
			</view>
			<text v-if="product.tag" class="product-tag">{{ product.tag }}</text>
		</view>

		<view class="product-info">
			<text class="product-name">{{ product.product_name }}</text>
			<text v-if="product.desc" class="product-desc">{{ product.desc }}</text>
			<view class="product-bottom">
				<view class="price-wrap">
					<text class="price-symbol">¥</text>
					<text class="price">{{ formatPrice(product.price) }}</text>
					<text v-if="product.market_price" class="market-price">¥{{ formatPrice(product.market_price) }}</text>
				</view>
				<view class="add-button" @click.stop="$emit('add', product)">
					<text class="add-icon">+</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'ProductCard',
	props: {
		product: {
			type: Object,
			required: true
		}
	},
	methods: {
		formatPrice(value) {
			const number = Number(value || 0)
			return Number.isInteger(number) ? number : number.toFixed(2)
		}
	}
}
</script>

<style scoped>
.product-card {
	display: flex;
	min-height: 224rpx;
	overflow: hidden;
	background: #fff;
	border-radius: 24rpx;
	box-shadow: 0 10rpx 30rpx rgba(35, 24, 13, 0.055);
}

.product-media {
	position: relative;
	flex: 0 0 224rpx;
	width: 224rpx;
	background: #f6f3ee;
}

.product-image,
.product-placeholder {
	width: 100%;
	height: 100%;
	min-height: 224rpx;
}

.product-placeholder {
	display: flex;
	align-items: center;
	justify-content: center;
	background: linear-gradient(145deg, #f7e8cc 0%, #fff9ee 100%);
}

.theme-green {
	background: linear-gradient(145deg, #dce7d5 0%, #f6fbf2 100%);
}

.theme-red {
	background: linear-gradient(145deg, #ead8d2 0%, #fff5f1 100%);
}

.theme-blue {
	background: linear-gradient(145deg, #dbe3e8 0%, #f5f9fb 100%);
}

.bottle {
	display: flex;
	flex-direction: column;
	align-items: center;
	filter: drop-shadow(0 12rpx 10rpx rgba(75, 43, 17, 0.18));
}

.bottle-cap {
	width: 42rpx;
	height: 13rpx;
	background: #b48a4a;
	border-radius: 5rpx 5rpx 2rpx 2rpx;
}

.bottle-neck {
	width: 34rpx;
	height: 36rpx;
	background: #73522e;
}

.bottle-body {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 76rpx;
	height: 116rpx;
	background: linear-gradient(90deg, #4e351e, #8f6940 52%, #533820);
	border-radius: 12rpx 12rpx 18rpx 18rpx;
}

.bottle-mark {
	padding: 7rpx 6rpx;
	font-size: 19rpx;
	font-weight: 700;
	color: #6f1d19;
	background: #f5e8c8;
	border-radius: 4rpx;
}

.product-tag {
	position: absolute;
	top: 14rpx;
	left: 14rpx;
	padding: 7rpx 12rpx;
	font-size: 20rpx;
	line-height: 1;
	color: #fff;
	background: #c92228;
	border-radius: 7rpx;
}

.product-info {
	display: flex;
	flex: 1;
	flex-direction: column;
	min-width: 0;
	padding: 25rpx 22rpx 21rpx;
}

.product-name {
	display: -webkit-box;
	overflow: hidden;
	font-size: 29rpx;
	font-weight: 650;
	line-height: 1.45;
	color: #25211d;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}

.product-desc {
	display: -webkit-box;
	overflow: hidden;
	margin-top: 9rpx;
	font-size: 22rpx;
	line-height: 1.45;
	color: #948b82;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 1;
}

.product-bottom {
	display: flex;
	align-items: flex-end;
	justify-content: space-between;
	margin-top: auto;
	padding-top: 18rpx;
}

.price-wrap {
	display: flex;
	align-items: baseline;
	min-width: 0;
	color: #c92228;
}

.price-symbol {
	font-size: 22rpx;
	font-weight: 700;
}

.price {
	font-size: 36rpx;
	font-weight: 750;
	line-height: 1;
}

.market-price {
	margin-left: 10rpx;
	font-size: 20rpx;
	color: #b6afa8;
	text-decoration: line-through;
}

.add-button {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 54rpx;
	height: 54rpx;
	margin-left: 12rpx;
	background: #c92228;
	border-radius: 50%;
	box-shadow: 0 7rpx 14rpx rgba(201, 34, 40, 0.2);
}

.add-icon {
	margin-top: -4rpx;
	font-size: 42rpx;
	font-weight: 300;
	line-height: 1;
	color: #fff;
}
</style>
