const BASE = 'https://fakestoreapi.com'

// Convert API data into one consistent shape used throughout the interface.
function normaliseProduct(product) {
  return {
    ...product,
    thumbnail: product.image,
    images: product.image ? [product.image] : [],
    rating: product.rating?.rate ?? 0,
    ratingCount: product.rating?.count ?? 0,
  }
}

async function request(url, message) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(message)
  return response.json()
}

export async function getProducts() {
  const data = await request(`${BASE}/products`, 'We could not load the products. Please try again.')
  return data.map(normaliseProduct)
}

export async function getProduct(id) {
  const data = await request(`${BASE}/products/${id}`, 'This product could not be found.')
  if (!data || !data.id) throw new Error('This product could not be found.')
  return normaliseProduct(data)
}

export async function getCategories() {
  return request(`${BASE}/products/categories`, 'Categories are temporarily unavailable.')
}

export async function getProductsByCategory(category) {
  const data = await request(`${BASE}/products/category/${encodeURIComponent(category)}`, 'We could not load this category.')
  return data.map(normaliseProduct)
}
