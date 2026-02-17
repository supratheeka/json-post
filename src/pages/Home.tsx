import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Post } from '../types/index.js';
import { apiService } from '../services/api';
import './Home.css';

export function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await apiService.getPosts();
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Social Media Posts</h1>
      <div className="posts-container">
        {posts.map((post) => (
          <div key={post.id} className="card mb-3 post-card">
            <div className="card-body">
              <h5 className="card-title">{post.title}</h5>
              <p className="card-text">{post.body.substring(0, 100)}...</p>
              <div className="post-meta">
                <small className="text-muted">Post ID: {post.id}</small>
              </div>
              <button
                className="btn btn-primary mt-3"
                onClick={() => navigate(`/post/${post.id}`)}
              >
                View Post
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
