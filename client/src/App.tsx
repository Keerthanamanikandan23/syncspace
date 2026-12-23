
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
  FolderOpen,
  Share2,
  UserCircle,
  ShieldCheck,
  Bell,
} from 'lucide-react'

import TipTapEditor from './editor/TipTapEditor'

type Tab = 'Home' | 'My Documents' | 'Shared with me' | 'Settings'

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
  const [activeTab, setActiveTab] = useState<Tab>('Home')
  const [showEditor, setShowEditor] = useState(false)

  const [isOnline, setIsOnline] = useState(() => navigator.onLine)

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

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

  function saveDocuments(updatedDocuments: Document[]) {
    setDocuments(updatedDocuments)

    localStorage.setItem(
      'syncspace-documents',
      JSON.stringify(updatedDocuments),
    )
  }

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

  function openDocument(document: Document) {
    setSelectedDocument(document)
    setShowEditor(true)
  }

  function goToDashboard() {
    setShowEditor(false)
    setSelectedDocument(null)
  }

  function navigateTo(tab: Tab) {
    setActiveTab(tab)
    goToDashboard()
    setSearchText('')
  }

  const filteredDocuments = documents.filter((document) =>
    document.title.toLowerCase().includes(searchText.toLowerCase()),
  )

  function renderDocumentCards(documentList: Document[]) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {documentList.map((document) => (
          <button
            key={document.id}
            onClick={() => openDocument(document)}
            className="rounded-xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-5 flex items-center justify-between">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl font-bold ${document.color}`}
              >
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

        {documentList.length === 0 && (
          <div className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <FolderOpen
              size={40}
              className="mx-auto mb-3 text-slate-300"
            />

            <h3 className="font-semibold text-slate-700">
              No documents found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or create a new document.
            </p>
          </div>
        )}
      </div>
    )
  }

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
          {[
            { name: 'Home' as Tab, icon: Home },
            { name: 'My Documents' as Tab, icon: FileText },
            { name: 'Shared with me' as Tab, icon: Users },
          ].map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                onClick={() => navigateTo(item.name)}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition ${
                  activeTab === item.name && !showEditor
                    ? 'bg-indigo-50 font-semibold text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon size={20} />
                {item.name}
              </button>
            )
          })}
        </nav>

        <div className="mt-10 border-t border-slate-100 pt-6">
          <button
            onClick={() => navigateTo('Settings')}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 transition ${
              activeTab === 'Settings' && !showEditor
                ? 'bg-indigo-50 font-semibold text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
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
              {showEditor ? selectedDocument?.title : activeTab}
            </h2>

            <p className="text-xs text-slate-500">
              {showEditor
                ? 'Your document workspace'
                : 'Your collaborative workspace'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium ${
                isOnline
                  ? 'bg-green-50 text-green-700'
                  : 'bg-yellow-50 text-yellow-700'
              }`}
            >
              <Wifi size={15} />

              {isOnline ? 'Online' : 'Offline — Saved locally'}
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
              P
            </div>
          </div>
        </header>

        {/* Editor Page */}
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

          /* Different Sidebar Pages */
          <section className="p-5 md:p-10">

            {/* HOME PAGE */}
            {activeTab === 'Home' && (
              <>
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

                <div className="mb-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <FileText className="mb-3 text-indigo-600" size={24} />
                    <p className="text-sm text-slate-500">
                      Total Documents
                    </p>
                    <h2 className="mt-1 text-2xl font-bold">
                      {documents.length}
                    </h2>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <Cloud className="mb-3 text-indigo-600" size={24} />
                    <p className="text-sm text-slate-500">
                      Storage
                    </p>
                    <h2 className="mt-1 text-lg font-bold">
                      Local-first
                    </h2>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <Wifi className="mb-3 text-green-600" size={24} />
                    <p className="text-sm text-slate-500">
                      Connection
                    </p>
                    <h2 className="mt-1 text-lg font-bold">
                      {isOnline ? 'Online' : 'Offline'}
                    </h2>
                  </div>
                </div>

                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Recent Documents
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Continue working on your documents.
                    </p>
                  </div>

                  <button
                    onClick={() => navigateTo('My Documents')}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    View all
                  </button>
                </div>

                {renderDocumentCards(documents.slice(0, 3))}
              </>
            )}

            {/* MY DOCUMENTS PAGE */}
            {activeTab === 'My Documents' && (
              <>
                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                      My Documents
                    </h1>

                    <p className="mt-2 text-slate-500">
                      Manage and continue editing your documents.
                    </p>
                  </div>

                  <button
                    onClick={createDocument}
                    className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                  >
                    <Plus size={20} />
                    Create Document
                  </button>
                </div>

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

                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">
                    All Documents
                  </h2>

                  <span className="text-sm font-semibold text-indigo-600">
                    {filteredDocuments.length} documents
                  </span>
                </div>

                {renderDocumentCards(filteredDocuments)}
              </>
            )}

            {/* SHARED WITH ME PAGE */}
            {activeTab === 'Shared with me' && (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-slate-900">
                    Shared with me
                  </h1>

                  <p className="mt-2 text-slate-500">
                    Documents that other workspace members share with you.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
                  <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-50">
                    <Share2 size={36} className="text-indigo-600" />
                  </div>

                  <h2 className="text-xl font-bold text-slate-900">
                    No shared documents yet
                  </h2>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                    Documents shared by your teammates will appear here.
                    Once the backend sharing functionality is connected,
                    you can access your team's shared documents.
                  </p>
                </div>
              </>
            )}

            {/* SETTINGS PAGE */}
            {activeTab === 'Settings' && (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-slate-900">
                    Settings
                  </h1>

                  <p className="mt-2 text-slate-500">
                    Manage your profile and workspace preferences.
                  </p>
                </div>

                {/* Profile */}
                <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <UserCircle size={24} className="text-indigo-600" />

                    <div>
                      <h2 className="font-bold text-slate-900">
                        Profile Information
                      </h2>
                      <p className="text-sm text-slate-500">
                        Your account details
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-700">
                      P
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Priya
                      </h3>
                      <p className="text-sm text-slate-500">
                        SyncSpace Member
                      </p>
                    </div>
                  </div>
                </div>

                {/* Workspace settings */}
                <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <ShieldCheck size={24} className="text-indigo-600" />

                    <div>
                      <h2 className="font-bold text-slate-900">
                        Workspace Settings
                      </h2>
                      <p className="text-sm text-slate-500">
                        Information about your workspace
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <span className="text-sm text-slate-600">
                        Workspace name
                      </span>
                      <span className="font-semibold text-slate-900">
                        SyncSpace
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <span className="text-sm text-slate-600">
                        Storage method
                      </span>
                      <span className="font-semibold text-indigo-600">
                        IndexedDB
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">
                        Internet connection
                      </span>
                      <span className={`font-semibold ${isOnline ? 'text-green-600' : 'text-yellow-600'}`}>
                        {isOnline ? 'Online' : 'Offline'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Other settings */}
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="mb-5 font-bold text-slate-900">
                    Application Information
                  </h2>

                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <Bell size={20} className="text-slate-500" />
                      <div>
                        <p className="font-medium text-slate-800">
                          Notifications
                        </p>
                        <p className="text-sm text-slate-500">
                          Notification preferences will be available after backend integration.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Cloud size={20} className="text-slate-500" />
                      <div>
                        <p className="font-medium text-slate-800">
                          Local Storage
                        </p>
                        <p className="text-sm text-slate-500">
                          Your documents are stored locally using IndexedDB.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

          </section>
        )}
      </main>
    </div>
  )
}

export default App
