"use client"

import { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CKEditor } from "@ckeditor/ckeditor5-react";
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { Upload, message } from "antd"
import { UploadOutlined, CloseCircleFilled } from "@ant-design/icons"
import Image from "next/image"
import { X } from "lucide-react"

// =====================
// Validation Schema
// =====================
const blogSchema = z.object({
  title: z.string().min(5, "Title is required"),
  slug: z.string().min(3, "Slug is required"),
  category: z.string().min(1, "Category is required"),
  content: z.string().min(50, "Content must be at least 50 characters"),
  date: z.string(),
})

// =====================
// Page Component
// =====================

const CreateBlogPage = () => {
  const [featuredPreview, setFeaturedPreview] = useState(null)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      slug: "",
      category: "",
      content: "",
      date: "",
    },
  })

  // =====================
  // Image Upload Handlers
  // =====================
  const previewImage = (file, setter) => {
    const url = URL.createObjectURL(file)
    setter(url)
    return false
  }

  // =====================
  // Submit
  // =====================
  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await new Promise(res => setTimeout(res, 1200))
      console.log("BLOG DATA:", data)
      message.success("Blog created successfully")
      reset()
      setFeaturedPreview(null)
    } catch {
      message.error("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-[1400px] mx-auto p-6">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Create New Blog Post</h1>
          <p className="text-slate-500 mt-1">Draft your story and configure its metadata.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Button
            type="button"
            variant="outline"
            onClick={() => reset()}
            className="flex-1 md:flex-none"
          >
            Discard
          </Button>
          <Button 
            onClick={handleSubmit(onSubmit)}
            disabled={loading} 
            className="bg-[#81E541] hover:bg-[#6fd430] text-black font-bold px-8 shadow-sm flex-1 md:flex-none"
          >
            {loading ? "Creating..." : "Publish Post"}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col lg:flex-row gap-8">
        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="space-y-4">
              <div>
                <Label className="text-base font-semibold mb-2 block">Blog Title</Label>
                <Input 
                  {...register("title")} 
                  placeholder="Enter a catchy title..."
                  className="text-lg h-12"
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
              </div>

              <div>
                <Label className="text-base font-semibold mb-2 block">Content</Label>
                <Controller
                  name="content"
                  control={control}
                  render={({ field }) => (
                    <CKEditor
                      {...field}
                      // editor={ ClassicEditor }
                      data={field.value}
                      onChange={(event, editor) => {
                        const data = editor?.getData();
                        field?.onChange(data);
                      }}
                      config={{
                        placeholder: "Start writing your amazing story...",
                      }}
                    />
                  )}
                />
                {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="w-full lg:w-[380px] space-y-6">
          {/* Metadata Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-[#81E541] rounded-full"></span>
              Post Settings
            </h2>
            
            <div className="space-y-4">
              <div>
                <Label className="mb-1.5 block">Slug</Label>
                <Input {...register("slug")} placeholder="URL-friendly-name" />
                {errors.slug && <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>}
              </div>

              <div>
                <Label className="mb-1.5 block">Category</Label>
                <select
                  {...register("category")}
                  className="w-full h-10 border border-slate-200 rounded-md px-3 bg-white dark:bg-slate-950"
                >
                  <option value="">Select blog category</option>
                  <option value="tech">Tech</option>
                  <option value="development">Development</option>
                  <option value="design">Design</option>
                </select>
                {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
              </div>

              <div>
                <Label className="mb-1.5 block">Publish Date</Label>
                <Input type="date" {...register("date")} />
              </div>
            </div>
          </div>

          {/* Media Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-[#81E541] rounded-full"></span>
              Featured Media
            </h2>

            <div className="space-y-6">
              {/* Blog Image */}
              <div>
                <Label className="mb-2 block text-sm font-medium">Post Image</Label>
                <div className="relative border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden transition-colors hover:border-[#81E541]">
                  {featuredPreview ? (
                    <div className="relative aspect-video w-full group">
                      <Image 
                        src={featuredPreview} 
                        alt="Featured" 
                        fill 
                        className="object-cover" 
                        unoptimized 
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Upload beforeUpload={(file) => previewImage(file, setFeaturedPreview)} showUploadList={false}>
                          <Button size="sm" variant="secondary" className="h-8 text-xs">Change Image</Button>
                        </Upload>
                      </div>
                      <button 
                        type="button"
                        onClick={() => setFeaturedPreview(null)}
                        className="absolute top-2 right-2 z-10 p-1 bg-white/90 dark:bg-slate-900/90 rounded-full shadow-md text-slate-600 hover:text-red-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <Upload 
                      beforeUpload={(file) => previewImage(file, setFeaturedPreview)} 
                      showUploadList={false}
                      className="w-full flex justify-center items-center"
                    >
                      <div className="py-12 px-4 cursor-pointer flex flex-col items-center justify-center w-full">
                        <UploadOutlined className="text-3xl text-slate-400 mb-3" />
                        <p className="text-sm text-slate-500 font-medium">Click to upload post image</p>
                      </div>
                    </Upload>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreateBlogPage

