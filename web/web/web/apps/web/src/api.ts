const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ||
  "/api/v1";

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price_dirams: number;
  category_id: string | null;
  category_name: string | null;
  brand_name: string | null;
  images: string[];
}

export interface Category {
  id: string;
  parent_id: string | null;
  name_ru: string;
  name_tj: string | null;
  slug: string;
  sort_order: number;
}

export interface CartItem {
  id: string;
  product_id: string;
  variant_id: string | null;
  quantity: number;
  name: string;
  price_dirams: number;
  image: string | null;
}

export interface Cart {
  items: CartItem[];
  subtotalDirams: number;
  currency: "TJS";
}

export interface AuthResponse {
  success: boolean;
  user: {
    id: string;
    telegramId: string;
    fullName: string;
    role: string;
  };
  tokens: {
    accessToken: string;
    refreshToken: string;
    tokenType: "Bearer";
  };
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  accessToken?: string
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const shopApi = {
  getProducts(category?: string, search?: string) {
    const params = new URLSearchParams();

    if (category) params.set("category", category);
    if (search) params.set("search", search);

    const query = params.toString();

    return request<{
      products: Product[];
    }>(`/products${query ? `?${query}` : ""}`);
  },

  getCategories() {
    return request<{
      categories: Category[];
    }>("/categories");
  },

  loginWithTelegram(initData: string) {
    return request<AuthResponse>("/auth/telegram", {
      method: "POST",
      body: JSON.stringify({ initData })
    });
  },

  getCart(accessToken: string) {
    return request<Cart>("/cart", {}, accessToken);
  },

  addToCart(
    accessToken: string,
    productId: string,
    quantity = 1,
    variantId?: string
  ) {
    return request(
      "/cart/items",
      {
        method: "POST",
        body: JSON.stringify({
          productId,
          quantity,
          ...(variantId ? { variantId } : {})
        })
      },
      accessToken
    );
  },

  updateCartItem(
    accessToken: string,
    itemId: string,
    quantity: number
  ) {
    return request(
      `/cart/items/${itemId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ quantity })
      },
      accessToken
    );
  },

  removeCartItem(
    accessToken: string,
    itemId: string
  ) {
    return request(
      `/cart/items/${itemId}`,
      { method: "DELETE" },
      accessToken
    );
  }
};

export function formatPrice(dirams: number): string {
  return `${(dirams / 100).toFixed(2)} TJS`;
}
