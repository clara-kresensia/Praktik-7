// File: src/components/AdvancedFetchingDemo.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Import Axios

const AdvancedFetchingDemo = () => {
  const [users, setUsers] = useState([]); // Daftar semua users
  const [selectedUserId, setSelectedUserId] = useState(''); // User ID yang dipilih
  const [userPosts, setUserPosts] = useState([]); // Posts dari user yang dipilih
  const [loading, setLoading] = useState({
    users: true, // Loading untuk daftar users
    posts: false // Loading untuk posts per user
  });
  const [error, setError] = useState(null); // Error state
  const [searchTerm, setSearchTerm] = useState(''); // State untuk fitur search

  // Fetch semua users menggunakan Axios (Run sekali saat mount)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(prev => ({ ...prev, users: true }));
        setError(null);
        console.log('Fetching users...');
        
        // Axios otomatis handle JSON parsing dan error status
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        
        console.log('Users berhasil diambil:', response.data);
        setUsers(response.data);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError(`Gagal mengambil data users: ${err.message}`);
      } finally {
        setLoading(prev => ({ ...prev, users: false }));
      }
    };
    fetchUsers();
  }, []); // Run sekali

  // Fetch posts berdasarkan user ID (Dependent fetching)
  useEffect(() => {
    if (!selectedUserId) return; // Tidak fetch jika tidak ada user yang dipilih

    const fetchUserPosts = async () => {
      try {
        setLoading(prev => ({ ...prev, posts: true })); // Set loading posts true
        setError(null);
        console.log(`Fetching posts untuk user ${selectedUserId}...`);

        // Menggunakan Axios dengan URL yang bergantung pada selectedUserId
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}`); 
        
        console.log('Posts berhasil diambil:', response.data);
        setUserPosts(response.data);
      } catch (err) {
        console.error('Error fetching posts:', err);
        setError(`Gagal mengambil posts: ${err.message}`);
      } finally {
        setLoading(prev => ({ ...prev, posts: false }));
      }
    };
    fetchUserPosts();
  }, [selectedUserId]); // Dependency: re-fetch ketika selectedUserId berubah

  // Filter users berdasarkan search term
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || // Filter berdasarkan nama
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) // Filter berdasarkan email
  );

  // Reset selection
  const resetSelection = () => {
    setSelectedUserId('');
    setUserPosts([]);
    setSearchTerm('');
  };

  // Rendering
  return (
    <div className="advanced-fetching-demo">
      <h2>Advanced Data Fetching Demo</h2> 
      <p>Dependent fetching, search, dan optimisasi dengan Axios</p> 

      {/* Search Box */}
      <div className="search-section"> 
        <input
          type="text" 
          placeholder="Cari user berdasarkan nama atau email..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          className="search-input" 
        />
        <button onClick={resetSelection} className="btn btn-secondary"> 
          Reset 
        </button>
      </div>

      {/* Users List */}
      <div className="users-section"> 
        <h3>Daftar Users</h3> 
        {loading.users ? ( // Jika loading users
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Memuat daftar users...</p>
          </div>
        ) : error ? ( // Jika ada error
          <div className="error-state">
            <p>{error}</p> 
          </div>
        ) : (
          <div className="users-grid">
            {filteredUsers.map(user => ( // Mapping users hasil filter
              <div
                key={user.id} 
                className={`user-card ${selectedUserId === user.id.toString() ? 'active' : ''}`} // Active state
                onClick={() => setSelectedUserId(user.id.toString())} // Set selected user
              >
                <h4>{user.name}</h4> 
                <p>{user.email}</p> 
                <p>{user.company.name}</p> 
                <p>{user.website}</p> 
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Posts Section */}
      {selectedUserId && ( // Hanya tampilkan jika user sudah dipilih
        <div className="posts-section"> 
          <h3>
            Posts dari User ({users.find(u => u.id.toString() === selectedUserId)?.name}) 
            {loading.posts && <span className="loading-badge">Loading...</span>} {/* Badge loading posts */}
          </h3>
          {error && !loading.posts ? ( // Error state untuk posts
            <div className="error-state">
              <p>{error}</p> 
            </div>
          ) : (
            <div className="posts-list">
              {userPosts.map(post => ( // Mapping posts
                <div key={post.id} className="post-item"> 
                  <h4>{post.title}</h4> 
                  <p>{post.body}</p> 
                </div>
              ))}
              {userPosts.length === 0 && !loading.posts && ( // Empty state
                <div className="empty-state">
                  <p>User ini belum membuat posts</p> 
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Statistics */}
      <div className="stats-section"> 
        <h4>Statistics:</h4> 
        <div className="stats-grid"> 
          <div className="stat-card">
            <span className="stat-number">{users.length}</span> 
            <span className="stat-label">Total Users</span> 
          </div>
          <div className="stat-card">
            <span className="stat-number">{filteredUsers.length}</span> 
            <span className="stat-label">Filtered Users</span> 
          </div>
          <div className="stat-card">
            <span className="stat-number">{userPosts.length}</span> 
            <span className="stat-label">User Posts</span> 
          </div>
          <div className="stat-card">
            <span className="stat-number">{selectedUserId ? 'Ya' : 'Tidak'}</span> 
            <span className="stat-label">User Selected</span> 
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFetchingDemo;