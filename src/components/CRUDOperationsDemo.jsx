import React, { useState, useEffect } from 'react';
import axios from 'axios';

// API Endpoint untuk demo CRUD
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

const CRUDOperationsDemo = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [newPost, setNewPost] = useState({ title: '', body: '', userId: 1 });
  const [editingPost, setEditingPost] = useState(null); // Post yang sedang diedit

  // *** R (READ) - Fetch Posts ***
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Mengambil 5 posts pertama
      const response = await axios.get(`${API_URL}?_limit=5`);
      setPosts(response.data);
    } catch (err) {
      setError(`Gagal mengambil data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // *** C (CREATE) - Tambah Post Baru ***
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.body) {
      alert("Judul dan konten tidak boleh kosong.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // JSONPlaceholder hanya mensimulasikan POST. Data dikirim, tetapi tidak benar-benar tersimpan.
      const response = await axios.post(API_URL, newPost);
      
      // Karena JSONPlaceholder selalu mengembalikan ID 101 untuk POST baru,
      // kita akan menambahkan post ke daftar dengan ID yang unik secara lokal untuk demo.
      const addedPost = { ...newPost, id: Date.now() }; 
      setPosts([addedPost, ...posts]); 
      
      setNewPost({ title: '', body: '', userId: 1 }); // Reset form
      alert(`Post berhasil dibuat (Simulasi ID: ${addedPost.id})`);
    } catch (err) {
      setError(`Gagal membuat post: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // *** U (UPDATE) - Edit Post ***
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // JSONPlaceholder hanya mensimulasikan PUT.
      const response = await axios.put(`${API_URL}/${editingPost.id}`, editingPost);

      // Update state posts dengan data yang sudah diubah
      setPosts(posts.map(post => 
        post.id === editingPost.id ? { ...editingPost } : post
      ));
      
      setEditingPost(null); // Tutup form edit
      alert(`Post ID ${editingPost.id} berhasil diupdate (Simulasi)`);
    } catch (err) {
      setError(`Gagal mengupdate post: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // *** D (DELETE) - Hapus Post ***
  const handleDelete = async (postId) => {
    setLoading(true);
    setError(null);

    try {
      // JSONPlaceholder hanya mensimulasikan DELETE.
      await axios.delete(`${API_URL}/${postId}`);

      // Hapus post dari state secara lokal
      setPosts(posts.filter(post => post.id !== postId));

      alert(`Post ID ${postId} berhasil dihapus (Simulasi)`);
    } catch (err) {
      setError(`Gagal menghapus post: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="crud-demo">
      <h2>CRUD Operations Demo (Axios)</h2>
      <p>Simulasi Create, Read, Update, Delete menggunakan JSONPlaceholder API</p>

      {/* Loading & Error */}
      {loading && <p className="status-message">Sedang memproses...</p>}
      {error && <p className="error-state">Error: {error}</p>}

      {/* Form Tambah/Edit Post */}
      <div className="form-section">
        <h3>{editingPost ? 'Edit Post' : 'Tambah Post Baru'}</h3>
        <form onSubmit={editingPost ? handleUpdate : handleCreate}>
          <input
            type="text"
            placeholder="Judul Post"
            value={editingPost ? editingPost.title : newPost.title}
            onChange={(e) => editingPost 
              ? setEditingPost({...editingPost, title: e.target.value})
              : setNewPost({...newPost, title: e.target.value})
            }
            disabled={loading}
          />
          <textarea
            placeholder="Isi Konten"
            value={editingPost ? editingPost.body : newPost.body}
            onChange={(e) => editingPost
              ? setEditingPost({...editingPost, body: e.target.value})
              : setNewPost({...newPost, body: e.target.value})
            }
            disabled={loading}
          />
          <button type="submit" disabled={loading} className="btn btn-success">
            {editingPost ? 'Simpan Perubahan' : 'Buat Post'}
          </button>
          {editingPost && (
            <button type="button" onClick={() => setEditingPost(null)} className="btn btn-secondary">
              Batal
            </button>
          )}
        </form>
      </div>

      {/* Daftar Posts */}
      <div className="posts-section">
        <h3>Daftar Posts (Total: {posts.length})</h3>
        <button onClick={fetchPosts} disabled={loading} className="btn btn-primary">Refresh Posts</button>
        
        <div className="posts-list">
          {posts.map(post => (
            <div key={post.id} className="post-card">
              <h4>{post.title} (ID: {post.id})</h4>
              <p>{post.body}</p>
              <div className="post-actions">
                <button 
                  onClick={() => setEditingPost(post)} 
                  disabled={loading} 
                  className="btn btn-info"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(post.id)} 
                  disabled={loading} 
                  className="btn btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CRUDOperationsDemo;