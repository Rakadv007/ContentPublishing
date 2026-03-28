import { useState } from "react";

export default function ProfilePage({ goToCreate, logout }) {

  const [posts] = useState(Math.floor(Math.random() * 20) + 1);
  const [followers] = useState(Math.floor(Math.random() * 1000) + 200);
  const [following] = useState(Math.floor(Math.random() * 500) + 50);

  return (
    <div
      style={{
        background: "#FFFBD9",
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "60px"
      }}
    >

      {/* TOP ROW */}
      <div
        style={{
          display: "flex",
          gap: "40px",
          alignItems: "center",
        }}
      >

        {/* PROFILE SIDE */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            width: "220px"
          }}
        >

          <img
  src="Gojo.jpg"
  alt="profile"
  style={{
    width: "220px",
    height: "220px",
    marginTop: "80px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "6px solid #546C37",
    boxShadow: "0 8px 18px rgba(0,0,0,0.25)"
  }}
/>

          <button
            onClick={logout}
            style={{
              marginTop: "20px",
              width: "100%",
              background: "#941C2F",
              color: "white",
              border: "none",
              padding: "12px",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 6px 10px rgba(0,0,0,0.2)"
            }}
          >
            Log Out
          </button>

        </div>


        {/* STATS CONTAINER */}
        <div
          style={{
            background: "#ADCA88",
            padding: "30px",
            borderRadius: "20px",
            width: "260px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            boxShadow: "0 8px 18px rgba(0,0,0,0.2)"
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
              fontSize: "18px"
            }}
          >
            <b style={{ color: "#ffffff" }}>Followers</b>
            <span>{followers}</span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
              fontSize: "18px"
            }}
          >
            <b style={{ color: "#ffffff" }}>Following</b>
            <span>{following}</span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "18px"
            }}
          >
            <b style={{ color: "#ffffff" }}>Posts</b>
            <span>{posts}</span>
          </div>

        </div>

      </div>


      {/* CREATE BUTTON */}
      <button
        onClick={goToCreate}
        style={{
          marginTop: "-50px",
          marginLeft: "50%",
          width: "260px",
          background: "#546C37",
          color: "white",
          border: "none",
          padding: "14px",
          borderRadius: "12px",
          fontWeight: "bold",
          fontSize: "16px",
          cursor: "pointer",
          boxShadow: "0 6px 12px rgba(0,0,0,0.2)"
        }}
      >
        Create More
      </button>

    </div>
  );
}