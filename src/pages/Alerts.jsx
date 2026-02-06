export default function Alerts() {
  return (
    <div className="container">
      <h2>Alerts & Compliance</h2>

      <div className="card" style={{ background: "#fff1f2" }}>
        <strong style={{ color: "#b91c1c" }}>⚠️ Violation</strong>
        <p>PM2.5: 95 µg/m³</p>
        <p>Time: 11:42 AM</p>
        <p>SMS & Email sent to TNPCB</p>
      </div>

      <div className="card">
        <h3>Recent Logs</h3>
        <table border="1">
          <thead>
            <tr>
              <th>Time</th>
              <th>PM2.5</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>11:40</td>
              <td>55</td>
              <td style={{ color: "#15803d" }}>Normal</td>
            </tr>
            <tr>
              <td>11:42</td>
              <td>95</td>
              <td style={{ color: "#b91c1c" }}>Violation</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
