import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const SAFE_LIMIT = 90;

export default function Dashboard() {
  const [pm25, setPm25] = useState(40);
  const [history, setHistory] = useState([]);
  const [alert, setAlert] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const value = Math.floor(Math.random() * 120);
      setPm25(value);
      setHistory((h) => [...h.slice(-9), value]);
      setAlert(value > SAFE_LIMIT);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const data = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: "PM2.5",
        data: history,
        borderColor: "#0f766e",
        tension: 0.4,
      },
      {
        label: "Safe Limit",
        data: new Array(history.length).fill(SAFE_LIMIT),
        borderColor: "#b91c1c",
        borderDash: [5, 5],
        pointRadius: 0,
      },
    ],
  };

  return (
    <div className="container">
      <h2>Live Emission Status</h2>
      <p>ABC Cement Plant, TN</p>

      {alert && (
        <div className="card" style={{ background: "#fee2e2" }}>
          <strong style={{ color: "#b91c1c" }}>
            ⚠️ PM2.5 Limit Exceeded
          </strong>
          <p>Current: {pm25} µg/m³</p>
          <p>TNPCB Alert Sent</p>
        </div>
      )}

      <div className="card">
        <p style={{ fontSize: 13 }}>Current PM2.5</p>
        <h1>{pm25} µg/m³</h1>
        <p style={{ color: pm25 > SAFE_LIMIT ? "#b91c1c" : "#15803d" }}>
          Status: {pm25 > SAFE_LIMIT ? "Exceeded" : "Normal"}
        </p>
      </div>

      <div className="card">
        <h3>PM2.5 Trend</h3>
        <Line data={data} />
      </div>
    </div>
  );
}
