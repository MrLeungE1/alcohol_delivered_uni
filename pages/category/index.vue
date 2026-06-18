<template>
	<view class="page">
		<view class="category-fixed">
			<scroll-view class="category-scroll" scroll-x :show-scrollbar="false">
				<view class="category-tabs">
					<view
						v-for="category in categories"
						:key="category.id"
						class="category-tab"
						:class="{ active: activeCategoryId === category.id }"
						@click="selectCategory(category.id)"
					>
						<text>{{ category.cate_name }}</text>
						<view class="active-line"></view>
					</view>
				</view>
			</scroll-view>
		</view>

		<view class="category-summary">
			<text class="summary-title">{{ activeCategory.cate_name }}</text>
			<text class="summary-desc">{{ activeCategory.desc }}</text>
			<text class="summary-count">共 {{ currentProducts.length }} 件商品</text>
		</view>

		<view v-if="currentProducts.length" class="product-list">
			<product-card
				v-for="product in currentProducts"
				:key="product.id"
				:product="product"
				@click="handleProductClick"
				@add="handleAddCart"
			/>
		</view>

		<view v-else class="empty-state">
			<view class="empty-icon">酒</view>
			<text class="empty-title">该分类暂无商品</text>
			<text class="empty-desc">更多好酒正在上架中</text>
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
			activeCategoryId: 1,
			// 对应 POST /category/list
			categories: [
				{ id: 1, cate_name: '啤酒', sort: 1, status: 1, desc: '冰爽畅饮，聚会常备' },
				{ id: 2, cate_name: '白酒', sort: 2, status: 1, desc: '宴请送礼，经典口碑' },
				{ id: 3, cate_name: '葡萄酒', sort: 3, status: 1, desc: '柔顺果香，佐餐微醺' },
				{ id: 4, cate_name: '洋酒', sort: 4, status: 1, desc: '经典风味，调饮收藏' },
				{ id: 5, cate_name: '预调酒', sort: 5, status: 1, desc: '轻松入口，缤纷口味' }
			],
			products: [
				{ id: 101, cate_id: 1, product_name: '青岛经典啤酒 500ml×12听', price: 59, market_price: 72, thumb: '', stock: 128, desc: '麦香清爽 · 聚会常备', tag: '热销', shortName: '青啤', theme: 'green' },
				{ id: 102, cate_id: 1, product_name: '哈尔滨小麦王啤酒 500ml×12听', price: 52, market_price: 65, thumb: '', stock: 86, desc: '泡沫丰富 · 麦香浓郁', shortName: '哈啤', theme: 'blue' },
				{ id: 103, cate_id: 1, product_name: '比利时风味精酿白啤 330ml×6瓶', price: 48, market_price: 58, thumb: '', stock: 42, desc: '柑橘香气 · 清新爽口', tag: '精酿', shortName: '白啤', theme: 'amber' },
				{ id: 201, cate_id: 2, product_name: '贵州酱香型白酒 53度 500ml', price: 198, market_price: 258, thumb: '', stock: 46, desc: '酱香突出 · 醇厚细腻', tag: '推荐', shortName: '酱香', theme: 'red' },
				{ id: 202, cate_id: 2, product_name: '浓香型粮食白酒 52度 500ml', price: 128, market_price: 168, thumb: '', stock: 53, desc: '窖香浓郁 · 绵甜净爽', shortName: '浓香', theme: 'amber' },
				{ id: 301, cate_id: 3, product_name: '法国波尔多干红葡萄酒 750ml', price: 88, market_price: 118, thumb: '', stock: 72, desc: '果香馥郁 · 柔顺平衡', shortName: '干红', theme: 'red' },
				{ id: 302, cate_id: 3, product_name: '莫斯卡托甜白葡萄酒 750ml', price: 78, market_price: 98, thumb: '', stock: 35, desc: '花果香甜 · 清新易饮', shortName: '甜白', theme: 'green' },
				{ id: 401, cate_id: 4, product_name: '苏格兰调和威士忌 700ml', price: 168, market_price: 199, thumb: '', stock: 34, desc: '橡木桶香 · 口感圆润', shortName: '威士忌', theme: 'blue' },
				{ id: 501, cate_id: 5, product_name: '白桃风味低度预调酒 330ml×6罐', price: 45, market_price: 55, thumb: '', stock: 91, desc: '白桃清甜 · 轻松微醺', shortName: '白桃', theme: 'red' }
			]
		}
	},
	computed: {
		activeCategory() {
			return this.categories.find(item => item.id === this.activeCategoryId) || this.categories[0]
		},
		currentProducts() {
			return this.products.filter(item => item.cate_id === this.activeCategoryId)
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
		selectCategory(categoryId) {
			this.activeCategoryId = categoryId
		},
		handleProductClick(product) {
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
	padding: 118rpx 24rpx calc(258rpx + env(safe-area-inset-bottom));
	box-sizing: border-box;
	background: #f5f3f0;
}

.category-fixed {
	position: fixed;
	z-index: 20;
	top: var(--window-top);
	right: 0;
	left: 0;
	padding: 0 22rpx;
	background: rgba(255, 255, 255, 0.97);
	border-bottom: 1rpx solid #eee9e3;
	box-shadow: 0 7rpx 22rpx rgba(44, 35, 28, 0.04);
}

.category-scroll {
	width: 100%;
	white-space: nowrap;
}

.category-tabs {
	display: inline-flex;
	align-items: center;
	height: 96rpx;
	padding-right: 20rpx;
}

.category-tab {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	height: 96rpx;
	margin: 0 25rpx;
	font-size: 27rpx;
	color: #81786f;
	transition: color 0.2s ease;
}

.category-tab:first-child {
	margin-left: 7rpx;
}

.category-tab.active {
	font-weight: 700;
	color: #241f1b;
}

.active-line {
	position: absolute;
	bottom: 13rpx;
	left: 50%;
	width: 0;
	height: 6rpx;
	background: #c92228;
	border-radius: 999rpx;
	transform: translateX(-50%);
	transition: width 0.2s ease;
}

.category-tab.active .active-line {
	width: 36rpx;
}

.category-summary {
	position: relative;
	display: flex;
	flex-direction: column;
	margin-bottom: 23rpx;
	padding: 29rpx 30rpx;
	overflow: hidden;
	background: linear-gradient(125deg, #2e2823, #514437);
	border-radius: 24rpx;
	box-shadow: 0 12rpx 25rpx rgba(52, 40, 30, 0.12);
}

.category-summary::after {
	position: absolute;
	top: -57rpx;
	right: -34rpx;
	width: 190rpx;
	height: 190rpx;
	content: '';
	border: 30rpx solid rgba(255, 255, 255, 0.055);
	border-radius: 50%;
}

.summary-title {
	font-size: 36rpx;
	font-weight: 700;
	color: #fff;
}

.summary-desc {
	margin-top: 8rpx;
	font-size: 23rpx;
	color: rgba(255, 255, 255, 0.67);
}

.summary-count {
	position: absolute;
	z-index: 2;
	right: 29rpx;
	bottom: 28rpx;
	font-size: 20rpx;
	color: #d9bf95;
}

.product-list {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.empty-state {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 100rpx 0;
	color: #a39b94;
}

.empty-icon {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 104rpx;
	height: 104rpx;
	font-size: 31rpx;
	color: #b8aca1;
	background: #e9e4df;
	border-radius: 50%;
}

.empty-title {
	margin-top: 25rpx;
	font-size: 28rpx;
	font-weight: 600;
	color: #756d66;
}

.empty-desc {
	margin-top: 9rpx;
	font-size: 22rpx;
}
</style>
