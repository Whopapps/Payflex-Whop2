'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'

interface PaymentSuccessProps {
  orderId: string
  gateway: string
  amount: string
  currency: string
  onBackToDashboard?: () => void
  onViewOrder?: () => void
}

export default function PaymentSuccess({
  orderId,
  gateway,
  amount,
  currency,
  onBackToDashboard,
  onViewOrder
}: PaymentSuccessProps) {
  const [copied, setCopied] = useState(false)

  const copyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(orderId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy order ID:', err)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-md mx-auto"
    >
      <Card className="text-center">
        <CardHeader className="pb-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto mb-4"
          >
            <CheckCircle className="w-16 h-16 text-green-500" />
          </motion.div>
          <CardTitle className="text-2xl text-green-600">Payment Successful!</CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <p className="text-gray-600">Your payment has been processed successfully</p>
            <div className="text-3xl font-bold text-gray-900">
              {amount} {currency}
            </div>
            <p className="text-sm text-gray-500">via {gateway}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Order ID</p>
                <p className="font-mono text-sm font-semibold">{orderId}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={copyOrderId}
                className="ml-2"
              >
                {copied ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {onBackToDashboard && (
              <Button
                onClick={onBackToDashboard}
                className="w-full"
                variant="outline"
              >
                Back to Dashboard
              </Button>
            )}
            
            {onViewOrder && (
              <Button
                onClick={onViewOrder}
                className="w-full"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View Order Details
              </Button>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xs text-gray-500"
          >
            A confirmation email has been sent to your registered email address.
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
