import React from "react";

function Blog() {
  const blogs = [
    {
      title: "Exploring the Hidden Trails of Bali",
      description:
        "Discover the lush green paths of Bali beyond the tourist spots. A perfect blend of serenity and adventure for nature lovers. These trails offer peace, waterfalls, and wildlife that you won't see in typical guides. Truly a hidden gem.",
      tags: ["Asia", "Bali", "Hiking"],
    },
    {
      title: "Trekking the Chilean Andes: An Adventure of a Lifetime",
      description:
        "Experience the majestic Andes in Chile. From glaciers to colorful valleys, here’s a guide to the ultimate trekking route. The weather, the camps, and the mountain views — all feel straight out of a dream.",
      tags: ["Chile", "Bucket List", "Trekking"],
    },
    {
      title: "Why Manali is the Perfect Escape in Himachal",
      description:
        "Escape the city rush and enjoy peaceful snowfall, pine forests, and scenic mountain views in Manali. Whether you're into skiing or hot coffee by the fire, Manali delivers the perfect blend.",
      tags: ["India", "Manali", "Mountains"],
    },
    {
      title: "A Guide to Relaxing in the Greek Islands",
      description:
        "Plan a dreamy vacation in Greece with hidden beaches, cozy villages, and delicious Mediterranean food. From Santorini sunsets to Mykonos charm, this guide will show you how to relax like a local.",
      tags: ["Europe", "Greece", "Relaxation"],
    },
  ];

  const truncateText = (text, limit = 240) =>
    text.length > limit ? text.substring(0, limit) + "..." : text;

  const styles = {
    page: {
      padding: "80px 20px",
      background: "linear-gradient(135deg, #e6f0fa 0%, #f0f9ff 100%)",
      fontFamily: "'Inter', sans-serif",
      minHeight: "100vh",
      width: "100vw",
      margin: 0,
      boxSizing: "border-box",
      backgroundImage: "linear-gradient(135deg, #e6f0fa 0%, #f0f9ff 100%), url('data:image/svg+xml,%3Csvg width=\"100%25\" height=\"100%25\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cdefs%3E%3Cpattern id=\"waves\" x=\"0\" y=\"0\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"%3E%3Cpath d=\"M0 50 Q25 30 50 50 T100 50\" stroke=\"%23b3e0ff\" stroke-width=\"1\" fill=\"none\" opacity=\"0.2\"/%3E%3Cpath d=\"M0 60 Q25 40 50 60 T100 60\" stroke=\"%23b3e0ff\" stroke-width=\"1\" fill=\"none\" opacity=\"0.2\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect x=\"0\" y=\"0\" width=\"100%25\" height=\"100%25\" fill=\"url(%23waves)\"/%3E%3C/svg%3E')",
      backgroundSize: "cover",
    },
    title: {
      textAlign: "center",
      fontSize: "44px",
      fontWeight: 800,
      marginBottom: "70px",
      color: "#1e40af",
      letterSpacing: "-0.02em",
      textShadow: "0 2px 4px rgba(0, 123, 255, 0.2)",
      animation: "fadeIn 1s cubic-bezier(.36,.07,.19,.97) both",
    },
    blogContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
      gap: "36px",
      maxWidth: "100%",
      width: "100%",
      padding: "0 20px",
      boxSizing: "border-box",
      margin: "0 auto",
    },
    card: {
      background: "rgba(255, 255, 255, 0.95)",
      borderRadius: "14px",
      padding: "30px",
      boxShadow: "0 10px 30px rgba(0, 123, 255, 0.1), 0 2px 6px rgba(0, 0, 0, 0.05)",
      display: "flex",
      flexDirection: "column",
      transition: "all 0.3s ease",
      cursor: "pointer",
      transform: "translateY(0)",
      border: "1px solid #e0e7ff",
    },
    cardHover: {
      transform: "translateY(-5px)",
      boxShadow: "0 14px 40px rgba(0, 123, 255, 0.2), 0 4px 8px rgba(0, 0, 0, 0.1)",
      border: "1px solid #60a5fa",
    },
    tags: {
      fontSize: "13px",
      color: "#2563eb",
      fontWeight: 700,
      marginBottom: "10px",
      textTransform: "uppercase",
      letterSpacing: "1.2px",
      background: "rgba(59, 130, 246, 0.1)",
      padding: "4px 8px",
      borderRadius: "6px",
      display: "inline-block",
    },
    heading: {
      fontSize: "24px",
      fontWeight: 700,
      color: "#1e3a8a",
      marginBottom: "12px",
      lineHeight: "1.4",
      letterSpacing: "-0.01em",
    },
    desc: {
      fontSize: "16px",
      color: "#475569",
      lineHeight: "1.75",
      display: "-webkit-box",
      WebkitLineClamp: 5,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
      fontWeight: 400,
    },
    '@keyframes fadeIn': {
      from: { opacity: 0, transform: "translateY(15px)" },
      to: { opacity: 1, transform: "translateY(0)" },
    },
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>TripSero Travel Blog</h1>
      <div style={styles.blogContainer}>
        {blogs.map((blog, idx) => (
          <div
            key={idx}
            style={styles.card}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.cardHover)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, styles.card)}
          >
            <div style={styles.tags}>{blog.tags.join(" • ")}</div>
            <div style={styles.heading}>{blog.title}</div>
            <div style={styles.desc}>{truncateText(blog.description)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;