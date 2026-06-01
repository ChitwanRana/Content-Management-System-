import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postService } from '../../services/postService';
import { PostResponse } from '../../types/post';
import { formatDate } from '../../utils/formatting';
import { Heart, MessageCircle, Edit, Trash2 } from 'lucide-react';
import { showError } from '../../utils/toast';

export const DashboardPage: React.FC = () => {
  const [posts, setPosts] = useState<PostResponse[]>([]);
  const [drafts, setDrafts] = useState<PostResponse[]>([]);
  const [activeTab, setActiveTab] = useState<'published' | 'drafts'>('published');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      const [publishedRes, draftsRes] = await Promise.all([
        postService.getMyPublishedPosts(),
        postService.getMyDraftPosts(),
      ]);
      setPosts(publishedRes.data || []);
      setDrafts(draftsRes.data || []);
    } catch (err) {
      showError('Failed to load posts');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (postId: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postService.deletePost(postId);
        fetchPosts();
      } catch (err) {
        showError('Failed to delete post');
      }
    }
  };

  const displayPosts = activeTab === 'published' ? posts : drafts;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Posts</h1>
              <p className="text-gray-600 mt-2">Create and manage your content</p>
            </div>
            <Link
              to="/dashboard/create-post"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              + New Post
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('published')}
              className={`py-4 px-1 border-b-2 font-medium transition ${
                activeTab === 'published'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Published ({posts.length})
            </button>
            <button
              onClick={() => setActiveTab('drafts')}
              className={`py-4 px-1 border-b-2 font-medium transition ${
                activeTab === 'drafts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Drafts ({drafts.length})
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : displayPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">
              {activeTab === 'published'
                ? "You haven't published any posts yet"
                : "You don't have any draft posts"}
            </p>
            <Link
              to="/dashboard/create-post"
              className="text-blue-600 hover:underline font-medium"
            >
              Create your first post
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {displayPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg border hover:shadow-lg transition p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 cursor-pointer">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{formatDate(post.created_at)}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/dashboard/edit-post/${post.id}`}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                    >
                      <Edit size={20} />
                    </Link>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <p className="text-gray-700 line-clamp-2 mb-4">
                  {post.description || post.content}
                </p>

                <div className="flex gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Heart size={16} />
                    <span>{post.likes_count || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle size={16} />
                    <span>{post.comments_count || 0}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
