import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getInbox, getSent } from "../api/messageApi";
import "../css/Conversations.css";

const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

/**
 * Group messages by (product + other user) to create thread-like conversations
 */
function groupMessagesByThread(messages, currentUserId) {
  const threads = {};
  messages.forEach((msg) => {
    const otherUser = msg.sender.id === currentUserId ? msg.receiver : msg.sender;
    const key = `${msg.product.id}_${otherUser.id}`;
    if (!threads[key]) {
      threads[key] = {
        productId: msg.product.id,
        productName: msg.product.name || msg.product.title,
        productImg: msg.product.imageUrl,
        otherUser,
        messages: [],
      };
    }
    threads[key].messages.push(msg);
  });
  // Sort by latest message
  return Object.values(threads).sort(
    (a, b) =>
      new Date(b.messages[b.messages.length - 1].sentAt) -
      new Date(a.messages[a.messages.length - 1].sentAt)
  );
}

export default function Conversations() {
  const { user } = useAuth();
  const [tab, setTab] = useState("inbox");
  const [inboxThreads, setInboxThreads] = useState([]);
  const [sentThreads, setSentThreads] = useState([]);
  const [selectedThread, setSelectedThread] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sendingMessage, setSendingMessage] = useState(false);

  // Load messages function
  const loadMessages = async () => {
    if (!user) return;

    setLoading(true);
    setError(null);
    try {
      const [inbox, sent] = await Promise.all([
        getInbox(user.id),
        getSent(user.id),
      ]);

      setInboxThreads(groupMessagesByThread(inbox || [], user.id));
      setSentThreads(groupMessagesByThread(sent || [], user.id));
    } catch (err) {
      console.error("Failed to load messages", err);
      setError(err.message || "Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  // Load messages on mount
  useEffect(() => {
    loadMessages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (!user) {
    return <div className="messages-page">Please log in to view messages.</div>;
  }

  const threads = tab === "inbox" ? inboxThreads : sentThreads;

  return (
    <div className="messages-page">
      <h1>Messages</h1>

      <div className="messages-grid">
        {/* Thread List */}
        <div className="messages-list-area">
          <div className="messages-tabs">
            <button
              className={tab === "inbox" ? "active" : ""}
              onClick={() => setTab("inbox")}
            >
              Inbox ({inboxThreads.length})
            </button>
            <button
              className={tab === "sent" ? "active" : ""}
              onClick={() => setTab("sent")}
            >
              Sent ({sentThreads.length})
            </button>
          </div>

          <div className="threads-container">
            {loading ? (
              <div className="loading">Loading messages...</div>
            ) : error ? (
              <div className="error">{error}</div>
            ) : threads.length === 0 ? (
              <div className="empty">No messages yet</div>
            ) : (
              threads.map((thread, idx) => (
                <div
                  key={idx}
                  className={`thread-item ${selectedThread === idx ? "active" : ""}`}
                  onClick={() => setSelectedThread(idx)}
                >
                  <div className="thread-product">
                    {thread.productImg && (
                      <img
                        src={
                          thread.productImg.startsWith("http")
                            ? thread.productImg
                            : `${BASE}${thread.productImg}`
                        }
                        alt={thread.productName}
                      />
                    )}
                  </div>
                  <div className="thread-info">
                    <div className="thread-product-name">{thread.productName}</div>
                    <div className="thread-user-name">
                      {tab === "inbox" ? `From: ${thread.otherUser.firstName || thread.otherUser.fullname}` : `To: ${thread.otherUser.firstName || thread.otherUser.fullname}`}
                    </div>
                    <div className="thread-last-message">
                      {thread.messages[thread.messages.length - 1].content}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Message View */}
        <div className="message-view-area">
          {selectedThread !== null && threads[selectedThread] ? (
            <>
              <div className="message-view-header">
                <div className="thread-header-info">
                  {threads[selectedThread].productImg && (
                    <img
                      src={
                        threads[selectedThread].productImg.startsWith("http")
                          ? threads[selectedThread].productImg
                          : `${BASE}${threads[selectedThread].productImg}`
                      }
                      alt={threads[selectedThread].productName}
                    />
                  )}
                  <div>
                    <h3>{threads[selectedThread].productName}</h3>
                    <p>
                      {threads[selectedThread].otherUser.firstName ||
                        threads[selectedThread].otherUser.fullname}
                    </p>
                  </div>
                </div>
              </div>

              <div className="messages-display">
                {threads[selectedThread].messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`message ${
                      msg.sender.id === user.id ? "sent" : "received"
                    }`}
                  >
                    <div className="msg-sender">
                      {msg.sender.firstName || msg.sender.fullname}
                    </div>
                    <div className="msg-content">{msg.content}</div>
                    <div className="msg-time">
                      {new Date(msg.sentAt).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="message-input-area">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const content = e.target.message.value;
                    if (!content.trim()) return;

                    setSendingMessage(true);
                    try {
                      const { sendMessage } = await import("../api/messageApi");
                      await sendMessage(
                        threads[selectedThread].productId,
                        user.id ?? user.userId,
                        content,
                        threads[selectedThread].otherUser.id ?? threads[selectedThread].otherUser.userId
                      );
                      e.target.message.value = "";
                      await loadMessages();
                    } catch (err) {
                      console.error(err);
                      alert("Failed to send message: " + err.message);
                    } finally {
                      setSendingMessage(false);
                    }
                  }}
                >
                  <div className="input-group">
                    <textarea
                      name="message"
                      placeholder="Type your reply..."
                      rows="3"
                      disabled={sendingMessage}
                    />
                    <button type="submit" disabled={sendingMessage}>
                      {sendingMessage ? "Sending..." : "Send"}
                    </button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div className="no-selection">
              {loading ? "Loading..." : "Select a message to view"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
