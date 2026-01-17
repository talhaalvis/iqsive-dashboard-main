"use client"

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Image from '@tiptap/extension-image'
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Heading2, 
  Quote,
  Undo,
  Redo,
  ImageIcon
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const MenuBar = ({ editor }) => {
  if (!editor) {
    return null
  }

  const addImage = () => {
    const url = window.prompt('Enter image URL')
    
    if (url) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }

  return (
    <div className="border-b border-slate-200 p-1.5 sm:p-2 flex flex-wrap gap-0.5 sm:gap-1 bg-slate-50 rounded-t-lg">
      <Button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        variant={editor.isActive('bold') ? 'default' : 'outline'}
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <Bold className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
      <Button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        variant={editor.isActive('italic') ? 'default' : 'outline'}
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <Italic className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
      <Button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        variant={editor.isActive('heading', { level: 2 }) ? 'default' : 'outline'}
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <Heading2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
      <Button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        variant={editor.isActive('bulletList') ? 'default' : 'outline'}
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <List className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
      <Button
        type="button"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        variant={editor.isActive('orderedList') ? 'default' : 'outline'}
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <ListOrdered className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
      <Button
        type="button"
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        variant={editor.isActive('blockquote') ? 'default' : 'outline'}
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <Quote className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
      <Button
        type="button"
        onClick={addImage}
        variant="outline"
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <ImageIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
      <div className="w-px h-7 sm:h-8 bg-slate-200 mx-0.5 sm:mx-1" />
      <Button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        variant="outline"
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <Undo className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
      <Button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        variant="outline"
        size="sm"
        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
      >
        <Redo className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </Button>
    </div>
  )
}

export default function TiptapEditor({ content, onChange, placeholder = "Write your blog content here..." }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder,
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg my-4',
        },
      }),
    ],
    content: content || '',
    onUpdate: ({ editor }) => {
      const html = editor.getHTML()
      onChange?.(html)
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none min-h-[200px] sm:min-h-[250px] md:min-h-[300px] max-w-none p-3 sm:p-4',
      },
    },
  })

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  )
}
