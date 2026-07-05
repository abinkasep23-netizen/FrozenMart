import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Cart API ready",
    data: [],
    summary: {
      items: 0,
      total: 0,
    },
  })
}

export async function POST(request: Request) {
  const body = await request.json()

  return NextResponse.json({
    success: true,
    message: "Cart item received",
    data: {
      productId: body?.productId ?? null,
      quantity: body?.quantity ?? 1,
    },
  })
}
