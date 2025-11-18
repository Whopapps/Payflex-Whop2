'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, CreditCard, Loader2 } from 'lucide-react'
import PaymentSelector, { PaymentIcons } from '@/components/PaymentSelector'
import PaymentSuccess from '@/components/PaymentSuccess'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const STORAGE_KEY = 'payflex-connections'

interface StoredConnection {
  active?: boolean
}

interface PaymentMethod {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  enabled: boolean
}

interface PaymentResult {
  success: boolean
  orderId: string
  gateway: string
}

export default function CheckoutPage() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Mock product data
  const product = {
    name: 'Premium Whop Access',
    description: 'Get access to exclusive content and features',
    price: 29.99,
    currency: 'USD'
  }

  // Mock payment methods - in real app, this would come from dashboard state
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: 'stripe',
      name: 'Credit Card',
      icon: PaymentIcons.stripe,
      description: 'Pay with Visa, Mastercard, or American Express',
      enabled: false
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: PaymentIcons.paypal,
      description: 'Pay with your PayPal account',
      enabled: false
    },
    {
      id: 'crypto',
      name: 'Cryptocurrency',
      icon: PaymentIcons.crypto,
      description: 'Pay with Bitcoin, Ethereum, or other crypto',
      enabled: false
    }
  ])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return
    const parsed = JSON.parse(stored) as Record<string, StoredConnection>
    setPaymentMethods(prev =>
      prev.map(method => ({
        ...method,
        enabled: Boolean(parsed[method.id]?.active)
      }))
    )
  }, [])

  useEffect(() => {
    if (selectedMethod && paymentMethods.some(method => method.id === selectedMethod && method.enabled)) {
      return
    }
    const firstEnabled = paymentMethods.find(method => method.enabled)
    setSelectedMethod(firstEnabled ? firstEnabled.id : null)
  }, [paymentMethods, selectedMethod])

  const handlePayment = async () => {
    if (!selectedMethod) {
      setError('Please select a payment method')
      return
    }

    setIsProcessing(true)
    setError(null)

    try {
      const response = await fetch(`/api/mock/${selectedMethod}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: product.price,
          currency: product.currency,
          method: selectedMethod
        })
      })

      const result = await response.json()

      if (result.success) {
        setPaymentResult(result)
      } else {
        setError(result.error || 'Payment failed')
      }
    } catch (err) {
      setError('Payment processing failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  // Reset payment result when component mounts
  useEffect(() => {
    setPaymentResult(null)
    setError(null)
  }, [])

  if (paymentResult) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <PaymentSuccess
          orderId={paymentResult.orderId}
          gateway={paymentResult.gateway}
          amount={`$${product.price}`}
          currency={product.currency}
          onBackToDashboard={() => window.location.href = '/dashboard'}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
            <div className="w-20" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-8 h-8 text-indigo-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{product.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">${product.price}</div>
                    <div className="text-sm text-gray-500">{product.currency}</div>
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-gray-900">${product.price}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Payment Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <PaymentSelector
                  methods={paymentMethods}
                  selectedMethod={selectedMethod}
                  onSelect={setSelectedMethod}
                />

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-600 bg-red-50 p-3 rounded-lg"
                  >
                    {error}
                  </motion.div>
                )}

                <Button
                  onClick={handlePayment}
                  disabled={!selectedMethod || isProcessing}
                  className="w-full"
                  size="lg"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5 mr-2" />
                      Pay ${product.price}
                    </>
                  )}
                </Button>

                <div className="text-xs text-gray-500 text-center">
                  Your payment information is secure and encrypted.
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
