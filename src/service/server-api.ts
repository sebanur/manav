import { headers } from "next/headers";
import type { Locale } from "@/lib/localized";
import type { Basket, Order, Product } from "@/types";

// istek atarken kullanılacak fonksiyon
async function serverGet<T>(
  path: string,
  params: Record<string, string | undefined>,
): Promise<T | null> {
  // istek header'larını getirir
  const requestHeaders = await headers();

  // istek atılacak temal adresi belirle
  const base = process.env.NEXT_PUBLIC_API_URL;

  // istek atılacak url'i belirle
  const url = new URL(path, base);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, value);
  }

  // istek  (çerezlerle kimliğimizi backende iletilir; sepet ve siparişler bu kimliğe göre okunur)
  const res = await fetch(url, {
    cache: "no-store",
    headers: { cookie: requestHeaders.get("cookie") ?? "" },
  });

  console.log("deneme", res);

  // oturum yoksa veya kayıt bulunamadıysa null dön, diğer hatalar fırlatır
  if (res.status === 401 || res.status === 404) return null;
  if (!res.ok)
    throw new Error(`API isteği başarısız oldu: ${path} (${res.status})`);

  return (await res.json()) as T;
}

// ürünleri getir
export async function getGroceries({
  query,
  locale,
}: {
  query?: string;
  locale: Locale;
}) {
  const data = await serverGet<{ groceries: Product[] }>("/api/groceries", {
    query,
    locale,
  });
  return data?.groceries ?? [];
}

// sepetteki ürünleri getir
export async function getCart(locale: Locale) {
  const data = await serverGet<{ cart: Basket }>("/api/cart", { locale });
  return data?.cart ?? { items: [] };
}

// id'si bilinen ürünü getir
export async function getGroceryById(id: string, locale: Locale) {
  const data = await serverGet<{ grocery: Product }>(
    `/api/groceries/${encodeURIComponent(id)}`,
    {
      locale,
    },
  );
  return data?.grocery ?? null;
}

// stripe'tan dönüşte ödeme oturumu özetini getirir
export async function getOrderBySession(session_id: string, locale: Locale) {
  const data = await serverGet<{ order: Order | null }>("/api/orders", {
    session_id,
    locale,
  });

  return data?.order ?? null;
}

// kullanıcıın bütün siparişlerini getirir
export async function getOrders(locale: Locale) {
  const data = await serverGet<{ orders: Order[] }>("/api/orders", { locale });
  return data?.orders ?? [];
}
