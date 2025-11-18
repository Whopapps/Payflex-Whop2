'use client'

import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

type PaymentField = {
  id: string
  label: string
  placeholder: string
  type?: string
  helperText?: string
  optional?: boolean
}

interface ConnectionState {
  connected: boolean
  active: boolean
  credentials: Record<string, string>
  lastUpdated?: string
}

interface PaymentMethod {
  id: string
  name: string
  description: string
  badgeColor?: string
  fields: PaymentField[]
}

interface ConnectButtonProps {
  method: PaymentMethod
  connection?: ConnectionState
  onSave: (credentials: Record<string, string>) => Promise<void> | void
  onDisconnect: () => void
  onToggleActive: (active: boolean) => void
}

const maskCredential = (value?: string) => {
  if (!value) return 'Not set'
  if (value.length <= 6) return `${value.slice(0, 2)}***`
  return `${value.slice(0, 3)}•••${value.slice(-3)}`
}

export default function ConnectButton({
  method,
  connection,
  onSave,
  onDisconnect,
  onToggleActive,
}: ConnectButtonProps) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const initialValues = useMemo(() => {
    return method.fields.reduce<Record<string, string>>((acc, field) => {
      acc[field.id] = connection?.credentials?.[field.id] ?? ''
      return acc
    }, {})
  }, [connection?.credentials, method.fields])

  useEffect(() => {
    setFormValues(initialValues)
  }, [initialValues])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const missingField = method.fields.find(
      (field) => !field.optional && !formValues[field.id]?.trim()
    )

    if (missingField) {
      setFormError(`Please provide ${missingField.label}`)
      return
    }

    setFormError(null)
    setIsSubmitting(true)

    try {
      await onSave(formValues)
      setDialogOpen(false)
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Unable to save credentials'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDisconnect = () => {
    onDisconnect()
    setDialogOpen(false)
  }

  const handleToggle = () => {
    if (!connection?.connected) return
    onToggleActive(!connection.active)
  }

  const isConnected = Boolean(connection?.connected)
  const isActive = Boolean(connection?.active)

  return (
    <Card
      className={`transition-all duration-200 ${
        isActive ? 'ring-2 ring-green-500 bg-green-50' : ''
      }`}
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between gap-3">
          <span>{method.name}</span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
              isActive
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {isActive ? (
              <>
                <CheckCircle className="w-3.5 h-3.5" />
                Active
              </>
            ) : (
              <>
                <XCircle className="w-3.5 h-3.5" />
                Inactive
              </>
            )}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm text-gray-600">{method.description}</p>

        <div className="flex items-center justify-between rounded-lg border px-3 py-2">
          <span className="text-sm font-medium text-gray-700">Processing</span>
          <button
            type="button"
            aria-label="Toggle payment method"
            onClick={handleToggle}
            disabled={!isConnected}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
              isActive
                ? 'bg-green-500'
                : 'bg-gray-300 dark:bg-gray-600'
            } ${!isConnected ? 'opacity-60 cursor-not-allowed' : ''}`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                isActive ? 'translate-x-5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {isConnected && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <p className="text-xs font-medium uppercase text-gray-500">
              Connected Credentials
            </p>
            <div className="flex flex-wrap gap-2">
              {method.fields.map((field) => (
                <span
                  key={field.id}
                  className="rounded-full border bg-white px-3 py-1 text-xs font-medium text-gray-700"
                >
                  {field.label}:{' '}
                  <span className="font-mono text-[0.7rem] text-gray-500">
                    {maskCredential(connection?.credentials?.[field.id])}
                  </span>
                </span>
              ))}
            </div>
            {connection?.lastUpdated && (
              <p className="text-xs text-gray-500">
                Last updated {new Date(connection.lastUpdated).toLocaleString()}
              </p>
            )}
          </motion.div>
        )}

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <div className="flex gap-2">
            <DialogTrigger asChild>
              <Button className="flex-1">
                {isConnected ? 'Manage' : 'Connect'}
              </Button>
            </DialogTrigger>
            {isConnected && (
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleDisconnect}
              >
                Disconnect
              </Button>
            )}
          </div>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {isConnected ? 'Update credentials' : 'Connect'} {method.name}
              </DialogTitle>
              <DialogDescription>
                Securely store the keys required to process {method.name}{' '}
                payments. Values are kept locally in your browser for this MVP.
              </DialogDescription>
            </DialogHeader>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {method.fields.map((field) => (
                <div key={field.id} className="space-y-1.5">
                  <label
                    htmlFor={`${method.id}-${field.id}`}
                    className="text-sm font-medium text-gray-700"
                  >
                    {field.label}
                    {!field.optional && <span className="text-red-500"> *</span>}
                  </label>
                  <Input
                    id={`${method.id}-${field.id}`}
                    type={field.type ?? 'text'}
                    placeholder={field.placeholder}
                    value={formValues[field.id] ?? ''}
                    onChange={(event) =>
                      setFormValues((prev) => ({
                        ...prev,
                        [field.id]: event.target.value,
                      }))
                    }
                  />
                  {field.helperText && (
                    <p className="text-xs text-gray-500">{field.helperText}</p>
                  )}
                </div>
              ))}

              {formError && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-600"
                >
                  {formError}
                </motion.p>
              )}

              <DialogFooter>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save & Activate'
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
