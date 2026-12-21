'use client'

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { Toaster, type ToastItem } from '@/components/toaster'

interface UIContextValue {
  cartOpen: boolean
  lastAddedKey: string | null
  openCart: (addedKey?: string | null) => void
  closeCart: () => void
  notify: (toast: Omit<ToastItem, 'id'>) => void
}

const UIContext = createContext<UIContextValue | null>(null)

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used inside Providers')
  return ctx
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false)
  const [lastAddedKey, setLastAddedKey] = useState<string | null>(null)
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const idRef = useRef(0)

  const dismiss = useCallback((id: number) => setToasts((prev) => prev.filter((item) => item.id !== id)), [])

  const notify = useCallback(
    (toast: Omit<ToastItem, 'id'>) => {
      const id = ++idRef.current
      setToasts([{ ...toast, id }])
      window.setTimeout(() => dismiss(id), toast.action ? 6000 : 3500)
    },
    [dismiss],
  )

  const value = useMemo<UIContextValue>(
    () => ({
      cartOpen,
      lastAddedKey,
      openCart: (addedKey = null) => {
        setLastAddedKey(addedKey)
        setCartOpen(true)
      },
      closeCart: () => setCartOpen(false),
      notify,
    }),
    [cartOpen, lastAddedKey, notify],
  )

  return (
    <UIContext.Provider value={value}>
      {children}
      <CartDrawer />
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </UIContext.Provider>
  )
}
