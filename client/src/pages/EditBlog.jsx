import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import MDEditor from "@uiw/react-md-editor";
import axiosInstance from "../utils/axiosInstance";

const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [content, setContent] = useState("");
  const [contentError, setContentError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [serverError, setServerError] = useState("");

  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axiosInstance.get(`/blogs/${id}`);
        const blog = res.data;
        setValue("title", blog.title);
        setContent(blog.description);
        if (blog.image) setImagePreview(`http://localhost:5000${blog.image}`);
      } catch (err) {
        setServerError("Failed to load blog data.");
      } finally {
        setFetching(false);
      }
    };
    fetchBlog();
  }, [id, setValue]);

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

      await axiosInstance.put(`/blogs/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate(`/blog/${id}`);
    } catch (err) {
      setServerError(err.response?.data?.message || "Failed to update blog.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-100 py-8 px-4">
        <div className="max-w-3xl mx-auto animate-pulse">
          <div className="h-7 bg-gray-200 rounded w-32 mb-6" />
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">
            <div className="h-9 bg-gray-200 rounded w-full" />
            <div className="h-64 bg-gray-200 rounded w-full" />
            <div className="h-40 bg-gray-200 rounded w-full" />
            <div className="h-10 bg-gray-200 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4" data-color-mode="light">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Edit Blog</h1>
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
              />
              {contentError && <p className="text-red-500 text-xs mt-1">{contentError}</p>}
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Cover Image</label>
              <div
                className="w-full border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center py-10 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition relative overflow-hidden"
                onClick={() => document.getElementById("editBlogImage").click()}
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                ) : (
                  <>
                    <UploadIcon />
                    <p className="text-xs text-gray-400 mt-2">Click to upload new image</p>
                    <p className="text-xs text-gray-300 mt-1">PNG, JPG, JPEG up to 5MB</p>
                  </>
                )}
                <input id="editBlogImage" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </div>
              {imagePreview && (
                <button type="button" onClick={() => { setImagePreview(null); setImageFile(null); }} className="text-xs text-red-500 hover:underline mt-2">
                  Remove image
                </button>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button type="button" onClick={() => navigate(-1)} className="flex-1 border border-gray-300 text-gray-600 hover:bg-gray-50 text-sm font-semibold py-2.5 rounded-md transition">
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-md transition disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Updating...
                  </span>
                ) : "Update Blog"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}