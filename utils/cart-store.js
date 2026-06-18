import { reactive } from 'vue'

export const cartState = reactive({
	items: []
})

export function addToCart(product) {
	const current = cartState.items.find(item => item.id === product.id)

	if (current) {
		current.quantity += 1
		return
	}

	cartState.items.push({
		...product,
		quantity: 1
	})
}

export function changeCartQuantity(productId, step) {
	const index = cartState.items.findIndex(item => item.id === productId)
	if (index < 0) return

	const item = cartState.items[index]
	item.quantity += step

	if (item.quantity <= 0) {
		cartState.items.splice(index, 1)
	}
}

export function getCartCount() {
	return cartState.items.reduce((total, item) => total + item.quantity, 0)
}

export function getCartTotal() {
	return cartState.items.reduce((total, item) => {
		return total + Number(item.price || 0) * item.quantity
	}, 0)
}
