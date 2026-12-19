
import { useEffect, useState } from 'react'
import {
  Home,
  FileText,
  Users,
  Settings,
  Search,
  Plus,
  Cloud,
  Wifi,
  MoreHorizontal,
  Clock,
  Star,
  ArrowLeft,
} from 'lucide-react'

import TipTapEditor from './editor/TipTapEditor'

type Document = {
  id: string
  title: string
  description: string
  updated: string
  color: string
  initials: string
}

const initialDocuments: Document[] = [
  {
    id: 'syncspace-local-document-1',
    title: 'My Document',
    description: 'Your previously saved test document',
    updated: 'Saved locally',
    color: 'bg-indigo-100 text-indigo-700',
    initials: 'MD',
  },
  {
    id: 'project-planning-1',
    title: 'Project Planning',
    description: 'Ideas and project tasks',
    updated: 'Today',
    color: 'bg-blue-100 text-blue-700',
    initials: 'PP',
  },
  {
    id: 'meeting-notes-1',
    title: 'Meeting Notes',
    description: 'Team discussion notes',
    updated: 'Yesterday',
    color: 'bg-purple-100 text-purple-700',
    initials: 'MN',
  },
  {
    id: 'research-document-1',
    title: 'Research Document',
    description: 'Project research and references',
    updated: '2 days ago',
    color: 'bg-green-100 text-green-700',
    initials: 'RD',
  },
]

