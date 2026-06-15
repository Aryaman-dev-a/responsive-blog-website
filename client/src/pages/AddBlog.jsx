import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import MDEditor from "@uiw/react-md-editor";
import axiosInstance from "../utils/axiosInstance";
 
const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
 
export default function AddBlog() {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [content, setContent] = useState("");
  const [contentError, setContentError] = useState("");
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
 
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
 
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };
 
  const onSubmit = async (data) => {
    if (!content || content.trim() === "") {
      setContentError("Content is required");
      return;
    }
    setContentError("");
    setLoading(true);
    setServerError("");
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", content);
      if (imageFile) formData.append("image", imageFile);
 
      await axiosInstance.post("/blogs", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/my-blogs");
    } catch (err) {
      setServerError(err.response?.data?.message || "Failed to create blog. Please try again.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4" data-color-mode="light">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Add Blog</h1>
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
 
          {serverError && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-md px-3 py-2 mb-5">
              {serverError}
            </div>
          )}
 
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
 
            {/* Title */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                placeholder="Enter blog title"
                {...register("title", {
                  required: "Title is required",
                  minLength: { value: 3, message: "Title must be at least 3 characters" },
                })}
                className={`w-full border ${errors.title ? "border-red-400" : "border-gray-300"} rounded-md px-3 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
            </div>
 
            {/* Markdown Editor */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Content</label>
              <MDEditor
                value={content}
                onChange={setContent}
                height={400}
                preview="edit"
                placeholder="Write your blog content here... Use # for headings, **bold**, *italic*, ![image](url) for images"
              />
              {contentError && <p className="text-red-500 text-xs mt-1">{contentError}</p>}
              <p className="text-xs text-gray-400 mt-1">
                Tip: Use # Heading 1, ## Heading 2, **bold**, *italic*, - list items
              </p>
            </div>
 
            {/* Cover Image */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Cover Image</label>
              <div
                className="w-full border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center py-10 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition relative overflow-hidden"
                onClick={() => document.getElementById("blogImage").click()}
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                ) : (
                  <>
                    <UploadIcon />
                    <p className="text-xs text-gray-400 mt-2">Click to upload cover image</p>
                    <p className="text-xs text-gray-300 mt-1">PNG, JPG, JPEG up to 5MB</p>
                  </>
                )}
                <input id="blogImage" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </div>
              {imagePreview && (
                <button type="button" onClick={() => { setImagePreview(null); setImageFile(null); }} className="text-xs text-red-500 hover:underline mt-2">
                  Remove image
                </button>
              )}
            </div>
 
            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-md transition disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Publishing...
                </span>
              ) : "Publish Blog"}
            </button>
 
          </form>
        </div>
      </div>
    </div>
  );
}