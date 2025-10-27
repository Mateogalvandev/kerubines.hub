interface SidebarProps {
  isActive: boolean;
  onClose: () => void;
  onSelect: (section: string) => void;
}

export const Sidebar = ({ isActive, onClose, onSelect }: SidebarProps) => {
  const items = [
    { id: "ventas", icon: "bi-graph-up-arrow", label: "Ventas" },
    { id: "productos", icon: "bi-box-seam", label: "Productos" },
    { id: "empleados", icon: "bi-people", label: "Empleados" },
  ];

  return (
    <>
      <aside className={`sidebar ${isActive ? "active" : ""}`}>
        <nav className="sidebar-nav">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-item"
              onClick={(e) => {
                e.preventDefault();
                onSelect(item.id);
                onClose();
              }}
            >
              <div className="nav-icon">
                <i className={`bi ${item.icon}`}></i>
              </div>
              <span className="nav-text">{item.label}</span>
              <div className="nav-indicator"></div>
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">
              <i className="bi bi-person"></i>
            </div>
            <div className="user-info">
              <div className="user-name">Usuario</div>
              <div className="user-role">Administrador</div>
            </div>
          </div>
        </div>
      </aside>

      {isActive && <div className="overlay active" onClick={onClose}></div>}
    </>
  );
};