function App() {
  const [activeTab, setActiveTab] = useState('Home')
  const [showEditor, setShowEditor] = useState(false)

  // Detect internet connection
  const [isOnline, setIsOnline] = useState(
    () => navigator.onLine,
  )

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
    }

    const handleOffline = () => {
      setIsOnline(false)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Load document information from localStorage
  const [documents, setDocuments] = useState<Document[]>(() => {
    const saved = localStorage.getItem('syncspace-documents')

    if (saved) {
      try {
        return JSON.parse(saved) as Document[]
      } catch {
        return initialDocuments
      }
    }

    return initialDocuments
  })

  const [selectedDocument, setSelectedDocument] =
    useState<Document | null>(null)

  const [searchText, setSearchText] = useState('')

  // Save document information
  function saveDocuments(updatedDocuments: Document[]) {
    setDocuments(updatedDocuments)

    localStorage.setItem(
      'syncspace-documents',
      JSON.stringify(updatedDocuments),
    )
  }

  // Create a new document with a unique ID
  function createDocument() {
    const newDocument: Document = {
      id: crypto.randomUUID(),
      title: `Untitled Document ${documents.length + 1}`,
      description: 'New document',
      updated: 'Just now',
      color: 'bg-indigo-100 text-indigo-700',
      initials: 'UD',
    }

    saveDocuments([newDocument, ...documents])

    setSelectedDocument(newDocument)
    setShowEditor(true)
  }

  // Open selected document
  function openDocument(document: Document) {
    setSelectedDocument(document)
    setShowEditor(true)
  }

  // Return to dashboard
  function goToDashboard() {
    setShowEditor(false)
    setSelectedDocument(null)
  }

  // Search documents
  const filteredDocuments = documents.filter((document) =>
    document.title.toLowerCase().includes(searchText.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-slate-200 bg-white p-6 md:block">

        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
            S
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            SyncSpace
          </h1>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="space-y-2">

          <button
            onClick={() => {
              setActiveTab('Home')
              goToDashboard()
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left ${
              activeTab === 'Home'
                ? 'bg-indigo-50 font-semibold text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Home size={20} />
            Home
          </button>

          <button
            onClick={() => {
              setActiveTab('My Documents')
              goToDashboard()
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left ${
              activeTab === 'My Documents'
                ? 'bg-indigo-50 font-semibold text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FileText size={20} />
            My Documents
          </button>

          <button
            onClick={() => {
              setActiveTab('Shared with me')
              goToDashboard()
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left ${
              activeTab === 'Shared with me'
                ? 'bg-indigo-50 font-semibold text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Users size={20} />
            Shared with me
          </button>

        </nav>

        <div className="mt-10 border-t border-slate-100 pt-6">
          <button
            onClick={() => {
              setActiveTab('Settings')
              goToDashboard()
            }}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-600 hover:bg-slate-100"
          >
            <Settings size={20} />
            Settings
          </button>
        </div>

        <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-indigo-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-indigo-700">
            <Cloud size={18} />
            <span className="text-sm font-semibold">
              Local-first storage
            </span>
          </div>

          <p className="text-xs leading-5 text-slate-600">
            Documents are saved locally on this device using IndexedDB.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen md:ml-64">

        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-10">

          <div>
            <h2 className="text-lg font-semibold">
              {showEditor
                ? selectedDocument?.title
                : activeTab}
            </h2>

            <p className="text-xs text-slate-500">
              Your collaborative workspace
            </p>
          </div>

          <div className="flex items-center gap-4">

            {/* Online / Offline Indicator */}
            <div
              className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium ${
                isOnline
                  ? 'bg-green-50 text-green-700'
                  : 'bg-yellow-50 text-yellow-700'
              }`}
            >
              <Wifi size={15} />

              {isOnline
                ? 'Online'
                : 'Offline — Saved locally'}
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
              P
            </div>

          </div>
        </header>

        {/* Editor View */}
        {showEditor && selectedDocument ? (

          <section className="p-5 md:p-10">

            <button
              onClick={goToDashboard}
              className="mb-6 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50"
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </button>

            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900">
                {selectedDocument.title}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Write and format your document using the TipTap editor.
              </p>
            </div>

            <TipTapEditor documentId={selectedDocument.id} />

          </section>

        ) : (

          /* Dashboard View */
          <section className="p-5 md:p-10">

            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              <div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Welcome to SyncSpace!
                </h1>

                <p className="mt-2 text-slate-500">
                  Create, edit and collaborate on documents from anywhere.
                </p>
              </div>

              <button
                onClick={createDocument}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                <Plus size={20} />
                Create Document
              </button>

            </div>

            {/* Search */}
            <div className="mb-8 flex max-w-xl items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">

              <Search size={20} className="text-slate-400" />

              <input
                type="text"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search your documents..."
                className="w-full bg-transparent text-sm outline-none"
              />

            </div>

            {/* Status Cards */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-xl border border-slate-200 bg-white p-5">

                <div className="mb-3 flex items-center gap-2 text-indigo-600">
                  <Cloud size={20} />
                  <span className="font-semibold">
                    Local-first workspace
                  </span>
                </div>

                <p className="text-sm text-slate-500">
                  Your document content is saved locally using IndexedDB.
                </p>

              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">

                <div className="mb-3 flex items-center gap-2 text-green-600">
                  <Wifi size={20} />
                  <span className="font-semibold">
                    Connection status
                  </span>
                </div>

                <p className="text-sm text-slate-500">
                  {isOnline
                    ? 'Your browser reports an internet connection.'
                    : 'You are offline. Continue editing locally.'}
                </p>

              </div>

            </div>

            {/* Recent Documents */}
            <div className="mb-5 flex items-center justify-between">

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Recent Documents
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Continue working on your documents.
                </p>
              </div>

              <span className="text-sm font-semibold text-indigo-600">
                {documents.length} documents
              </span>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

              {filteredDocuments.map((document) => (

                <button
                  key={document.id}
                  onClick={() => openDocument(document)}
                  className="rounded-xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
                >

                  <div className="mb-5 flex items-center justify-between">

                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl font-bold ${document.color}`}>
                      {document.initials}
                    </div>

                    <MoreHorizontal className="text-slate-400" />

                  </div>

                  <h3 className="font-semibold text-slate-900">
                    {document.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {document.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">

                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {document.updated}
                    </span>

                    <Star size={15} />

                  </div>

                </button>

              ))}

              {filteredDocuments.length === 0 && (
                <p className="col-span-full py-8 text-center text-sm text-slate-500">
                  No documents found.
                </p>
              )}

            </div>

          </section>

        )}

      </main>
    </div>
  )
}

export default App
