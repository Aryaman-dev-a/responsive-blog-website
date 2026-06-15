import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosInstance from "../utils/axiosInstance";
import MDEditor from "@uiw/react-md-editor";  

// Time ago function
const timeAgo = (dateStr) => {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)} days ago`;
  return `${Math.floor(diff / 2592000)} months ago`;
};

// Related Blog Card — matches Figma "More like this" sidebar
const RelatedBlogCard = ({ blog }) => (
  <Link to={`/blog/${blog._id}`} className="flex gap-3 group mb-4">
    <div className="w-24 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
      {blog.image ? (
        <img
          src={`http://localhost:5000${blog.image}`}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      )}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-medium text-gray-800 line-clamp-2 group-hover:text-blue-600 transition leading-relaxed">
        {blog.title}
      </p>
      <p className="text-xs text-gray-400 mt-1 line-clamp-2">{blog.description}</p>
    </div>
  </Link>
);

export default function BlogDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      try {
        const res = await axiosInstance.get(`/blogs/${id}`);
        setBlog(res.data);

        // Fetch related blogs
        const allRes = await axiosInstance.get("/blogs");
        setRelatedBlogs(allRes.data.filter((b) => b._id !== id).slice(0, 4));
      } catch (err) {
        setError("Failed to load blog. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    setDeleting(true);
    try {
      await axiosInstance.delete(`/blogs/${id}`);
      navigate("/");
    } catch (err) {
      alert("Failed to delete blog. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric",
    });
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="w-full px-8 py-8">
          <div className="flex gap-8">
            <div className="flex-1 animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-3/4 mb-4" />
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-6" />
              <div className="h-64 bg-gray-200 rounded-xl mb-6" />
              <div className="space-y-3">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-3 bg-gray-200 rounded w-full" />
                ))}
              </div>
            </div>
            <div className="w-64 flex-shrink-0 hidden lg:block animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-1/2 mb-4" />
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-3 mb-4">
                  <div className="w-24 h-16 bg-gray-200 rounded-lg" />
                  <div className="flex-1">
                    <div className="h-3 bg-gray-200 rounded mb-2" />
                    <div className="h-3 bg-gray-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-sm mb-4">{error}</p>
          <Link to="/" className="text-blue-600 text-sm hover:underline">← Back to Home</Link>
        </div>
      </div>
    );
  }

  if (!blog) return null;

  const isOwner = user && blog.author?._id === user?.id;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">

              {/* Title */}
              <h1 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
                {blog.title}
              </h1>

              {/* Author + Date + Edit/Delete */}
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center flex-shrink-0">
                    {blog.author?.avatar ? (
                      <img
                        src={`http://localhost:5000${blog.author.avatar}`}
                        alt={blog.author?.username}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-blue-600 font-bold text-sm uppercase">
                        {blog.author?.username?.charAt(0) || "U"}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">
                      Written by {blog.author?.username || "Unknown"}
                    </p>
                    <p className="text-xs text-gray-400 capitalize">
                      {blog.author?.role || "user"} · {formatDate(blog.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Edit / Delete — only for owner */}
                {isOwner && (
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/edit-blog/${blog._id}`}
                      className="flex items-center gap-1 text-xs font-medium text-blue-600 border border-blue-200 hover:bg-blue-50 px-3 py-1.5 rounded-md transition"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </Link>
                    <button
                      onClick={handleDelete}
                      disabled={deleting}
                      className="flex items-center gap-1 text-xs font-medium text-red-500 border border-red-200 hover:bg-red-50 px-3 py-1.5 rounded-md transition disabled:opacity-60"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      {deleting ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                )}
              </div>

              {/* Blog Image */}
              {blog.image && (
                <div className="w-full h-64 md:h-80 rounded-xl overflow-hidden mb-6 bg-gray-100">
                  <img
                    src={`http://localhost:5000${blog.image}`}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Blog Content */}
              <div className="text-gray-700 leading-relaxed text-sm whitespace-pre-line">
                {blog.description}
              </div>

            </div>
          </div>

          {/* Sidebar — More like this */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm p-5 sticky top-20">
              <h3 className="text-sm font-bold text-gray-800 mb-4">More like this</h3>
              {relatedBlogs.length === 0 ? (
                <p className="text-xs text-gray-400">No related blogs found.</p>
              ) : (
                relatedBlogs.map((b) => (
                  <RelatedBlogCard key={b._id} blog={b} />
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}