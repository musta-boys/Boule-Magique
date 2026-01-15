import { useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [conseil, setConseil] = useState(
    "Touchez la boule pour voir votre destin..."
  );
  const [loading, setLoading] = useState(false);

  const getConseil = async () => {
    // Vibration sur mobile (si supporté)
    if (window.navigator.vibrate) window.navigator.vibrate(50);

    setLoading(true);
    try {
      const res = await axios.get("https://api.adviceslip.com/advice", {
        params: { t: Date.now() },
      });
      const en = res.data.slip.advice;

      const trad = await axios.get("https://api.mymemory.translated.net/get", {
        params: { q: en, langpair: "en|fr" },
      });

      setConseil(trad.data.responseData.translatedText);
    } catch {
      setConseil("Les astres sont brouillés...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>L'ORACLE</h1>
      </header>

      <main>
        <div
          className={`crystal-ball ${loading ? "anim-pulse" : ""}`}
          onClick={!loading ? getConseil : null}
        >
          <div className="inner-glow"></div>
          <p className="advice-text">{loading ? "..." : conseil}</p>
        </div>
      </main>

      <footer>
        <button className="action-btn" onClick={getConseil} disabled={loading}>
          {loading ? "Invocation..." : "NOUVEAU CONSEIL"}
        </button>
      </footer>
    </div>
  );
}
