import type { Product } from '../types';

// Backend API URL: VITE_API_URL if set, otherwise /api on the same origin
const BACKEND_URL = import.meta.env.VITE_API_URL || '/api';
const FALLBACK_API_URL = 'https://fakestoreapi.com';

// Try to fetch from backend first, fall back to Fake Store API
const fetchFromBackend = async (url: string): Promise<any> => {
  try {
    const response = await fetch(`${BACKEND_URL}${url}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      return await response.json();
    }

    // If backend fails, try fallback
    console.warn(`Backend fetch failed (${response.status}), falling back to Fake Store API`);
    return null;
  } catch (error) {
    console.warn(`Backend connection error, falling back to Fake Store API:`, error);
    return null;
  }
};

// Fetch from backend with fallback to Fake Store API
const fetchWithFallback = async (url: string): Promise<any> => {
  // Try backend first
  const data = await fetchFromBackend(url);

  if (data && data.success !== false) {
    return data;
  }

  // Fallback to Fake Store API
  const fallbackResponse = await fetch(`${FALLBACK_API_URL}${url}`);
  if (!fallbackResponse.ok) throw new Error('Failed to fetch data');
  return fallbackResponse.json();
};

// The backend identifies products by MongoDB's _id, Fake Store API by id
const toProduct = (product: Product & { _id?: string }): Product => ({
  ...product,
  id: product._id ?? product.id,
});

export const fetchProducts = async (): Promise<Product[]> => {
  const data = await fetchWithFallback('/products');

  // Backend returns { success: true, count, data: [...] }
  // Fake Store API returns array directly
  if (Array.isArray(data)) {
    return data.map(toProduct);
  }

  if (data && data.data && Array.isArray(data.data)) {
    return data.data.map(toProduct);
  }

  throw new Error('Failed to fetch products');
};

export const fetchProductById = async (id: string): Promise<Product> => {
  const data = await fetchWithFallback(`/products/${id}`);

  // Backend returns { success: true, data: {...} }
  // Fake Store API returns object directly
  if (data && typeof data === 'object' && data.data) {
    return toProduct(data.data);
  }

  if (typeof data === 'object') {
    return toProduct(data);
  }

  throw new Error('Failed to fetch product');
};

export const fetchCategories = async (): Promise<string[]> => {
  // Backend doesn't have categories endpoint, use fallback
  const response = await fetch(`${FALLBACK_API_URL}/products/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
};

export const createOrder = async (orderData: {
  items: Array<{
    productId: Product['id'];
    title: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
}): Promise<any> => {
  // Try backend first
  try {
    const response = await fetch(`${BACKEND_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    if (response.ok) {
      return await response.json();
    }

    console.warn(`Backend order creation failed (${response.status}), trying fallback`);
  } catch (error) {
    console.warn(`Backend connection error for order creation:`, error);
  }

  // Fallback to direct API call (not recommended for production)
  const response = await fetch(`${FALLBACK_API_URL}/carts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(orderData),
  });

  if (!response.ok) throw new Error('Failed to create order');
  return response.json();
};
