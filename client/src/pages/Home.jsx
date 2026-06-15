import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosInstance from "../utils/axiosInstance";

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

// Blog Card Component
const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blog/${blog._id}`} className="block group">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-200 h-full">

        {/* Author info — ABOVE image */}
        <div className="flex items-center gap-2 px-4 pt-4 pb-2">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center flex-shrink-0">
            {blog.author?.avatar ? (
              <img
                src={`http://localhost:5000${blog.author.avatar}`}
                alt={blog.author?.username}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-blue-600 font-bold text-xs uppercase">
                {blog.author?.username?.charAt(0) || "U"}
              </span>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-800">
              {blog.author?.username || "Unknown"}
            </p>
            <p className="text-xs text-gray-400">
              Posted {timeAgo(blog.createdAt)} · Via Web
            </p>
          </div>
        </div>

        {/* Blog Image */}
        <div className="w-full h-48 overflow-hidden bg-gray-100">
          {blog.image ? (
            <img
              src={`http://localhost:5000${blog.image}`}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Blog Title + Excerpt */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-1.5 line-clamp-2 group-hover:text-blue-600 transition leading-snug">
            {blog.title}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
            {blog.description}
          </p>
        </div>

      </div>
    </Link>
  );
};

// Skeleton loader
const BlogCardSkeleton = () => (
  <div className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
    <div className="flex items-center gap-2 px-4 pt-4 pb-2">
      <div className="w-8 h-8 rounded-full bg-gray-200" />
      <div>
        <div className="h-3 bg-gray-200 rounded w-20 mb-1" />
        <div className="h-2 bg-gray-200 rounded w-28" />
      </div>
    </div>
    <div className="w-full h-48 bg-gray-200" />
    <div className="p-4">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
      <div className="h-3 bg-gray-200 rounded w-full mb-1" />
      <div className="h-3 bg-gray-200 rounded w-2/3" />
    </div>
  </div>
);

export default function Home() {
  const { user } = useAuth();
  const location = useLocation();
  const isMyBlogsPage = location.pathname === "/my-blogs";

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError("");
      try {
        // If on /my-blogs page → fetch only user's blogs
        // If on / page → fetch ALL blogs regardless of login status
        const endpoint = isMyBlogsPage ? "/blogs/my-blogs" : "/blogs";
        const res = await axiosInstance.get(endpoint);
        setBlogs(res.data);
      } catch (err) {
        setError("Failed to load blogs. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [isMyBlogsPage]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full px-8 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">
            {isMyBlogsPage ? "My Blogs" : "Latest Blogs"}
          </h1>
          {user && isMyBlogsPage && (
            <Link
              to="/add-blog"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-md transition"
            >
              + Add Blog
            </Link>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-md px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {/* Blog Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <BlogCardSkeleton key={i} />)}
          </div>
        ) : blogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-gray-500 font-medium text-sm mb-2">
              {isMyBlogsPage ? "You haven't written any blogs yet" : "No blogs available"}
            </h3>
            {isMyBlogsPage && user && (
              <Link
                to="/add-blog"
                className="mt-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-md transition"
              >
                Write your first blog
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
