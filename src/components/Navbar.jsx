import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={navStyle}>
      {/* LEFT SIDE BUTTONS */}
      <div style={{ display: "flex", gap: 10 }}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-btn active" : "nav-btn"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/alerts"
          className={({ isActive }) =>
            isActive ? "nav-btn active" : "nav-btn"
          }
        >
          Alerts
        </NavLink>
      </div>

      {/* RIGHT SIDE TITLE */}
      <div style={{ fontWeight: 600, fontSize: 14 }}>
        EcoStream – TNPCB
      </div>
    </div>
  );
}

const navStyle = {
  position: "sticky",
  top: 0,
  zIndex: 100,
  background: "#0f766e",
  padding: "10px 16px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};
