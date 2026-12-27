import ApiClient from '../../../core/ApiClients';
import { CategoryResponse } from '../../../model/CategoryModel';
import { ProductModel, ProductResponse } from '../../../model/ProductModel';

// All network calls for the "commerce" feature (products, categories, ...).

export async function getCategories(): Promise<CategoryResponse> {
  const res = await ApiClient.get<CategoryResponse>('/categories');
  console.log(res.data);
  
  return res.data;
}

export async function getProducts(page = 1): Promise<ProductResponse> {
  const res = await ApiClient.get<ProductResponse>('/products', { params: { page } });
  console.log(res.data);

  return res.data;
}
export async function removeFromWishList(id:string){
  const res=await ApiClient.delete(`/wishlist/${id}`);
  console.log(res.data);
  return res.data
  
}

export async function getWishList(): Promise<{ data: ProductModel[] }> {
  const res = await ApiClient.get('/wishlist');
  return res.data;
}
export async function addToWishList(productId:string): Promise<{ data: ProductModel[] }> {
  const res = await ApiClient.post('/wishlist', { productId });
  return res.data;
}