import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./localtips.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function LocalTips() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [month, setMonth] = useState("");
  const [loading, setLoading] = useState(false);
  const [tipsData, setTipsData] = useState(null);

  const handleFetchTips = async () => {
    if (!destination.trim()) {
      toast.error("Please enter a destination.");
      return;
    }
    setLoading(true);
    try {
      const resp = await fetch("http://localhost:8000/local-tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: destination.trim(),
          month: month || null
        }),
      });

      const data = await resp.json();
      if (!resp.ok) throw new Error("Failed");

      setTipsData(data);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setLoading(false);
      toast.error("Failed to fetch local tips. Try again.");
      console.error(err);
    }
  };

  return (
    <div className="localtips-page">
      <div className="localtips-hero">
        <button className="lt-back" onClick={() => navigate(-1)}>Back</button>
       <h1>Get Local Tips</h1>
<p>Hidden gems & honest advice — instantly</p>

        <div className="lt-form">
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter any destination"
            className="lt-input"
          />
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="lt-input">
            <option value="">Month (optional)</option>
            {["January","February","March","April","May","June","July","August","September","October","November","December"].map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <button className="lt-action" onClick={handleFetchTips} disabled={loading}>
            {loading ? "Generating..." : "Generate Local Tips"}
          </button>
        </div>
      </div>

      <main className="localtips-main">
        {!tipsData && (
          <div className="localtips-empty">
            <p>Enter a destination and click “Generate Local Tips” to get a dynamic report.</p>
          </div>
        )}

        {tipsData && (
          <>
            <section className="lt-grid">
              {tipsData.culturalTips && (
                <div className="lt-card">
                  <h3>Cultural & Etiquette Tips</h3>
                  <div dangerouslySetInnerHTML={{ __html: tipsData.culturalTips.replace(/\n/g, "<br/>") }} />
                </div>
              )}
              {tipsData.foodTips && (
                <div className="lt-card">
                  <h3>Food & Eating Tips (vegetarian-first)</h3>
                  <div dangerouslySetInnerHTML={{ __html: tipsData.foodTips.replace(/\n/g, "<br/>") }} />
                </div>
              )}
              {tipsData.scams && (
                <div className="lt-card">
                  <h3>Common Scams & Tourist Traps</h3>
                  <div dangerouslySetInnerHTML={{ __html: tipsData.scams.replace(/\n/g, "<br/>") }} />
                </div>
              )}
              {tipsData.safety && (
                <div className="lt-card">
                  <h3>Safety Precautions</h3>
                  <div dangerouslySetInnerHTML={{ __html: tipsData.safety.replace(/\n/g, "<br/>") }} />
                </div>
              )}
              {tipsData.emergencyNumbers && (
                <div className="lt-card lt-emergency">
                  <h3>Emergency Numbers</h3>
                  <div dangerouslySetInnerHTML={{ __html: tipsData.emergencyNumbers.replace(/\n/g, "<br/>") }} />
                </div>
              )}
              {tipsData.transport && (
                <div className="lt-card">
                  <h3>Transportation Tips</h3>
                  <div dangerouslySetInnerHTML={{ __html: tipsData.transport.replace(/\n/g, "<br/>") }} />
                </div>
              )}
              {tipsData.weatherTips && (
                <div className="lt-card">
                  <h3>Weather & Packing Tips</h3>
                  <div dangerouslySetInnerHTML={{ __html: tipsData.weatherTips.replace(/\n/g, "<br/>") }} />
                </div>
              )}
              {tipsData.moneyTips && (
                <div className="lt-card">
                  <h3>Money & Payment Tips</h3>
                  <div dangerouslySetInnerHTML={{ __html: tipsData.moneyTips.replace(/\n/g, "<br/>") }} />
                </div>
              )}
            </section>

            {tipsData.finalAdvice && (
              <section className="lt-final">
                <p>{tipsData.finalAdvice}</p>
              </section>
            )}
          </>
        )}
      </main>

      <ToastContainer />
    </div>
  );
}