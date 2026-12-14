import { type NextRequest, NextResponse } from "next/server";
import { resolveLocale } from "@/lib/localized";
import { getOrderBySession, getOrders } from "@/server/queries";
import { getUserId } from "@/server/user";

// Yalnızca çağıran misafir kullanıcının ödenmiş siparişleri döner.
// session_id verilirse Stripe oturumuna ait tek sipariş ({ order }) döner; henüz yoksa order null'dır.
export async function GET(request: NextRequest) {
  try {
    const userId = await getUserId();
    if (!userId)
      return NextResponse.json(
        { message: "Oturum bulunamadı" },
        { status: 401 },
      );

    const { searchParams } = request.nextUrl;
    const locale = resolveLocale(searchParams.get("locale"));

    const sessionId = searchParams.get("session_id");
    if (sessionId) {
      return NextResponse.json({
        order: await getOrderBySession(sessionId, userId, locale),
      });
    }

    return NextResponse.json({ orders: await getOrders(userId, locale) });
  } catch (error) {
    console.error("Siparişler alınamadı:", error);
    return NextResponse.json(
      { message: "Siparişler alınamadı" },
      { status: 500 },
    );
  }
}
