// src/ProfileAvatar.js
import React from "react";

function getInitials(fullName = "") {
  if (!fullName) return "U"; 
  const parts = fullName.trim().split(" ");
  const first = parts[0]?.[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}


const ProfileAvatar = ({ name, onClick }) => {
  return (
    <div
      onClick={onClick}
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: "#000",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "16px",
        marginLeft: "20px"
      }}
    >
      {getInitials(name)}
    </div>
  );
};

export default ProfileAvatar;
