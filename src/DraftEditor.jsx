import { useState } from "react";

export default function DraftEditor({ onSaveDraft }) {
  const [draftContent, setDraftContent] = useState("");

  const handleSaveDraft = () => {
    if (draftContent.trim()) {
      onSaveDraft(draftContent);
      setDraftContent("");
    } else {
      alert("Please write something before saving.");
    }
  };

  return (
    <div className="section-view">
      <h1>Create Draft</h1>
      <textarea
        placeholder="Write your article here..."
        className="create-textarea"
        value={draftContent}
        onChange={(e) => setDraftContent(e.target.value)}
        style={{
          width: "100%",
          minHeight: "300px",
          padding: "15px",
          fontSize: "16px",
          border: "2px solid #ccc",
          borderRadius: "8px",
          fontFamily: "Arial, sans-serif",
          resize: "vertical",
        }}
      />
      <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
        <button
          onClick={handleSaveDraft}
          style={{
            backgroundColor: "#546C37",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Save Draft
        </button>
        <span style={{ marginTop: "12px", color: "#666" }}>
          {draftContent.length} characters
        </span>
      </div>
    </div>
  );
}
