import { Building2, LayoutDashboard, Search } from "lucide-react";
import "./DashboardLayout.css";

export default function DashboardLayout({
  children, search, onSearchChange
}) {
  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="BM2KGLOBAL Enterprise Pvt Ltd dashboard">
          <b aria-hidden="true">B<span>2</span></b>
          <span>BM2KGLOBAL<small>Enterprise Pvt Ltd</small></span>
        </a>
        <nav aria-label="Store operations">
          <a href="#overview" className="nav-link" aria-current="page">
            <LayoutDashboard aria-hidden="true" />Dashboard
          </a>
        </nav>
      </aside>
      <div className="dashboard-content">
        <header className="topbar">
          <label className="quick-search">
            <Search size={17} aria-hidden="true" />
            <input type="search" aria-label="Search issues" placeholder="Search issues or managers…"
              value={search} onChange={event => onSearchChange(event.target.value)} />
          </label>
          <span className="workspace-name"><Building2 size={16} />Store operations</span>
        </header>
        {children}
      </div>
    </div>
  );
}
