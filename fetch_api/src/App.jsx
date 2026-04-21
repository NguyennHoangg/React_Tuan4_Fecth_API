import { useEffect, useState } from 'react'
import './App.css'

function App() {
  // Dữ liệu gốc từ API
  const [originalPosts, setOriginalPosts] = useState([]);
  
  // Dữ liệu hiển thị (đã lọc)
  const [filteredPosts, setFilteredPosts] = useState([]);
  
  // Search query
  const [searchQuery, setSearchQuery] = useState('');
  
  // Loading & Error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch posts only once
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!res.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await res.json();
        setOriginalPosts(data);
        setFilteredPosts(data); // Ban đầu hiển thị tất cả
        console.log('Posts fetched:', data);

      } catch (error) {
        setError(error.message);

      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []); // Dependency array rỗng - chỉ gọi 1 lần

  // Xử lý search - không gọi lại API
  const handleSearch = (value) => {
    setSearchQuery(value);
    
    // Tìm kiếm trong dữ liệu gốc, không mutate
    const filtered = originalPosts.filter((post) =>
      post.title.toLowerCase().includes(value.toLowerCase())
    );
    
    setFilteredPosts(filtered);
  };

  if(loading){
    return(
      <div className="container">
        <p>Đang tải dữ liệu...</p>
      </div>
    )
  }

  if(error){
    return(
      <div className="container">
        <p>Lỗi: {error}</p>
      </div>
    )
  }

  return (
    <>
    <div className="container">
      <h1>Danh sách Posts</h1>
      <p>Tổng posts: {originalPosts.length} | Kết quả tìm: {filteredPosts.length}</p>
      
      {/* Search Input */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Tìm kiếm theo title..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Posts List */}
      <div className="posts-list">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div key={post.id} className="post-item">
              <h3>Post #{post.id}: {post.title}</h3>
              <p>{post.body}</p>
              <small>User ID: {post.userId}</small>
            </div>
          ))
        ) : (
          <p className="no-results">Không tìm thấy posts phù hợp</p>
        )}
      </div>
    </div>
    </>
  )
}

export default App
