import React from "react";

function Terms() {
  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(120deg, #eaf6fb 0%, #f8e1f1 100%)",
      width: "100vw", 
      margin: 0, 
      padding: 0, 
      boxSizing: "border-box",
    },
    card: {
      maxWidth: "100%", 
      width: "100vw", 
      background: "rgba(255, 255, 255, 0.98)",
      borderRadius: "0", 
      boxShadow: "0 12px 32px rgba(34, 87, 122, 0.14), 0 1.5px 4px rgba(0,0,0,0.04)",
      padding: "56px 48px 40px 48px",
      fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
      border: "1.5px solid #e6eaf0",
      animation: "fadeIn 1.1s cubic-bezier(.36,.07,.19,.97) both",
      boxSizing: "border-box",
      margin: 0, 
    },
    heading: {
      fontSize: "2.65rem",
      fontWeight: 800,
      color: "#125784",
      marginBottom: "30px",
      letterSpacing: "-.02em",
      paddingBottom: "12px",
      borderBottom: "3px solid #36c9ff",
      boxShadow: "0 2px 0 #eaf6fb",
    },
    subheading: {
      fontSize: "1.20rem",
      fontWeight: 700,
      color: "#15599e",
      marginTop: "32px",
      marginBottom: "10px",
      letterSpacing: "-.005em",
      position: "relative",
      paddingLeft: "14px",
    },
    text: {
      fontSize: "1.07rem",
      color: "#28415b",
      lineHeight: "1.8",
      marginBottom: "15px",
      fontWeight: 400,
      letterSpacing: "0.01em",
    },
    list: {
      margin: "0 0 18px 0",
      paddingLeft: "24px",
      color: "#495b6e",
    },
    listItem: {
      fontSize: "1.07rem",
      marginBottom: "7px",
      paddingLeft: "8px",
    },
    '@keyframes fadeIn': {
      from: { opacity: 0, transform: "translateY(18px)" },
      to: { opacity: 1, transform: "translateY(0)" },
    },
  };

  function Subheading({ children }) {
    return (
      <h2 style={styles.subheading}>
        <span style={{
          display: "inline-block",
          position: "absolute",
          left: 0,
          top: "6px",
          width: "6px",
          height: "22px",
          background: "linear-gradient(90deg,#36c9ff 40%,#cfa0e9 100%)",
          borderRadius: "3px",
          opacity: 0.7,
        }} />
        <span style={{ position: 'relative', left: '14px' }}>{children}</span>
      </h2>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Terms & Conditions</h1>
        <p style={styles.text}>
          Welcome to TripSero! These Terms and Conditions outline the rules and regulations for using our website and services.
        </p>

        <Subheading>1. Acceptance of Terms</Subheading>
        <p style={styles.text}>
          By accessing this website, you agree to comply with and be bound by these terms. If you do not agree, please do not use the website.
        </p>

        <Subheading>2. Intellectual Property</Subheading>
        <p style={styles.text}>
          All content on TripSero including text, graphics, and code is owned or licensed by us. You may not reuse, copy, or distribute any material without written consent.
        </p>

        <Subheading>3. User Responsibilities</Subheading>
        <ul style={styles.list}>
          <li style={styles.listItem}>Use the site lawfully and respectfully</li>
          <li style={styles.listItem}>Do not submit false or harmful content</li>
          <li style={styles.listItem}>Respect others' privacy and opinions</li>
        </ul>

        <Subheading>4. Limitation of Liability</Subheading>
        <p style={styles.text}>
          TripSero is not liable for any indirect damages resulting from the use of our site.
        </p>
      </div>
    </div>
  );
}

export default Terms;