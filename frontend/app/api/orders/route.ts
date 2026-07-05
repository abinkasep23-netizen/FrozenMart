import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Orders API ready",
    data: [],
    summary: {
      completed: 0,
      pending: 0,
    },
  })
}

export async function POST(request: Request) {
  const body = await request.json()

  return NextResponse.json({
    success: true,
    message: "Order created",
    data: {
      id: "demo-order-1",
      items: body?.items ?? [],
      status: "pending",
    },
  })
}
