import React from "react";
import "../css/Messages.css";

export default function MessageList({ messages = [], type = "inbox", onSelect, selectedId }) {
  if (!messages.length) return <div className="messages-empty">No messages</div>;

  return (
    <div className="messages-list">
      {messages.map((m) => (
        <div
          className={`message-item ${selectedId === m.id ? "selected" : ""}`}
          key={m.id}
          onClick={() => onSelect?.(m)}
        >
          <div className="message-meta">
            <span className="message-from">
              {type === "inbox"
                ? `From: ${m.sender?.id ?? m.sender?.userId ?? "#"}`
                : `To: ${m.receiver?.id ?? m.receiver?.userId ?? "#"}`}
            </span>
            <span className="message-date">
              {m.sentAt ? new Date(m.sentAt).toLocaleString() : ""}
            </span>
          </div>
          <div className="message-content">{m.content}</div>
          <button className="reply-button" onClick={(e) => { e.stopPropagation(); onSelect?.(m); }}>Reply</button>

        </div>
      ))}
    </div>
  );
}
