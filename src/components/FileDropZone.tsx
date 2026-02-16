'use client'

import { useState, useRef } from 'react'
import { Upload, FileText } from 'lucide-react'
import { cn, formatFileSize } from '@/lib/utils'

interface FileDropZoneProps {
  onFileSelect: (file: File) => void
  accept?: string
  maxSize?: number // in bytes
}

export function FileDropZone({ 
  onFileSelect, 
  accept = ".txt,.csv,.json,.mbox,.eml,.xml", 
  maxSize = 100 * 1024 * 1024 
}: FileDropZoneProps) {
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): boolean => {
    if (file.size > maxSize) {
      setError(`File too large. Maximum size is ${formatFileSize(maxSize)}`)
      return false
    }
    setError(null)
    return true
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files?.[0]) {
      const file = e.dataTransfer.files[0]
      if (validateFile(file)) {
        onFileSelect(file)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files?.[0]) {
      const file = e.target.files[0]
      if (validateFile(file)) {
        onFileSelect(file)
      }
    }
  }

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200",
          dragActive 
            ? "border-[var(--accent)] bg-[var(--accent)]/5 scale-[1.02]" 
            : "border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept}
          onChange={handleChange}
        />
        
        <div className="flex flex-col items-center gap-3">
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
            dragActive ? "bg-[var(--accent)]/20" : "bg-[var(--bg-hover)]"
          )}>
            {dragActive ? (
              <FileText size={24} className="text-[var(--accent)]" />
            ) : (
              <Upload size={24} className="text-[var(--text-tertiary)]" />
            )}
          </div>
          
          <div className="space-y-1">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              Drop files here or click to browse
            </p>
            <p className="text-xs text-[var(--text-tertiary)]">
              Supports TXT, CSV, JSON, MBOX, EML up to {formatFileSize(maxSize)}
            </p>
          </div>
        </div>
      </div>
      
      {error && (
        <p className="mt-2 text-xs text-[var(--color-error)] flex items-center gap-1">
          <span className="inline-block w-1 h-1 rounded-full bg-[var(--color-error)]" />
          {error}
        </p>
      )}
    </div>
  )
}