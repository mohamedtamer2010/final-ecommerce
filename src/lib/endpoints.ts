import { http, take } from "./http";

export const signUp = (body: unknown) => take(http.post("/auth/signup", body));
export const signIn = (body: unknown) => take(http.post("/auth/signin", body));
export const sendResetCode = (email: string) => take(http.post("/auth/forgotPasswords", { email }));
export const checkResetCode = (resetCode: string) => take(http.post("/auth/verifyResetCode", { resetCode }));
export const setNewPassword = (body: unknown) => take(http.put("/auth/resetPassword", body));
export const changePassword = (body: unknown) => take(http.put("/users/changeMyPassword", body));
export const editProfile = (body: unknown) => take(http.put("/users/updateMe/", body));

export const getProducts = (params?: Record<string, unknown>) => take(http.get("/products", { params }));
export const getProduct = (id: string) => take(http.get(`/products/${id}`)).then((res: any) => res.data);

export const getCategories = () => take(http.get("/categories")).then((res: any) => res.data);
export const getCategory = (id: string) => take(http.get(`/categories/${id}`)).then((res: any) => res.data);
export const getCategorySubs = (id: string) =>
  take(http.get(`/categories/${id}/subcategories`)).then((res: any) => res.data);
export const getSubcategory = (id: string) => take(http.get(`/subcategories/${id}`)).then((res: any) => res.data);

export const getBrands = () =>
  take(http.get("/brands", { params: { limit: 100 } })).then((res: any) => res.data);
export const getBrand = (id: string) => take(http.get(`/brands/${id}`)).then((res: any) => res.data);

export const fetchCart = () => take(http.get("/cart"));
export const pushToCart = (productId: string) => take(http.post("/cart", { productId }));
export const setCartCount = (id: string, count: number) => take(http.put(`/cart/${id}`, { count }));
export const dropFromCart = (id: string) => take(http.delete(`/cart/${id}`));
export const emptyCart = () => take(http.delete("/cart"));

export const fetchWishlist = () => take(http.get("/wishlist")).then((res: any) => res.data ?? []);
export const pushToWishlist = (productId: string) => take(http.post("/wishlist", { productId }));
export const dropFromWishlist = (id: string) => take(http.delete(`/wishlist/${id}`));

export const getAddresses = () => take(http.get("/addresses")).then((res: any) => res.data ?? []);
export const saveAddress = (body: unknown) => take(http.post("/addresses", body));
export const deleteAddress = (id: string) => take(http.delete(`/addresses/${id}`));

export const payCash = (cartId: string, shippingAddress: unknown) =>
  take(http.post(`/orders/${cartId}`, { shippingAddress }));
export const payOnline = (cartId: string, shippingAddress: unknown) =>
  take(
    http.post(`/orders/checkout-session/${cartId}`, { shippingAddress }, {
      params: { url: window.location.origin },
    })
  );
export const getUserOrders = (userId: string) => take(http.get(`/orders/user/${userId}`));
