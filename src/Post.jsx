import { useState } from "react";

// Function to format likes display (e.g., 3500 -> "3.5K", 22000 -> "22K")
const formatLikes = (count) => {
  if (count >= 1000) {
    const thousands = count / 1000;
    return thousands % 1 === 0 ? `${thousands.toFixed(0)}K` : `${thousands.toFixed(1)}K`;
  }
  return count.toString();
};

// Function to generate random likes between 300 and 50000
const getRandomLikes = () => {
  return Math.floor(Math.random() * (50000 - 300 + 1)) + 300;
};

export default function Post({ username, content, topic }) {
  const [likes, setLikes] = useState(getRandomLikes());
  const [comments, setComments] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleReport = () => {
    alert(`Reported post by ${username}`);
  };

  return (
    <div className="post">
      <div className="post-header">
        <div className="post-user-info">
          <div className="avatar">{username.charAt(0).toUpperCase()}</div>
          <div className="user-details">
            <h3>{username}</h3>
            <p className="topic-tag">📌 {topic}</p>
          </div>
        </div>
        <button className="report-btn" onClick={handleReport} title="Report">
          ⚠️
        </button>
      </div>

      <div className="post-content">
        {content}
      </div>

      <div className="post-footer">
        <button
          className={`post-action ${liked ? "active" : ""}`}
          onClick={handleLike}
        >
          👍 {formatLikes(likes)}
        </button>
        <button
          className="post-action"
          onClick={() => setComments(comments + 1)}
        >
          💬 {comments}
        </button>
      </div>
    </div>
  );
}
