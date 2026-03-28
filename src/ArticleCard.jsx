import { useState } from "react";

export default function ArticleCard({
  id,
  content,
  status,
  onEdit,
  onSaveEdit,
  onPublish,
  onDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(content);

  const handleSaveEdit = () => {
    if (editedContent.trim()) {
      onSaveEdit(id, editedContent);
      setIsEditing(false);
    } else {
      alert("Content cannot be empty.");
    }
  };

  const handleCancel = () => {
    setEditedContent(content);
    setIsEditing(false);
  };

  return (
    <div
      style={{
        backgroundColor: status === "draft" ? "#FFF3CD" : "#D4EDDA",
        border: `2px solid ${status === "draft" ? "#FFC107" : "#28A745"}`,
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "15px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <span
          style={{
            backgroundColor: status === "draft" ? "#FFC107" : "#28A745",
            color: "white",
            padding: "6px 12px",
            borderRadius: "20px",
            fontWeight: "bold",
            fontSize: "12px",
          }}
        >
          {status.toUpperCase()}
        </span>
        <button
          onClick={() => onDelete(id)}
          style={{
            backgroundColor: "#DC3545",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          🗑️ Delete
        </button>
      </div>

      {isEditing ? (
        <>
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            style={{
              width: "100%",
              minHeight: "200px",
              padding: "12px",
              fontSize: "16px",
              border: "2px solid #ddd",
              borderRadius: "6px",
              fontFamily: "Arial, sans-serif",
              resize: "vertical",
              marginBottom: "10px",
            }}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={handleSaveEdit}
              style={{
                backgroundColor: "#28A745",
                color: "white",
                border: "none",
                padding: "10px 16px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              style={{
                backgroundColor: "#6C757D",
                color: "white",
                border: "none",
                padding: "10px 16px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <p
            style={{
              color: "#333",
              lineHeight: "1.6",
              marginBottom: "15px",
              whiteSpace: "pre-wrap",
            }}
          >
            {content}
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              onClick={() => setIsEditing(true)}
              style={{
                backgroundColor: "#007BFF",
                color: "white",
                border: "none",
                padding: "10px 16px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Edit
            </button>
            {status === "draft" && (
              <button
                onClick={() => onPublish(id)}
                style={{
                  backgroundColor: "#28A745",
                  color: "white",
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Publish
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
