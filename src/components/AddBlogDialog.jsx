"use client"

import { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import TiptapEditor from "@/components/TiptapEditor"
import { message, Upload } from "antd"
import { UploadOutlined } from "@ant-design/icons"
import Image from "next/image"

// Form validation schema
const blogSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(100, "Title too long"),
  description: z.string().min(10, "Description must be at least 10 characters").max(200, "Description too long"),
  category: z.string().min(2, "Category is required"),
  image: z.string().optional(),
  content: z.string().min(50, "Content must be at least 50 characters"),
})

export default function AddBlogDialog({ open, onOpenChange }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const [uploadedFile, setUploadedFile] = useState(null)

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
      description: "",
      category: "",
      image: "",
      content: "",
    },
  })

  const handleImageUpload = (file) => {
    // Create a preview URL for the uploaded image
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target.result)
    }
    reader.readAsDataURL(file)
    setUploadedFile(file)
    return false // Prevent auto upload
  }

  const handleImageUrlChange = (e) => {
    const url = e.target.value
    if (url) {
      setImagePreview(url)
      setUploadedFile(null)
    }
  }

  const resetForm = () => {
    reset()
    setImagePreview(null)
    setUploadedFile(null)
  }

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const blogData = {
        ...data,
        imageFile: uploadedFile,
        imagePreview: imagePreview
      }
      
      console.log("Blog data:", blogData)
      message.success("Blog post created successfully!")
      
      // Reset form and close dialog
      resetForm()
      onOpenChange(false)
    } catch (error) {
      message.error("Failed to create blog post")
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
<DialogContent className="max-w-7xl w-full max-h-[95vh] overflow-y-auto p-6">

        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold">Add New Blog Post</DialogTitle>
          <DialogDescription className="text-sm">
            Create a new blog post to share with your readers. Fill in all the required fields below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6 py-2 sm:py-4">
          {/* Title Field */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold">
              Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="title"
              placeholder="Enter blog title..."
              {...register("title")}
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>

          {/* Description Field */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-semibold">
              Description <span className="text-red-500">*</span>
            </Label>
            <Input
              id="description"
              placeholder="Brief description of your blog post..."
              {...register("description")}
              className={errors.description ? "border-red-500" : ""}
            />
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description.message}</p>
            )}
          </div>

          {/* Category and Image Upload - Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category Field */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm font-semibold">
                Category <span className="text-red-500">*</span>
              </Label>
              <Input
                id="category"
                placeholder="e.g., Development, Design, Tech"
                {...register("category")}
                className={errors.category ? "border-red-500" : ""}
              />
              {errors.category && (
                <p className="text-sm text-red-500">{errors.category.message}</p>
              )}
            </div>

            {/* Image Upload/URL Field */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold">
                Blog Image
              </Label>
              <div className="flex flex-col sm:flex-row gap-2">
                <Upload
                  beforeUpload={handleImageUpload}
                  showUploadList={false}
                  accept="image/*"
                >
                  <Button 
                    type="button" 
                    variant="outline"
                    className="h-10 w-full sm:w-auto"
                  >
                    <UploadOutlined className="mr-2" />
                    Upload Image
                  </Button>
                </Upload>
                
              </div>
              {errors.image && (
                <p className="text-sm text-red-500">{errors.image.message}</p>
              )}
            </div>
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Image Preview</Label>
              <div className="relative w-full h-40 sm:h-48 md:h-56 border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  fill
                  className="object-cover"
                  unoptimized={uploadedFile !== null}
                />
              </div>
            </div>
          )}

          {/* Content Field with Tiptap Editor */}
          <div className="space-y-2">
            <Label htmlFor="content" className="text-sm font-semibold">
              Content <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="content"
              control={control}
              render={({ field }) => (
                <TiptapEditor
                  content={field.value}
                  onChange={field.onChange}
                  placeholder="Write your blog content here... Use the toolbar to format your text."
                />
              )}
            />
            {errors.content && (
              <p className="text-sm text-red-500">{errors.content.message}</p>
            )}
          </div>

          <DialogFooter className="gap-2 flex-col-reverse sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetForm()
                onOpenChange(false)
              }}
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#81E541] hover:bg-[#5eca1c] text-black font-bold w-full sm:w-auto"
            >
              {isSubmitting ? "Creating..." : "Create Blog Post"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
