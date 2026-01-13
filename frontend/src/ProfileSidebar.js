import React from "react";

function ProfileSidebar({ name, email, onLogout }) {
  const sidebarStyle = {
    position: "fixed",
    top: "90px",
    right: "20px",
    width: "300px",
    height: "auto",
    minHeight: "220px",
    background: "linear-gradient(180deg, #f0f9ff 0%, #e6f0fa 100%)",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0, 123, 255, 0.15), 0 3px 8px rgba(0, 0, 0, 0.05)",
    padding: "28px",
    zIndex: 1000,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    fontFamily: "'Inter', sans-serif",
    border: "1px solid #dbeafe",
    transition: "transform 0.4s ease, box-shadow 0.4s ease",
    transform: "translateY(0)",
    animation: "slideIn 0.6s cubic-bezier(.36,.07,.19,.97) both",
    backdropFilter: "blur(4px)",
    backgroundImage: "linear-gradient(180deg, #f0f9ff 0%, #e6f0fa 100%), url('data:image/svg+xml,%3Csvg width=\"100%25\" height=\"100%25\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cdefs%3E%3Cpattern id=\"clouds\" x=\"0\" y=\"0\" width=\"80\" height=\"80\" patternUnits=\"userSpaceOnUse\"%3E%3Cpath d=\"M20 40 Q25 35 30 40 T40 40 Q45 45 50 40 T60 40\" fill=\"%23b3e0ff\" opacity=\"0.1\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect x=\"0\" y=\"0\" width=\"100%25\" height=\"100%25\" fill=\"url(%23clouds)\"/%3E%3C/svg%3E')",
    backgroundSize: "cover",
  };

  const greetingStyle = {
    fontSize: "22px",
    fontWeight: 700,
    color: "#1e40af",
    marginBottom: "10px",
    letterSpacing: "-0.015em",
    textShadow: "0 1px 3px rgba(0, 123, 255, 0.1)",
  };

  const emailStyle = {
    fontSize: "15px",
    color: "#3b82f6",
    marginBottom: "20px",
    lineHeight: "1.6",
    fontWeight: 400,
    background: "rgba(59, 130, 246, 0.05)",
    padding: "6px 10px",
    borderRadius: "6px",
  };

  const logoutContainerStyle = {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "auto",
  };

  const logoutBtnStyle = {
    background: "linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)",
    color: "#ffffff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "15px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    boxShadow: "0 4px 12px rgba(0, 123, 255, 0.2)",
  };

  const handleMouseOver = (e) => {
    e.target.style.transform = "scale(1.08)";
    e.target.style.boxShadow = "0 6px 16px rgba(0, 123, 255, 0.3)";
  };

  const handleMouseOut = (e) => {
    e.target.style.transform = "scale(1)";
    e.target.style.boxShadow = "0 4px 12px rgba(0, 123, 255, 0.2)";
  };

  return (
    <div style={sidebarStyle}>
      <div style={greetingStyle}>Hi, {name}</div>
      <div style={emailStyle}>{email}</div>
      <div style={logoutContainerStyle}>
        <button
          style={logoutBtnStyle}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default ProfileSidebar;