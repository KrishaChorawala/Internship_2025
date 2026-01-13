import React from "react";

function CookiePolicy() {
  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(120deg, #f0f9ff 0%, #f9e8f5 100%)",
      width: "100vw", 
      margin: 0,
      padding: 0,
      boxSizing: "border-box",
    },
    card: {
      maxWidth: "3500px", 
      width: "100%", 
      background: "rgba(255, 255, 255, 0.98)",
      borderRadius: "18px",
      boxShadow: "0 12px 32px rgba(34, 87, 122, 0.14), 0 1.5px 4px rgba(0,0,0,0.04)",
      padding: "56px 48px 40px 48px",
      fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
      border: "1.5px solid #e6eaf0",
      animation: "fadeIn 1.1s cubic-bezier(.36,.07,.19,.97) both",
      boxSizing: "border-box",
      margin: "0 20px", 
    },
    heading: {
      fontSize: "2.65rem",
      fontWeight: 800,
      color: "#125784",
      marginBottom: "30px",
      letterSpacing: "-.02em",
      paddingBottom: "12px",
      borderBottom: "3px solid #36c9ff",
      boxShadow: "0 2px 0 #f0f9ff",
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
          background: "linear-gradient(90deg, #36c9ff 40%, #cfa0e9 100%)",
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
        <h1 style={styles.heading}>Cookie Policy</h1>

        <p style={styles.text}>
          This Cookie Policy explains how TripSero uses cookies to improve your experience and personalize interactions.
        </p>

        <Subheading>1. What Are Cookies?</Subheading>
        <p style={styles.text}>
          Cookies are small files stored on your device that help us remember preferences and activity.
        </p>

        <Subheading>2. How We Use Cookies</Subheading>
        <ul style={styles.list}>
          <li style={styles.listItem}>To remember user preferences and login status</li>
          <li style={styles.listItem}>To analyze site traffic and improve performance</li>
          <li style={styles.listItem}>To deliver personalized content (if accepted)</li>
        </ul>

        <Subheading>3. Cookie Types</Subheading>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Essential:</strong> Required for core features</li>
          <li style={styles.listItem}><strong>Analytics:</strong> Help us understand how the site is used</li>
          <li style={styles.listItem}><strong>Marketing:</strong> Track interactions for advertising (optional)</li>
        </ul>

        <Subheading>4. Managing Cookies</Subheading>
        <p style={styles.text}>
          You can disable cookies in your browser. Doing so may limit certain features on TripSero.
        </p>

        <Subheading>5. Updates</Subheading>
        <p style={styles.text}>
          We may update this Cookie Policy as needed. Check this page for any changes.
        </p>
      </div>
    </div>
  );
}

export default CookiePolicy;