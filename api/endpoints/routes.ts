export const Routes = {
  BASE_URL: 'https://dummyjson.com',

  // ====================
  // Product Routes
  // ====================
  GET_ALL_PRODUCTS: '/products',
  GET_PRODUCT_BY_ID: '/products/{id}',
  GET_PRODUCTS_WITH_LIMIT: '/products?limit={limit}',
  GET_PRODUCTS_SORTED: '/products?sortBy={sortBy}&order={order}',
  GET_ALL_CATEGORIES: '/products/category-list',
  GET_PRODUCTS_BY_CATEGORY: '/products/category/{category}',
  SEARCH_PRODUCTS: '/products/search?q={query}',
  CREATE_PRODUCT: '/products/add',
  UPDATE_PRODUCT: '/products/{id}',
  DELETE_PRODUCT: '/products/{id}',

  // ====================
  // User Routes
  // ====================
  GET_ALL_USERS: '/users',
  GET_USER_BY_ID: '/users/{id}',
  GET_USERS_WITH_LIMIT: '/users?limit={limit}',
  GET_USERS_SORTED: '/users?sortBy={sortBy}&order={order}',
  SEARCH_USERS: '/users/search?q={query}',
  CREATE_USER: '/users/add',
  UPDATE_USER: '/users/{id}',
  DELETE_USER: '/users/{id}',

  // ====================
  // Cart Routes
  // ====================
  GET_ALL_CARTS: '/carts',
  GET_CART_BY_ID: '/carts/{id}',
  GET_USER_CART: '/carts/user/{userId}',
  GET_CARTS_WITH_LIMIT: '/carts?limit={limit}',
  GET_CARTS_SORTED: '/carts?sortBy={sortBy}&order={order}',
  CREATE_CART: '/carts/add',
  UPDATE_CART: '/carts/{id}',
  DELETE_CART: '/carts/{id}',

  // ====================
  // Authentication Routes
  // ====================
  AUTH_LOGIN: '/auth/login',
  AUTH_ME: '/auth/me',
  AUTH_REFRESH: '/auth/refresh',
} as const;

export function buildUrl(
  route: string,
  params: Record<string, string | number> = {},
  baseUrl: string = Routes.BASE_URL
): string {
  let resolvedRoute = route;

  for (const [key, value] of Object.entries(params)) {
    resolvedRoute = resolvedRoute.replace(`{${key}}`, encodeURIComponent(String(value)));
  }

  return `${baseUrl}${resolvedRoute}`;
}