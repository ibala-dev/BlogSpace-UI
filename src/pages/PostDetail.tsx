import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

interface Post {
  id: number;
  title: string;
  content: string;
  author: {
    id: number;
    name: string;
  };
  createdAt: string;
}

function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // Fetch post
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get('/posts/' + id);
        setPost(response.data);
      } catch {
        setError('Failed to fetch post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  let currentUserId: string | null = null;

  const token = localStorage.getItem('token');

  if (token) {
    try {
      const payload = JSON.parse(
        atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')),
      );
      currentUserId = String(payload.sub);
    } catch {
      currentUserId = null;
    }
  }

  // Check whether logged-in user owns this post
  const isAuthor =
    post !== null &&
    currentUserId !== null &&
    currentUserId === String(post.author?.id);

  // Delete post
  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete('/posts/' + id);
      navigate('/');
    } catch {
      setError('Failed to delete post');
    }
  };

  if (loading) return <p className="center muted">Loading post...</p>;

  // Only replace the whole page with the error if the post never loaded
  if (!post) {
    return <div className="error">{error || 'Post not found'}</div>;
  }

  return (
    <article className="card">
      <Link to="/" className="back">← Back to posts</Link>

      <h1 className="post-title">{post.title}</h1>

      <p className="meta">
        By {post.author?.name ?? 'Unknown'} ·{' '}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      {error && <div className="error">{error}</div>}

      <div className="post-content">{post.content}</div>

      {isAuthor && (
        <div className="actions">
          <button
            className="btn btn-outline"
            onClick={() => navigate(`/posts/${id}/edit`)}
          >
            Edit
          </button>

          <button className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      )}
    </article>
  );
}

export default PostDetail;