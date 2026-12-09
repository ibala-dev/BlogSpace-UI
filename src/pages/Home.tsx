import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

interface Post {
  id: number;
  title: string;
  content: string; // added so we can show a preview
  author: {
    id: number;
    name: string;
  };
  createdAt: string;
}

function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get('/posts');
        setPosts(response.data);
      } catch (err) {
        setError('Failed to fetch posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p className="center muted">Loading posts...</p>;

  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1 className="page-title">Latest posts</h1>

      {posts.length === 0 ? (
        <div className="center empty">
          <h2>No posts yet</h2>
          <p className="muted">Be the first to write something.</p>
          <Link to="/posts/new" className="btn btn-primary">
            Create a post
          </Link>
        </div>
      ) : (
        <div className="post-list">
          {posts.map((post) => (
            <article key={post.id} className="card post-card">
              <h2>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h2>

              <p className="meta">
                By {post.author?.name ?? 'Unknown'} ·{' '}
                {new Date(post.createdAt).toLocaleDateString()}
              </p>

              <p className="preview">
                {post.content.length > 150
                  ? post.content.slice(0, 150) + '...'
                  : post.content}
              </p>

              <Link to={`/posts/${post.id}`} className="read-more">
                Read more →
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;