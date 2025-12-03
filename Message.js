import React, { useEffect } from "react";
import "./Message.css";

export default function Message({ message, type = "success", onClose }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => onClose(), 3000);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className={`message ${type}`}>
      <span className="message-text">{message}</span>
      <button className="close-btn" onClick={onClose}>×</button>
    </div>
  );
}
