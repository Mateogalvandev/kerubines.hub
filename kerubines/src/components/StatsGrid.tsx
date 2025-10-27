import React from "react";

export const StatsGrid: React.FC = () => {
  const stats = [
    {
      icon: "bi-currency-dollar",
      label: "Ventas del mes",
      value: "$45,231",
      change: "+12.5%",
      type: "positive",
      color: "ventas",
    },
    {
      icon: "bi-box",
      label: "Productos activos",
      value: "1,234",
      change: "+8.2%",
      type: "positive",
      color: "productos",
    },
    {
      icon: "bi-people",
      label: "Empleados",
      value: "48",
      change: "0%",
      type: "neutral",
      color: "empleados",
    },
    {
      icon: "bi-cart-check",
      label: "Pedidos hoy",
      value: "89",
      change: "+23.1%",
      type: "positive",
      color: "pedidos",
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((s, i) => (
        <div key={i} className="stat-card">
          <div className={`stat-icon ${s.color}`}>
            <i className={`bi ${s.icon}`}></i>
          </div>
          <div className="stat-content">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-change ${s.type}`}>
              {s.type === "positive" && <i className="bi bi-arrow-up"></i>}
              {s.type === "neutral" && <i className="bi bi-dash"></i>}
              {s.change}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
