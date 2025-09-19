import React from "react";

interface Video {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
}

const savedVideos: Video[] = [
  {
    id: 1,
    title: "Newton's Laws Explained",
    author: "Dr. Maya Patel",
    thumbnail: "https://via.placeholder.com/100x60.png?text=Video+1",
  },
  {
    id: 2,
    title: "Basic Physics Concepts",
    author: "Science Hub",
    thumbnail: "https://via.placeholder.com/100x60.png?text=Video+2",
  },
];

const UserDashboard: React.FC = () => {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f5f5f7", minHeight: "100vh" }}>
      <header style={{ backgroundColor: "#4f46e5", color: "white", padding: "16px", textAlign: "center", fontSize: "1.5rem", fontWeight: "bold" }}>
        EduFlow - User Dashboard
      </header>

      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        
        {/* Saved Videos Section */}
        <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)", flex: 1, padding: "20px" }}>
          <h2 style={{ marginTop: 0, color: "#333" }}>Saved Videos</h2>
          
          {savedVideos.map((video) => (
            <div key={video.id} style={{ display: "flex", alignItems: "center", marginBottom: "15px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
              <img src={video.thumbnail} alt={video.title} style={{ width: "100px", height: "60px", borderRadius: "8px", marginRight: "15px", objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: "1rem", color: "#111" }}>{video.title}</h3>
                <p style={{ margin: "5px 0 0 0", fontSize: "0.85rem", color: "#555" }}>{video.author}</p>
              </div>
              <button style={{ backgroundColor: "#4f46e5", color: "white", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem" }}>
                Watch
              </button>
            </div>
          ))}

          <div style={{ textAlign: "center", color: "#aaa", marginTop: "40px", fontSize: "1rem" }}>No more saved videos</div>
        </div>

        {/* Future Section */}
        <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)", flex: 1, padding: "20px" }}>
          <h2 style={{ marginTop: 0, color: "#333" }}>Coming Soon</h2>
          <div style={{ textAlign: "center", color: "#aaa", marginTop: "40px", fontSize: "1rem" }}>
            Feature under development. Stay tuned!
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;
