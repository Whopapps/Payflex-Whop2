'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Settings, CreditCard } from 'lucide-react'
import ConnectButton from '@/components/ConnectButton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const STORAGE_KEY = 'payflex-connections'

type PaymentField = {
  id: string
  label: string
  placeholder: string
  type?: string
  helperText?: string
  optional?: boolean
}

type PaymentMethod = {
  id: string
  name: string
  description: string
  fields: PaymentField[]
}

type ConnectionState = {
  connected: boolean
  active: boolean
  credentials: Record<string, string>
  lastUpdated?: string
}

const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'stripe',
    name: 'Stripe',
    description:
      'Accept credit cards, debit cards, and digital wallets worldwide.',
    fields: [
      {
        id: 'publishableKey',
        label: 'Publishable Key',
        placeholder: 'pk_live_...',
      },
      {
        id: 'secretKey',
        label: 'Secret Key',
        placeholder: 'sk_live_...',
      },
      {
        id: 'webhookSecret',
        label: 'Webhook Secret',
        placeholder: 'whsec_...',
        optional: true,
        helperText: 'Optional but recommended for webhook verification.',
      },
    ],
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'Accept PayPal payments and PayPal Credit.',
    fields: [
      {
        id: 'clientId',
        label: 'Client ID',
        placeholder: 'APP-80W284485P519543T',
      },
      {
        id: 'clientSecret',
        label: 'Client Secret',
        placeholder: 'EJz...xyz',
      },
    ],
  },
  {
    id: 'crypto',
    name: 'Crypto Payments',
    description: 'Accept Bitcoin, Ethereum, and other cryptocurrencies.',
    fields: [
      {
        id: 'walletAddress',
        label: 'Primary Wallet Address',
        placeholder: '0xabc123...',
      },
      {
        id: 'network',
        label: 'Preferred Network',
        placeholder: 'Ethereum, Solana, Polygon...',
        optional: true,
      },
    ],
  },
]

export default function DashboardPage() {
  const [connections, setConnections] = useState<Record<string, ConnectionState>>(
    {}
  )

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setConnections(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(connections))
  }, [connections])

  const connectedCount = useMemo(
    () =>
      PAYMENT_METHODS.filter((method) => connections[method.id]?.active).length,
    [connections]
  )

  const handleSaveCredentials = useCallback(
    (methodId: string, credentials: Record<string, string>) => {
      setConnections((prev) => ({
        ...prev,
        [methodId]: {
          connected: true,
          active: true,
          credentials,
          lastUpdated: new Date().toISOString(),
        },
      }))
    },
    []
  )

  const handleDisconnect = useCallback((methodId: string) => {
    setConnections((prev) => ({
      ...prev,
      [methodId]: {
        connected: false,
        active: false,
        credentials: {},
        lastUpdated: new Date().toISOString(),
      },
    }))
  }, [])

  const handleToggleActive = useCallback((methodId: string, active: boolean) => {
    setConnections((prev) => {
      const previous = prev[methodId]
      if (!previous) return prev
      return {
        ...prev,
        [methodId]: {
          ...previous,
          active,
        },
      }
    })
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <h1 className="text-2xl font-bold text-gray-900">PayFlex Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                {connectedCount} of {PAYMENT_METHODS.length} payment methods active
              </div>
              <Link
                href="/checkout"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Test Checkout
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CreditCard className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Connected Methods</p>
                  <p className="text-2xl font-bold text-gray-900">{connectedCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Settings className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Methods</p>
                  <p className="text-2xl font-bold text-gray-900">{PAYMENT_METHODS.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <CreditCard className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Status</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {connectedCount > 0 ? 'Active' : 'Inactive'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Methods</h2>
            <p className="text-gray-600">
              Connect and manage your payment methods. Toggle them on/off as needed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PAYMENT_METHODS.map((method, index) => (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <ConnectButton
                  method={method}
                  connection={connections[method.id]}
                  onSave={(credentials) => handleSaveCredentials(method.id, credentials)}
                  onDisconnect={() => handleDisconnect(method.id)}
                  onToggleActive={(active) => handleToggleActive(method.id, active)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Test Checkout Flow
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Test your payment integration with our demo checkout page.
                </p>
                <Link
                  href="/checkout"
                  className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Go to Checkout →
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Integration Guide
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Learn how to integrate PayFlex with your Whop products.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  View Guide →
                </a>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
