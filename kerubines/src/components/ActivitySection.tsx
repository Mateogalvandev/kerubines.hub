import React from "react";

export const ActivitySection: React.FC = () => {
  const activities = [
    {
      icon: "bi-cart-plus",
      color: "ventas",
      title: "Nueva venta registrada",
      time: "Hace 5 minutos",
      value: "$234.00",
    },
    {
      icon: "bi-box-seam",
      color: "productos",
      title: "Producto actualizado",
      time: "Hace 15 minutos",
    },
    {
      icon: "bi-person-plus",
      color: "empleados",
      title: "Nuevo empleado registrado",
      time: "Hace 1 hora",
    },
    {
      icon: "bi-graph-up",
      color: "ventas",
      title: "Reporte de ventas generado",
      time: "Hace 2 horas",
    },
  ];

  return (
    <div className="activity-section">
      <div className="section-header">
        <h2 className="section-title">Actividad reciente</h2>
        <button className="btn-link">
          Ver todo <i className="bi bi-arrow-right"></i>
        </button>
      </div>

      <div className="activity-list">
        {activities.map((a, i) => (
          <div key={i} className="activity-item">
            <div className={`activity-icon ${a.color}`}>
              <i className={`bi ${a.icon}`}></i>
            </div>
            <div className="activity-content">
              <div className="activity-title">{a.title}</div>
              <div className="activity-time">{a.time}</div>
            </div>
            {a.value && <div className="activity-value">{a.value}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};
