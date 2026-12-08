import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
      } catch (err) {
        setError('Failed to fetch post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);



  // Decode JWT and get logged-in user ID
  let currentUserId: string | null = null;

  const token = localStorage.getItem('token');

  if (token) {
    try {
      const payload = JSON.parse(
        atob(
          token.split('.')[1]
            .replace(/-/g, '+')
            .replace(/_/g, '/')
        )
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
    currentUserId === String(post.author.id);

  // Delete post
  const handleDelete = async () => {
    try {
      await api.delete('/posts/' + id);
      navigate('/');
    } catch (err) {
      setError('Failed to delete post');
    }
  };

  if (loading) return <p>Loading post...</p>;

  if (error) return <p>{error}</p>;

  if (!post) return <p>Post not found</p>;

  return (
    <div>
      <h1>{post.title}</h1>

      <p>Author: {post.author.name}</p>

      <p>
        Date: {new Date(post.createdAt).toLocaleDateString()}
      </p>

      <div>
        {post.content}
      </div>

      {isAuthor && (
        <div>
          <button onClick={() => navigate(`/posts/${id}/edit`)}>
            Edit
          </button>

          <button onClick={handleDelete}>
            Delete
          </button>
        </div>
      )}
    </div>
  );

  
}

export default PostDetail;
