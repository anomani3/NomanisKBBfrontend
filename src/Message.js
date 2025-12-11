// src/Message.js
import React from "react";

const Message = ({ text }) => {
  return (
    <div style={{
      backgroundColor: "#4BB543",
      color: "white",
      padding: "10px 20px",
      borderRadius: "5px",
      margin: "10px 0",
      textAlign: "center",
      fontWeight: "bold",
      animation: "fadeIn 0.5s"
    }}>
      {text}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Message;
