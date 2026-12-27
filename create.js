import { request } from './api.js';
import { state } from './state.js';

export async function createProduct(title, price) {
  const newProduct = await request('', 'POST', { title, price });
  state.products.push(newProduct);
}
