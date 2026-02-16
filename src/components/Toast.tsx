'use client'

import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border min-w-[300px]",
        type === 'success' 
          ? "bg-[var(--color-success)]/10 border-[var(--color-success)]/20 text-[var(--color-success)]" 
          : "bg-[var(--color-error)]/10 border-[var(--color-error)]/20 text-[var(--color-error)]"
      )}>
        {type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
        <span className="text-sm font-medium flex-1 text-[var(--text-primary)]">{message}</span>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded transition-colors"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}