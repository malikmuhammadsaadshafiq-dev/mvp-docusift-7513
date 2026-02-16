'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { Mail, Trash2, ChevronDown, Paperclip } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Email {
  id: string
  subject: string
  sender: string
  recipient: string
  date: string
  body: string
  isRead: boolean
  labels: string[]
}

interface EmailCardProps {
  email: Email
  searchQuery: string
  onDelete: (id: string) => void
  onMarkRead: (id: string) => void
}

export function EmailCard({ email, searchQuery, onDelete, onMarkRead }: EmailCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => onDelete(email.id), 200)
  }

  const highlightText = (text: string, query: string) => {
    if (!query) return text
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'))
    return parts.map((part, i) => 
      part.toLowerCase() === query.toLowerCase() ? 
        <mark key={i} className="bg-[var(--accent)]/30 text-[var(--accent)] rounded px-0.5 font-medium">{part}</mark> : 
        part
    )
  }

  // Generate snippet around search match
  const getSnippet = (body: string, query: string) => {
    if (!query) return body.slice(0, 120) + (body.length > 120 ? '...' : '')
    const index = body.toLowerCase().indexOf(query.toLowerCase())
    if (index === -1) return body.slice(0, 120) + '...'
    const start = Math.max(0, index - 40)
    const end = Math.min(body.length, index + query.length + 40)
    const snippet = (start > 0 ? '...' : '') + body.slice(start, end) + (end < body.length ? '...' : '')
    return snippet
  }

  return (
    <div 
      className={cn(
        "group relative rounded-lg border transition-all duration-200",
        isDeleting && "opacity-0 scale-95",
        email.isRead 
          ? "border-[var(--border-default)] bg-[var(--bg-raised)]" 
          : "border-[var(--accent)]/30 bg-[var(--accent)]/5",
        "hover:border-[var(--border-strong)] hover:shadow-sm"
      )}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm text-[var(--text-primary)] truncate">
                {highlightText(email.sender, searchQuery)}
              </span>
              <span className="text-[var(--text-tertiary)] text-xs">→</span>
              <span className="text-xs text-[var(--text-secondary)] truncate">{email.recipient}</span>
              {!email.isRead && (
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] flex-shrink-0" title="Unread" />
              )}
            </div>
            
            <h4 className="text-sm font-medium text-[var(--text-primary)] mb-1.5 line-clamp-1">
              {highlightText(email.subject, searchQuery)}
            </h4>
            
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {highlightText(getSnippet(email.body, searchQuery), searchQuery)}
            </p>
            
            <div className="flex items-center gap-3 mt-3">
              <time className="text-xs text-[var(--text-tertiary)] tabular-nums font-medium">
                {format(new Date(email.date), 'MMM d, yyyy')}
              </time>
              {email.labels.map(label => (
                <span 
                  key={label} 
                  className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--bg-hover)] text-[var(--text-secondary)] border border-[var(--border-default)]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {!email.isRead && (
              <button 
                onClick={(e) => { e.stopPropagation(); onMarkRead(email.id); }}
                className="p-2 rounded-md hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                title="Mark as read"
              >
                <Mail size={16} />
              </button>
            )}
            <button 
              onClick={(e) => { e.stopPropagation(); handleDelete(); }}
              className="p-2 rounded-md hover:bg-[var(--color-error)]/10 text-[var(--text-secondary)] hover:text-[var(--color-error)] transition-colors"
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 rounded-md hover:bg-[var(--bg-hover)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors lg:hidden"
            >
              <ChevronDown size={16} className={cn("transition-transform", isExpanded && "rotate-180")} />
            </button>
          </div>
        </div>
        
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-[var(--border-default)] animate-fade-in">
            <div className="prose prose-sm dark:prose-invert max-w-none text-[var(--text-secondary)] whitespace-pre-wrap">
              {email.body}
            </div>
            <div className="mt-4 flex justify-end">
              <button 
                onClick={() => setIsExpanded(false)}
                className="text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
              >
                Collapse
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}