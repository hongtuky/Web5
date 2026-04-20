import { useState, useEffect } from 'react';
import './BlogList.css';

function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [author, setAuthor] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('http://localhost:8081/v1/api/posts');
      const result = await response.json();
      
      if (result.status === 'success') {
        setPosts(result.data);
      } else {
        setError('Failed to fetch posts');
      }
    } catch (err) {
      setError('Error fetching posts: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    setCreating(true);
    
    try {
      const response = await fetch('http://localhost:8081/v1/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          slug,
          description: description || '',
          content,
          image: image || '',
          author: author || 'Anonymous',
        }),
      });

      const result = await response.json();
      
      if (result.status === 'success') {
        setTitle('');
        setSlug('');
        setDescription('');
        setContent('');
        setImage('');
        setAuthor('');
        setShowForm(false);
        setError(null);
        await fetchPosts();
        alert('Post created successfully!');
      } else {
        setError('Error: ' + result.message);
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      const response = await fetch(`http://localhost:8081/v1/api/posts/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (result.status === 'success') {
        await fetchPosts();
        alert('Post deleted!');
      } else {
        setError('Error: ' + result.message);
      }
    } catch (err) {
      setError('Error: ' + err.message);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h1>📝 Blog Simple</h1>
      {error && <div className="error-message">{error}</div>}
      
      <button className="btn-add" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : '+ New Post'}
      </button>

      {showForm && (
        <form onSubmit={handleCreatePost} className="form-create">
          <h2>Create New Post</h2>
          <input 
            type="text" 
            placeholder="Title (required)" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
          />
          <input 
            type="text" 
            placeholder="Slug (required)" 
            value={slug} 
            onChange={(e) => setSlug(e.target.value)} 
            required 
          />
          <input 
            type="text" 
            placeholder="Description" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
          />
          <textarea 
            placeholder="Content (required)" 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            required 
            rows="5" 
          />
          <input 
            type="text" 
            placeholder="Image URL" 
            value={image} 
            onChange={(e) => setImage(e.target.value)} 
          />
          <input 
            type="text" 
            placeholder="Author" 
            value={author} 
            onChange={(e) => setAuthor(e.target.value)} 
          />
          <button 
            type="submit" 
            className="btn-submit" 
            disabled={creating}
          >
            {creating ? 'Creating...' : 'Create'}
          </button>
        </form>
      )}

      <div className="posts-grid">
        {posts.length === 0 ? (
          <p className="no-posts">No posts yet</p>
        ) : (
          posts.map((post) => (
            <div key={post._id} className="post-card">
              <h3>{post.title}</h3>
              <p className="post-slug">Slug: <strong>{post.slug}</strong></p>
              <p className="post-content">{post.content}</p>
              <p className="post-meta">
                Author: {post.author || 'Anonymous'} | 
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
              <button 
                className="btn-delete" 
                onClick={() => handleDeletePost(post._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default BlogList;
