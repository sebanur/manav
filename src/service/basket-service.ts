import type { CustomerInfo } from "@/lib/validation";

// Sepet ve sipariş yazma işlemleri için istemci tarafı çağrılar.
// Okuma işlemleri sunucu bileşenlerinde yapılır.
async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json" },
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data?.message ?? "İstek başarısız oldu");

  return data as T;
}

// sepete yeni ürün ekle
export const addToBasket = (groceryId: string, quantity: number) =>
  request<unknown>("/api/cart", {
    method: "POST",
    body: JSON.stringify({ groceryId, quantity }),
  });

// tek ürün için ödeme oturumu oluştur
export const checkoutSingleItem = (
  groceryId: string,
  quantity: number,
  customerInfo: CustomerInfo,
  locale: string,
) =>
  request<{ url: string }>(`/api/checkout`, {
    method: "POST",
    body: JSON.stringify({
      grocery: groceryId,
      quantity,
      customerInfo,
      locale,
    }),
  });

// bütün sepet için ödeme oturumu oluştur
export const checkoutBasket = (customerInfo: CustomerInfo, locale: string) =>
  request<{ url: string }>("/api/checkout", {
    method: "POST",
    body: JSON.stringify({ customerInfo, locale }),
  });

// sepetteki ürünleri temizle
export const clearBasket = () => request("/api/cart", { method: "DELETE" });

// sepetteki miktarı güncelle
export const updateQuantity = (groceryId: string, quantity: number) =>
  request<unknown>(`/api/cart/item`, {
    method: "PUT",
    body: JSON.stringify({ groceryId, quantity }),
  });

// sepetteki ürünü kaldır
export const removeFromBasket = (groceryId: string) =>
  request<unknown>(
    `/api/cart/item?groceryId=${encodeURIComponent(groceryId)}`,
    { method: "DELETE" },
  );
