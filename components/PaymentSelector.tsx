'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { CreditCard, Wallet, Coins } from 'lucide-react'

interface PaymentMethod {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  enabled: boolean
}

interface PaymentSelectorProps {
  methods: PaymentMethod[]
  selectedMethod: string | null
  onSelect: (methodId: string) => void
}

export default function PaymentSelector({ methods, selectedMethod, onSelect }: PaymentSelectorProps) {
  const enabledMethods = methods.filter(method => method.enabled)

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Select Payment Method</h3>
      <div className="space-y-3">
        {enabledMethods.map((method) => (
          <motion.div
            key={method.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card
              className={`cursor-pointer transition-all duration-200 ${
                selectedMethod === method.id
                  ? 'ring-2 ring-indigo-500 bg-indigo-50'
                  : 'hover:shadow-md'
              }`}
              onClick={() => onSelect(method.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {method.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{method.name}</h4>
                    <p className="text-sm text-gray-500">{method.description}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        selectedMethod === method.id
                          ? 'bg-indigo-500 border-indigo-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {selectedMethod === method.id && (
                        <div className="w-full h-full rounded-full bg-white scale-50" />
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      {enabledMethods.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <CreditCard className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No payment methods available. Please connect a payment method in the dashboard.</p>
        </div>
      )}
    </div>
  )
}

// Payment method icons
export const PaymentIcons = {
  stripe: <CreditCard className="w-8 h-8 text-blue-600" />,
  paypal: <Wallet className="w-8 h-8 text-blue-500" />,
  crypto: <Coins className="w-8 h-8 text-orange-500" />,
}
