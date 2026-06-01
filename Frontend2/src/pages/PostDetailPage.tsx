import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postService } from '../../services/postService';
import { interactionService } from '../../services/interactionService';
import { PostResponse, Comment } from '../../types/post';
import { formatDate } from '../../utils/formatting';
import { Heart, MessageCircle, Flag, Share2 } from 'lucide-react';
import { showError, showSuccess } from '../../utils/toast';
import { useAuth } from '../../hooks/useAuth';

export const PostDetailPage: React.FC = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [post, setPost] = useState<PostResponse | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLiked, setIsLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    if (postId) {
      fetchPostDetails();
    }
  }, [postId]);

  const fetchPostDetails = async () => {
    if (!postId) return;
    setIsLoading(true);
    try {
      const [postRes, commentsRes] = await Promise.all([
        postService.getPostById(postId),
        interactionService.getComments(postId),
      ]);
      setPost(postRes.data);
      setComments(commentsRes.data || []);
    } catch (err) {
      showError('Failed to load post');
      navigate('/blog');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!postId) return;
    try {
      await interactionService.toggleLike(postId);
      setIsLiked(!isLiked);
      if (post) {
        setPost({
          ...post,
          likes_count: (post.likes_count || 0) + (isLiked ? -1 : 1),
        });
      }
    } catch (err) {
      showError('Failed to toggle like');
    }
  };

  const handleAddComment = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!postId || !commentText.trim()) return;

    setIsSubmittingComment(true);
    try {
      await interactionService.addComment(postId, commentText);
      setCommentText('');
      showSuccess('Comment added successfully');
      await fetchPostDetails();
    } catch (err) {
      showError('Failed to add comment');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!window.confirm('Delete this comment?')) return;

    try {
      await interactionService.deleteComment(commentId);
      setComments(comments.filter((c) => c.id !== commentId));
      showSuccess('Comment deleted');
    } catch (err) {
      showError('Failed to delete comment');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Post not found</p>
          <button onClick={() => navigate('/blog')} className="text-blue-600 hover:underline mt-2">
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Article */}
        <article className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
            <div className="flex items-center justify-between text-gray-600">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  {user?.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{user?.email}</p>
                  <p className="text-sm">{formatDate(post.created_at)}</p>
                </div>
              </div>
            </div>
          </header>

          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
          </div>

          {/* Actions */}
          <div className="border-t border-b py-4 flex gap-6">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 font-medium transition ${
                isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
              }`}
            >
              <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
              <span>{post.likes_count || 0}</span>
            </button>
            <button className="flex items-center gap-2 text-gray-600 font-medium hover:text-blue-600 transition">
              <MessageCircle size={20} />
              <span>{comments.length}</span>
            </button>
            <button className="flex items-center gap-2 text-gray-600 font-medium hover:text-blue-600 transition">
              <Share2 size={20} />
              <span>Share</span>
            </button>
            <button className="flex items-center gap-2 text-gray-600 font-medium hover:text-orange-600 transition">
              <Flag size={20} />
              <span>Report</span>
            </button>
          </div>
        </article>

        {/* Comments Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Comments</h2>

          {/* Add Comment */}
          {isAuthenticated ? (
            <div className="mb-8 pb-8 border-b">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your thoughts..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
              <button
                onClick={handleAddComment}
                disabled={!commentText.trim() || isSubmittingComment}
                className="mt-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
              >
                {isSubmittingComment ? 'Posting...' : 'Post Comment'}
              </button>
            </div>
          ) : (
            <div className="mb-8 pb-8 border-b p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600 mb-4">
                Please{' '}
                <button onClick={() => navigate('/login')} className="text-blue-600 hover:underline">
                  sign in
                </button>{' '}
                to comment
              </p>
            </div>
          )}

          {/* Comments List */}
          {comments.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No comments yet. Be the first to comment!</p>
          ) : (
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-gray-900">{comment.author_name}</p>
                      <p className="text-sm text-gray-600">{formatDate(comment.created_at)}</p>
                    </div>
                    {user?.id === comment.author_id && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <p className="text-gray-700">{comment.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
