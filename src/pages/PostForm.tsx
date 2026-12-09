import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import api from '../api/axios';

interface Post {
  id: number;
  title: string;
  content: string;
}

interface ApiErrorResponse {
  message?: string | string[];
}

function PostForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  // Load existing post when editing
  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      try {
        const response = await api.get<Post>('/posts/' + id);

        setTitle(response.data.title);
        setContent(response.data.content);
      } catch {
        setError('Failed to load post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  // Create or update post
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    setSaving(true);

    try {
      let response;

      if (isEditing) {
        response = await api.patch('/posts/' + id, {
          title,
          content,
        });
      } else {
        response = await api.post('/posts', {
          title,
          content,
        });
      }

      const savedPost = response.data;

      if (isEditing) {
        navigate('/posts/' + id);
      } else if (savedPost.id) {
        navigate('/posts/' + savedPost.id);
      } else {
        navigate('/');
      }
    } catch (err: unknown) {
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        if (err.response?.status === 400) {
          const message = err.response.data?.message;

          setError(
            Array.isArray(message)
              ? message.join(', ')
              : message || 'Validation failed',
          );
        } else {
          setError(
            err.response?.data?.message?.toString() || 'Something went wrong',
          );
        }
      } else {
        setError('Something went wrong');
      }
      setSaving(false);
    }
  };

  if (loading) return <p className="center muted">Loading post...</p>;

  return (
    <div className="card">
      <h1>{isEditing ? 'Edit Post' : 'Create Post'}</h1>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            placeholder="Enter post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            placeholder="Write your post..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving
              ? 'Saving...'
              : isEditing
                ? 'Update Post'
                : 'Create Post'}
          </button>

          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostForm;