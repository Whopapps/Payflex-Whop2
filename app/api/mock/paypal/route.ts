import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { amount, currency, method } = await request.json()

    // Validate required fields
    if (!amount || !currency || !method) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1200))

    // Simulate occasional failures (8% chance)
    if (Math.random() < 0.08) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'PayPal payment failed. Please check your account and try again.',
          gateway: 'paypal'
        },
        { status: 400 }
      )
    }

    // Generate mock order ID
    const orderId = `PF-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    return NextResponse.json({
      success: true,
      orderId,
      gateway: 'PayPal',
      amount,
      currency,
      method,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('PayPal mock API error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        gateway: 'paypal'
      },
      { status: 500 }
    )
  }
}
