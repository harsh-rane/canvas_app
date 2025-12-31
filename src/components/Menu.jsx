import React, { useState } from "react";

const Menu = () => {
  const [media, setMedia] = useState([
    "https://picsum.photos/200/120",
    "https://picsum.photos/210/120",
    "https://picsum.photos/220/120",
  ]);

  const handleUploadMedia = (e) => {
    const files = Array.from(e.target.files);
    const imageUrl = files.map(file => URL.createObjectURL(file));
    setMedia(prev => [...imageUrl, ...prev]);
    e.target.value = "";
  };

  return (
    <div
      style={{
        width: 220,
        padding: 12,
        background: "#FFFFFF",
        borderRight: "1px solid #E0E0E0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div>
        Upload Media
      </div>

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleUploadMedia}
        style={{ marginBottom: 12, width: "100%",
          background: "#E53935",
          color: "#fff",
          border: "none",
          padding: "8px 10px",
          borderRadius: 4,
          marginBottom: 10,
          marginTop: 10,
          marginRight: 10,
          cursor: "pointer", }}
      />

      <div style={{
          flex: 1,
          overflowY: "auto",
          padding: 12,
        }}>
        {media.map((src, index) => (
          <img
            key={index}
            src={src}
            draggable
            onDragStart={(e) => e.dataTransfer.setData("src", src)}
            style={{
              width: "100%",
              marginBottom: 10,
              borderRadius: 4,
              cursor: "grab",
              border: "1px solid #E0E0E0",
            }}
          />
        ))}
      </div>
    </div>
  );
}
export default Menu;