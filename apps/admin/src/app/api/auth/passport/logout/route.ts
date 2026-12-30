import { NextRequest, NextResponse } from 'next/server'

export async function POST(_request: NextRequest) {
  try {
    // Clear any session data
    // In a real app, you'd clear the session/JWT token here
    
    return NextResponse.json({
      success: true,
      message: 'Logged out successfully'
    })
  } catch {
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    )
  }
}