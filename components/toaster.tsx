'use client'

import { CheckCircle2, Info, X } from 'lucide-react'

export interface ToastItem {
  id: number
  message: string
  tone?: 'success' | 'info'
  action?: { label: string; onClick: () => void }
}

export function Toaster({ toasts, onDismiss }: { toasts: ToastItem[]; onDismiss: (id: number) => void }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex flex-col items-center gap-2 px-4 md:bottom-6"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-lg bg-navy px-4 py-3 text-sm text-navy-foreground shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          {toast.tone === 'info' ? (
            <Info className="size-4 shrink-0" aria-hidden />
          ) : (
            <CheckCircle2 className="size-4 shrink-0" aria-hidden />
          )}
          <span className="flex-1 leading-relaxed">{toast.message}</span>
          {toast.action && (
            <button
              type="button"
              onClick={() => {
                toast.action?.onClick()
                onDismiss(toast.id)
              }}
              className="min-h-11 shrink-0 px-2 font-semibold underline underline-offset-4"
            >
              {toast.action.label}
            </button>
          )}
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="flex size-11 shrink-0 items-center justify-center -mr-2"
            aria-label="Fermer la notification"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      ))}
    </div>
  )
}
