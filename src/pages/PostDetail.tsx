import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Post, User } from '../types/index.js';
import { apiService } from '../services/api';
import './PostDetail.css';

export function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPostAndUser = async () => {
      try {
        setLoading(true);
        if (!id) throw new Error('Post ID not found');

        const postData = await apiService.getPostById(parseInt(id));
        setPost(postData);

        const userData = await apiService.getUserById(postData.userId);
        setUser(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchPostAndUser();
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          Error: {error || 'Post not found'}
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Back to Posts
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <button className="btn btn-secondary mb-4" onClick={() => navigate('/')}>
        ← Back to Posts
      </button>

      <article className="post-detail card">
        <div className="card-body">
          <h1 className="card-title mb-4">{post.title}</h1>

          {user && (
            <div className="user-info card mb-4">
              <div className="card-body">
                <h5 className="card-title">Author</h5>
                <p className="mb-1">
                  <strong>Name:</strong> {user.name}
                </p>
                <p className="mb-1">
                  <strong>Email:</strong> {user.email}
                </p>
              </div>
            </div>
          )}

          <div className="post-body mb-4">
            <p>{post.body}</p>
          </div>

          <div className="post-meta">
            <small className="text-muted">
              Post ID: {post.id} | User ID: {post.userId}
            </small>
          </div>
        </div>
      </article>
    </div>
  );
}
