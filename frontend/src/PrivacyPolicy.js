import React from "react";

function PrivacyPolicy() {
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

  // Custom subheading with accent bar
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
        <span style={{ position: "relative", left: "14px" }}>{children}</span>
      </h2>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Privacy Policy</h1>

        <p style={styles.text}>
          At TripSero, your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
        </p>

        <Subheading>1. Information We Collect</Subheading>
        <p style={styles.text}>
          We collect data you provide directly to us, including your name, email, and preferences.
        </p>

        <Subheading>2. How We Use Your Information</Subheading>
        <ul style={styles.list}>
          <li style={styles.listItem}>To personalize your travel experience</li>
          <li style={styles.listItem}>Respond to support or feedback queries</li>
          <li style={styles.listItem}>Improve website functionality and services</li>
          <li style={styles.listItem}>Send promotional offers (only with consent)</li>
        </ul>

        <Subheading>3. Data Security</Subheading>
        <p style={styles.text}>
          We implement modern security standards, but no method is 100% secure.
        </p>

        <Subheading>4. Your Rights</Subheading>
        <p style={styles.text}>
          You may request access, updates, or deletion of your data at any time.
        </p>

        <Subheading>5. Policy Updates</Subheading>
        <p style={styles.text}>
          This policy may be updated. Check this page regularly for changes.
        </p>
      </div>
    </div>
  );
}

export default PrivacyPolicy;