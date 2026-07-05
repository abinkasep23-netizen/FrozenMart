import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Auth API ready",
    data: {
      user: null,
      isAuthenticated: false,
      demoMode: true,
    },
  })
}

export async function POST(request: Request) {
  const body = await request.json()

  return NextResponse.json({
    success: true,
    message: "Auth request received",
    data: {
      email: body?.email ?? null,
      name: body?.name ?? null,
      role: body?.role ?? "customer",
    },
  })
}
