
import { useEffect, useState } from 'react'
import {
  useEditor,
  EditorContent,
  useEditorState,
} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Collaboration from '@tiptap/extension-collaboration'
import * as Y from 'yjs'
import { IndexeddbPersistence } from 'y-indexeddb'

type TipTapEditorProps = {
  documentId: string
}

function TipTapEditor({ documentId }: TipTapEditorProps) {
  const [ydoc, setYdoc] = useState<Y.Doc | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const newYdoc = new Y.Doc()
    const persistence = new IndexeddbPersistence(
      documentId,
      newYdoc,
    )

    setYdoc(newYdoc)
    setIsReady(false)

    let cancelled = false

    persistence.whenSynced.then(() => {
      if (!cancelled) {
        setIsReady(true)
        console.log(`SyncSpace: ${documentId} loaded from IndexedDB`)
      }
    })

    return () => {
      cancelled = true
      void persistence.destroy()
      newYdoc.destroy()
    }
  }, [documentId])

  if (!isReady || !ydoc) {
    return (
      <div className="rounded-xl border bg-white p-6">
        Loading your locally saved document...
      </div>
    )
  }

  return <CollaborativeEditor ydoc={ydoc} />
}

function CollaborativeEditor({ ydoc }: { ydoc: Y.Doc }) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        undoRedo: false,
      }),
      Collaboration.configure({
        document: ydoc,
      }),
    ],
  })

  const editorState = useEditorState({
    editor,
    selector: ({ editor }) => ({
      canUndo: editor?.can().undo() ?? false,
      canRedo: editor?.can().redo() ?? false,
      bold: editor?.isActive('bold') ?? false,
      italic: editor?.isActive('italic') ?? false,
    }),
  })

  useEffect(() => {
    if (!editor) return

    const sharedContent = ydoc.getXmlFragment('default')

    if (sharedContent.length === 0) {
      editor.commands.setContent(`
        <h1>Welcome to SyncSpace</h1>
        <p>Start writing your document here.</p>
        <p>Your ideas and notes will appear here.</p>
      `)
    }
  }, [editor, ydoc])

  if (!editor) {
    return <p>Loading editor...</p>
  }

  const buttonStyle =
    'rounded px-3 py-2 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <div className="rounded-xl border border-slate-200 bg-white">

      {/* Formatting Toolbar */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 p-3">

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`${buttonStyle} font-bold ${
            editorState.bold
              ? 'bg-indigo-100 text-indigo-700'
              : 'bg-slate-100'
          }`}
        >
          B
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`${buttonStyle} italic ${
            editorState.italic
              ? 'bg-indigo-100 text-indigo-700'
              : 'bg-slate-100'
          }`}
        >
          I
        </button>

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          className={`${buttonStyle} bg-slate-100`}
        >
          H1
        </button>

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={`${buttonStyle} bg-slate-100`}
        >
          H2
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`${buttonStyle} bg-slate-100`}
        >
          • List
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`${buttonStyle} bg-slate-100`}
        >
          1. List
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editorState.canUndo}
          className={`${buttonStyle} bg-slate-100`}
        >
          Undo
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editorState.canRedo}
          className={`${buttonStyle} bg-slate-100`}
        >
          Redo
        </button>

      </div>

      {/* Writing Area */}
      <div className="min-h-96 p-6">
        <EditorContent editor={editor} />
      </div>

    </div>
  )
}

export default TipTapEditor
