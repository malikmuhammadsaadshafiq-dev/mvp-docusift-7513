'use client'

import { useState, useEffect, useMemo } from 'react'
import { format } from 'date-fns'
import { 
  Search, 
  Inbox, 
  Calendar,
  Filter,
  Download,
  Moon,
  Sun,
  User,
  Trash2,
  FileText,
  BarChart3,
  Settings,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  X
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { FileDropZone } from '@/components/FileDropZone'
import { EmailCard } from '@/components/EmailCard'
import { Toast } from '@/components/Toast'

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

const INITIAL_EMAILS: Email[] = [
  {
    id: '1',
    subject: 'Travel itinerary for upcoming trip',
    sender: 'Virginia Roberts',
    recipient: 'Jeffrey Epstein',
    date: '2002-03-15T10:30:00Z',
    body: 'Please find attached the travel arrangements for next week. I have confirmed the flights and hotel reservations as requested. The car service will pick us up at 8 AM sharp from the usual location. Please let me know if you need any changes to the schedule.',
    isRead: false,
    labels: ['travel', 'personal']
  },
  {
    id: '2',
    subject: 'Meeting schedule updates',
    sender: 'Ghislaine Maxwell',
    recipient: 'Staff',
    date: '2003-07-22T14:15:00Z',
    body: 'Please note the change in meeting time for tomorrow. We will convene at 3 PM instead of 2 PM. Bring all relevant documentation regarding the property acquisitions in New Mexico. This is a mandatory attendance for all department heads.',
    isRead: true,
    labels: ['business', 'urgent']
  },
  {
    id: '3',
    subject: 'Dinner reservation confirmation',
    sender: 'Jean-Luc Brunel',
    recipient: 'Jeffrey Epstein',
    date: '2004-11-03T19:45:00Z',
    body: 'I have secured the private dining room at La Grenouille for Thursday evening. The guest list has been updated per your instructions. Please confirm attendance by noon tomorrow so I can finalize the arrangements with the chef.',
    isRead: false,
    labels: ['social', 'confidential']
  },
  {
    id: '4',
    subject: 'Flight manifests for review',
    sender: 'Sarah Kellen',
    recipient: 'Ghislaine Maxwell',
    date: '2005-01-18T09:20:00Z',
    body: 'Attached are the updated flight manifests for the upcoming trip to the island. I have cross-referenced all passenger information with the current visitor logs. Please review and approve before end of business today.',
    isRead: true,
    labels: ['travel', 'admin']
  },
  {
    id: '5',
    subject: 'Maintenance request - Palm Beach',
    sender: 'Juan Alessi',
    recipient: 'Jeffrey Epstein',
    date: '2005-04-12T16:30:00Z',
    body: 'The pool heating system requires immediate attention. Also, the security cameras on the west perimeter need replacement. I have obtained three quotes for your review. The total cost will be approximately $15,000.',
    isRead: true,
    labels: ['maintenance', 'property']
  },
  {
    id: '6',
    subject: 'Legal documents - deposition prep',
    sender: 'Alan Dershowitz',
    recipient: 'Jeffrey Epstein',
    date: '2006-08-30T11:00:00Z',
    body: 'Please review the attached draft before our meeting on Friday. I have highlighted several areas where we need to strengthen our position regarding the civil litigation. The opposition has requested additional discovery which we must address.',
    isRead: false,
    labels: ['legal', 'urgent']
  },
  {
    id: '7',
    subject: 'Bank transfer confirmation',
    sender: 'Deutsche Bank',
    recipient: 'Jeffrey Epstein',
    date: '2007-02-14T13:15:00Z',
    body: 'This confirms the wire transfer of $2.5M to the account ending in 4489. Reference number: WT-2007-0214-001. Please retain for your records. The funds should clear within 24 hours.',
    isRead: true,
    labels: ['financial', 'confidential']
  },
  {
    id: '8',
    subject: 'Science conference invitation',
    sender: 'Marvin Minsky',
    recipient: 'Jeffrey Epstein',
    date: '2008-05-20T10:00:00Z',
    body: 'Thank you for your generous support of our research initiative. I would be honored if you could attend the MIT Media Lab event next month as our guest of honor. Your contributions to science education are truly appreciated.',
    isRead: true,
    labels: ['science', 'philanthropy']
  },
  {
    id: '9',
    subject: 'Urgent: Media inquiry',
    sender: 'Les Wexner',
    recipient: 'Jeffrey Epstein',
    date: '2008-07-10T08:45:00Z',
    body: 'We need to discuss the recent approach from the Wall Street Journal regarding your financial advisory role. Please call me at your earliest convenience. This matter requires immediate attention and careful handling.',
    isRead: false,
    labels: ['urgent', 'media']
  },
  {
    id: '10',
    subject: 'Property tax assessment',
    sender: 'New Mexico County Assessor',
    recipient: 'Jeffrey Epstein',
    date: '2009-03-22T14:30:00Z',
    body: 'Your 2009 property tax assessment for the Zorro Ranch is now available. The assessed value has increased by 12% from the previous year. Payment is due by April 30. Please contact our office if you wish to discuss the valuation.',
    isRead: true,
    labels: ['tax', 'property']
  },
  {
    id: '11',
    subject: 'Charitable donation receipt',
    sender: 'Harvard University',
    recipient: 'Jeffrey Epstein',
    date: '2010-09-01T16:20:00Z',
    body: 'Thank you for your continued support of the Program for Evolutionary Dynamics. Your contribution of $500,000 has been processed and a tax receipt is attached. We look forward to your visit next semester.',
    isRead: true,
    labels: ['donation', 'tax']
  },
  {
    id: '12',
    subject: 'Security system upgrade proposal',
    sender: 'ADT Security',
    recipient: 'Jeffrey Epstein',
    date: '2011-11-15T09:00:00Z',
    body: 'Per your request, we have prepared a comprehensive security upgrade for the New York residence. The proposal includes biometric access controls and 24/7 monitoring. Total project cost is $85,000.',
    isRead: false,
    labels: ['security', 'property']
  },
  {
    id: '13',
    subject: 'Flight crew schedule',
    sender: 'David Rogers',
    recipient: 'Jeffrey Epstein',
    date: '2012-06-08T11:30:00Z',
    body: 'The pilots are confirmed for the trip to Paris next week. I have also arranged for the usual catering preferences. Please advise if there are any changes to the passenger manifest by Thursday.',
    isRead: true,
    labels: ['travel', 'logistics']
  },
  {
    id: '14',
    subject: 'Medical records request',
    sender: 'Dr. Mark Epstein',
    recipient: 'Jeffrey Epstein',
    date: '2013-01-25T15:45:00Z',
    body: 'Your annual physical results are ready for review. I have sent the encrypted files to your secure server. Please schedule a follow-up to discuss the cholesterol levels. We should monitor this closely.',
    isRead: false,
    labels: ['medical', 'personal']
  },
  {
    id: '15',
    subject: 'Book manuscript delivery',
    sender: 'Christopher Mason',
    recipient: 'Jeffrey Epstein',
    date: '2014-04-03T10:15:00Z',
    body: 'The draft chapters on artificial intelligence and transhumanism are attached. I appreciate your feedback on the sections regarding genetic enhancement technologies. The publisher is expecting the final draft by June.',
    isRead: true,
    labels: ['publishing', 'science']
  }
]

export default function Home() {
  const [emails, setEmails] = useState<Email[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [selectedSenders, setSelectedSenders] = useState<string[]>([])
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Researcher')
  const [userNameError, setUserNameError] = useState('')
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [sortBy, setSortBy] = useState<'date' | 'sender' | 'subject'>('date')
  const [showFilters, setShowFilters] = useState(false)

  // Load from localStorage
  useEffect(() => {
    const savedEmails = localStorage.getItem('docusift-emails')
    const savedDark = localStorage.getItem('docusift-darkmode')
    const savedUser = localStorage.getItem('docusift-user')
    
    if (savedEmails) {
      try {
        setEmails(JSON.parse(savedEmails))
      } catch {
        setEmails(INITIAL_EMAILS)
      }
    } else {
      setEmails(INITIAL_EMAILS)
    }
    
    if (savedDark) setDarkMode(savedDark === 'true')
    if (savedUser) setUserName(savedUser)
    
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])
  
  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('docusift-emails', JSON.stringify(emails))
  }, [emails])
  
  useEffect(() => {
    localStorage.setItem('docusift-darkmode', String(darkMode))
    if (darkMode) {
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.add('light')
    }
  }, [darkMode])
  
  useEffect(() => {
    localStorage.setItem('docusift-user', userName)
  }, [userName])

  // Filter and sort
  const filteredEmails = useMemo(() => {
    let result = [...emails]
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(e => 
        e.subject.toLowerCase().includes(q) ||
        e.sender.toLowerCase().includes(q) ||
        e.body.toLowerCase().includes(q) ||
        e.recipient.toLowerCase().includes(q)
      )
    }
    
    if (dateFrom) {
      result = result.filter(e => new Date(e.date) >= new Date(dateFrom))
    }
    if (dateTo) {
      result = result.filter(e => new Date(e.date) <= new Date(dateTo))
    }
    
    if (selectedSenders.length > 0) {
      result = result.filter(e => selectedSenders.includes(e.sender))
    }
    
    result.sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'sender') return a.sender.localeCompare(b.sender)
      return a.subject.localeCompare(b.subject)
    })
    
    return result
  }, [emails, searchQuery, dateFrom, dateTo, selectedSenders, sortBy])

  const uniqueSenders = useMemo(() => {
    return Array.from(new Set(emails.map(e => e.sender))).sort()
  }, [emails])

  const stats = useMemo(() => {
    const total = emails.length
    const unread = emails.filter(e => !e.isRead).length
    const read = total - unread
    const completionRate = total ? Math.round((read / total) * 100) : 0
    const senderCounts = emails.reduce((acc, e) => {
      acc[e.sender] = (acc[e.sender] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    const topSenders = Object.entries(senderCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
    return { total, unread, completionRate, topSenders }
  }, [emails])

  const handleFileUpload = (file: File) => {
    setLoading(true)
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const text = e.target?.result as string
      try {
        // Try JSON
        const data = JSON.parse(text)
        if (Array.isArray(data)) {
          const newEmails = data.map((item: any) => ({
            id: crypto.randomUUID(),
            subject: item.subject || 'Imported email',
            sender: item.sender || 'Unknown',
            recipient: item.recipient || userName,
            date: item.date || new Date().toISOString(),
            body: item.body || '',
            isRead: false,
            labels: ['imported']
          }))
          setEmails(prev => [...newEmails, ...prev])
          setToast({ message: `Imported ${newEmails.length} emails`, type: 'success' })
        } else {
          const newEmail = {
            id: crypto.randomUUID(),
            subject: data.subject || file.name,
            sender: data.sender || 'Imported',
            recipient: userName,
            date: new Date().toISOString(),
            body: text,
            isRead: false,
            labels: ['imported']
          }
          setEmails(prev => [newEmail, ...prev])
          setToast({ message: 'Imported 1 document', type: 'success' })
        }
      } catch {
        // Plain text import - split into chunks
        const chunks = text.split(/\n\n+/).filter(c => c.length > 20)
        const newEmails = chunks.slice(0, 50).map((chunk, i) => ({
          id: crypto.randomUUID(),
          subject: `Imported document ${i + 1}`,
          sender: 'Unknown Sender',
          recipient: userName,
          date: new Date(Date.now() - i * 86400000).toISOString(),
          body: chunk.slice(0, 500),
          isRead: false,
          labels: ['imported']
        }))
        setEmails(prev => [...newEmails, ...prev])
        setToast({ message: `Imported ${newEmails.length} items`, type: 'success' })
      }
      setLoading(false)
    }
    
    reader.onerror = () => {
      setToast({ message: 'Error reading file', type: 'error' })
      setLoading(false)
    }
    
    reader.readAsText(file)
  }

  const handleDelete = (id: string) => {
    setEmails(prev => prev.filter(e => e.id !== id))
    setToast({ message: 'Email deleted', type: 'success' })
  }

  const handleMarkRead = (id: string) => {
    setEmails(prev => prev.map(e => e.id === id ? { ...e, isRead: true } : e))
  }

  const handleExport = async () => {
    try {
      const data = JSON.stringify(emails, null, 2)
      await navigator.clipboard.writeText(data)
      setToast({ message: 'Data copied to clipboard', type: 'success' })
    } catch {
      setToast({ message: 'Failed to copy data', type: 'error' })
    }
  }

  const handleClearAll = () => {
    if (confirm('Are you sure? This will permanently delete all emails.')) {
      setEmails([])
      setToast({ message: 'All data cleared', type: 'success' })
    }
  }

  const handleUserNameSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (userName.length < 2) {
      setUserNameError('Name must be at least 2 characters')
      return
    }
    setUserNameError('')
    setToast({ message: 'Settings saved', type: 'success' })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-base)]">
        <div className="h-12 border-b border-[var(--border-default)] bg-[var(--bg-raised)] animate-pulse" />
        <div className="max-w-[1200px] mx-auto p-4 pt-6 space-y-4">
          <div className="h-20 bg-[var(--bg-raised)] rounded-lg animate-pulse" />
          <div className="h-12 bg-[var(--bg-raised)] rounded-lg animate-pulse w-1/3" />
          {[1,2,3,4,5].map(i => (
            <div key={i} className="h-32 bg-[var(--bg-raised)] rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 h-12 border-b border-[var(--border-default)] bg-[var(--bg-raised)]/80 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto h-full flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center shadow-sm">
              <FileText size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">DocuSift</span>
          </div>
          
          <div className="flex items-center gap-1 bg-[var(--bg-base)] rounded-lg p-1 border border-[var(--border-default)]">
            {(['home', 'dashboard', 'settings'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-150 flex items-center gap-2",
                  activeTab === tab 
                    ? "bg-[var(--accent)]/10 text-[var(--accent)]" 
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                )}
              >
                {tab === 'home' && <Inbox size={14} />}
                {tab === 'dashboard' && <BarChart3 size={14} />}
                {tab === 'settings' && <Settings size={14} />}
                <span className="capitalize">{tab}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto p-4 pt-6 pb-20">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" size={16} />
                <input
                  type="text"
                  placeholder="Search emails, subjects, or content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-base)] text-sm focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] outline-none transition-all placeholder:text-[var(--text-tertiary)]"
                />
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={cn(
                    "h-9 px-3 rounded-lg border text-sm font-medium flex items-center gap-2 transition-colors",
                    showFilters 
                      ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent)]/10" 
                      : "border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                  )}
                >
                  <Filter size={14} />
                  Filters
                  {(dateFrom || dateTo || selectedSenders.length > 0) && (
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                  )}
                </button>
                
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="h-9 px-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-base)] text-sm focus:border-[var(--accent)] outline-none text-[var(--text-primary)] cursor-pointer"
                >
                  <option value="date">Newest First</option>
                  <option value="sender">Sender Name</option>
                  <option value="subject">Subject</option>
                </select>
              </div>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div className="p-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)] space-y-4 animate-fade-in">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    <Filter size={14} className="text-[var(--accent)]" />
                    Filter Options
                  </h3>
                  <button 
                    onClick={() => { setDateFrom(''); setDateTo(''); setSelectedSenders([]); }}
                    className="text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)] underline"
                  >
                    Reset all
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1">
                      <Calendar size={12} />
                      Date Range
                    </label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="date" 
                        value={dateFrom}
                        onChange={(e) => setDateFrom(e.target.value)}
                        className="flex-1 h-8 px-2 rounded-md border border-[var(--border-default)] bg-[var(--bg-base)] text-xs text-[var(--text-primary)] focus:border-[var(--accent)] outline-none"
                      />
                      <span className="text-[var(--text-tertiary)]">to</span>
                      <input 
                        type="date" 
                        value={dateTo}
                        onChange={(e) => setDateTo(e.target.value)}
                        className="flex-1 h-8 px-2 rounded-md border border-[var(--border-default)] bg-[var(--bg-base)] text-xs text-[var(--text-primary)] focus:border-[var(--accent)] outline-none"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Senders</label>
                    <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                      {uniqueSenders.map(sender => (
                        <button
                          key={sender}
                          onClick={() => setSelectedSenders(prev => 
                            prev.includes(sender) ? prev.filter(s => s !== sender) : [...prev, sender]
                          )}
                          className={cn(
                            "h-7 px-2.5 rounded-full text-xs font-medium transition-colors border",
                            selectedSenders.includes(sender)
                              ? "bg-[var(--accent)] border-[var(--accent)] text-white"
                              : "bg-transparent border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)]"
                          )}
                        >
                          {sender}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Upload Zone */}
            <FileDropZone onFileSelect={handleFileUpload} />

            {/* Email List */}
            <div className="space-y-3">
              {emails.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-[var(--border-default)] rounded-xl bg-[var(--bg-raised)]/50">
                  <Inbox size={48} className="mx-auto text-[var(--text-tertiary)] mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">No documents yet</h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-md mx-auto">
                    Upload your first document archive to begin searching. Your data stays on your device.
                  </p>
                </div>
              ) : filteredEmails.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-[var(--border-default)] rounded-xl bg-[var(--bg-raised)]/50">
                  <Search size={48} className="mx-auto text-[var(--text-tertiary)] mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">No matches found</h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">Try adjusting your search terms or filters</p>
                  <button 
                    onClick={() => { setSearchQuery(''); setSelectedSenders([]); setDateFrom(''); setDateTo(''); }}
                    className="mt-4 h-9 px-4 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)] px-1">
                    <span>Showing {filteredEmails.length} of {emails.length} emails</span>
                    {searchQuery && <span>Searching for "{searchQuery}"</span>}
                  </div>
                  {filteredEmails.map((email) => (
                    <EmailCard 
                      key={email.id}
                      email={email}
                      searchQuery={searchQuery}
                      onDelete={handleDelete}
                      onMarkRead={handleMarkRead}
                    />
                  ))}
                </>
              )}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
              <button 
                onClick={() => setActiveTab('home')}
                className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                Back to search
              </button>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)] hover:border-[var(--border-strong)] transition-colors">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Total Documents</p>
                <p className="text-3xl font-bold mt-1 text-[var(--text-primary)] tabular-nums">{stats.total}</p>
              </div>
              <div className="p-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)] hover:border-[var(--border-strong)] transition-colors">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Unread</p>
                <p className="text-3xl font-bold mt-1 text-[var(--accent)] tabular-nums">{stats.unread}</p>
              </div>
              <div className="p-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)] hover:border-[var(--border-strong)] transition-colors">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Reviewed</p>
                <p className="text-3xl font-bold mt-1 text-[var(--color-success)] tabular-nums">{stats.completionRate}%</p>
              </div>
              <div className="p-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)] hover:border-[var(--border-strong)] transition-colors">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Sources</p>
                <p className="text-3xl font-bold mt-1 text-[var(--text-primary)] tabular-nums">{uniqueSenders.length}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)]">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 size={16} className="text-[var(--accent)]" />
                  Top Correspondents
                </h3>
                <div className="space-y-3">
                  {stats.topSenders.map(([sender, count]) => (
                    <div key={sender} className="flex items-center justify-between">
                      <span className="text-sm text-[var(--text-secondary)] truncate flex-1">{sender}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[var(--accent)] rounded-full"
                            style={{ width: `${(count / stats.total) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-mono text-[var(--text-primary)] w-8 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)]">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Calendar size={16} className="text-[var(--accent)]" />
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {emails.slice(0, 6).map(email => (
                    <div key={email.id} className="flex items-center gap-3 text-sm group">
                      <div className={cn(
                        "w-2 h-2 rounded-full flex-shrink-0",
                        email.isRead ? "bg-[var(--text-tertiary)]" : "bg-[var(--accent)]"
                      )} />
                      <span className="text-[var(--text-secondary)] truncate flex-1 group-hover:text-[var(--text-primary)] transition-colors">{email.subject}</span>
                      <span className="text-[var(--text-tertiary)] text-xs tabular-nums">
                        {format(new Date(email.date), 'MMM d')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
            
            <form onSubmit={handleUserNameSubmit} className="p-6 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)] space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium mb-2 text-[var(--text-primary)]">
                  Display Name
                </label>
                <input 
                  id="username"
                  type="text" 
                  value={userName}
                  onChange={(e) => { setUserName(e.target.value); setUserNameError(''); }}
                  className={cn(
                    "w-full h-10 px-3 rounded-lg border bg-[var(--bg-base)] text-sm focus:outline-none focus:ring-1 transition-all",
                    userNameError 
                      ? "border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]" 
                      : "border-[var(--border-default)] focus:border-[var(--accent)] focus:ring-[var(--accent)]"
                  )}
                  placeholder="e.g., Jane Doe"
                />
                {userNameError && (
                  <p className="mt-1.5 text-xs text-[var(--color-error)] flex items-center gap-1">
                    <AlertCircle size={12} />
                    {userNameError}
                  </p>
                )}
                <p className="text-xs text-[var(--text-tertiary)] mt-1.5">
                  Used as the default recipient for imported documents.
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <h3 className="text-sm font-medium text-[var(--text-primary)]">Appearance</h3>
                  <p className="text-xs text-[var(--text-secondary)]">Toggle between light and dark mode</p>
                </div>
                <button 
                  type="button"
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    "w-11 h-6 rounded-full transition-colors relative border",
                    darkMode 
                      ? "bg-[var(--accent)] border-[var(--accent)]" 
                      : "bg-[var(--bg-hover)] border-[var(--border-default)]"
                  )}
                  aria-label="Toggle dark mode"
                >
                  <span className={cn(
                    "absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform flex items-center justify-center",
                    darkMode ? "translate-x-5" : "translate-x-0"
                  )}>
                    {darkMode ? <Moon size={10} className="text-[var(--accent)]" /> : <Sun size={10} className="text-orange-500" />}
                  </span>
                </button>
              </div>

              <div className="pt-4 border-t border-[var(--border-default)] flex justify-end">
                <button 
                  type="submit"
                  className="h-9 px-4 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>

            <div className="p-6 rounded-lg border border-[var(--border-default)] bg-[var(--bg-raised)] space-y-4">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Data Management</h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Export your data as JSON or clear all locally stored documents. This action cannot be undone.
              </p>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={handleExport}
                  className="h-9 px-4 rounded-lg border border-[var(--border-default)] text-sm font-medium hover:bg-[var(--bg-hover)] transition-colors flex items-center gap-2 text-[var(--text-primary)]"
                >
                  <Download size={16} />
                  Export JSON
                </button>
                <button 
                  onClick={handleClearAll}
                  className="h-9 px-4 rounded-lg border border-[var(--color-error)]/30 text-[var(--color-error)] text-sm font-medium hover:bg-[var(--color-error)]/10 transition-colors flex items-center gap-2"
                >
                  <Trash2 size={16} />
                  Clear All Data
                </button>
              </div>
            </div>

            <div className="text-center space-y-1 pt-8">
              <p className="text-xs text-[var(--text-tertiary)]">
                Inspired by community feedback from Reddit
              </p>
              <p className="text-[10px] text-[var(--text-tertiary)] opacity-60">
                DocuSift v1.0 • Client-side document processing • Privacy first
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}