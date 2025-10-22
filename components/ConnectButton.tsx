'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

interface PaymentMethod {
  id: string
  name: string
  description: string
  connected: boolean
  onConnect: () => Promise<void>
  onDisconnect: () => void
}

interface ConnectButtonProps {
  method: PaymentMethod
}

export default function ConnectButton({ method }: ConnectButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleConnect = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      await method.onConnect()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connection failed')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDisconnect = () => {
    method.onDisconnect()
    setError(null)
  }

  return (
    <Card className={`transition-all duration-200 ${method.connected ? 'ring-2 ring-green-500 bg-green-50' : ''}`}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          {method.name}
          {method.connected ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : (
            <XCircle className="w-6 h-6 text-gray-400" />
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">{method.description}</p>
        
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-red-600 bg-red-50 p-2 rounded"
          >
            {error}
          </motion.div>
        )}

        <div className="flex gap-2">
          {method.connected ? (
            <Button
              variant="outline"
              onClick={handleDisconnect}
              className="flex-1"
            >
              Disconnect
            </Button>
          ) : (
            <Button
              onClick={handleConnect}
              disabled={isLoading}
              className="flex-1"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                'Connect'
              )}
            </Button>
          )}
        </div>

        {method.connected && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-sm text-green-600 bg-green-100 p-2 rounded text-center"
          >
            ✓ Connected and ready to accept payments
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
