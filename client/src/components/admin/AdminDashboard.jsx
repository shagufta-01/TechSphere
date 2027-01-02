import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EnquiryList from "./EnquiryList";
import "./Admin.css";

const API_URL = "https://backendtechsphere-4zkq.onrender.com/api/admin";

function AdminDashboard() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnquiries = async () => {
    try {
      const response = await fetch(`${API_URL}/enquiries`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          navigate("/admin/login", { replace: true });
          return;
        }

        throw new Error(data.message || "Unable to fetch enquiries");
      }

      setEnquiries(data.enquiries || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleLogout = async () => {
    try {
      const response = await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      navigate("/admin/login", { replace: true });
    } catch (error) {
      setError(error.message);
    }
  };

  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((item) => item.status === "New").length;
  const contacted = enquiries.filter(
    (item) => item.status === "Contacted",
  ).length;
  const enrolled = enquiries.filter(
    (item) => item.status === "Enrolled",
  ).length;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2 className="admin-brand">
          Tech<span>Sphere</span>.
        </h2>

        <p className="admin-sidebar-label">MAIN MENU</p>

        <div className="admin-menu active">
          <span>▦</span> Dashboard
        </div>

        <div className="admin-menu">
          <span>✉</span> Enquiries
        </div>

        <button className="admin-logout-btn" onClick={handleLogout}>
          ↪ Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to TechSphere Admin Panel</p>
          </div>

          <span className="admin-profile">Admin</span>
        </header>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <span>Total Enquiries</span>
            <h2>{totalEnquiries}</h2>
          </div>

          <div className="admin-stat-card">
            <span>New Enquiries</span>
            <h2>{newEnquiries}</h2>
          </div>

          <div className="admin-stat-card">
            <span>Contacted</span>
            <h2>{contacted}</h2>
          </div>

          <div className="admin-stat-card">
            <span>Enrolled</span>
            <h2>{enrolled}</h2>
          </div>
        </section>

        <section className="admin-content">
          <div className="admin-content-heading">
            <div>
              <h2>Course Enquiries</h2>
              <p>Manage student enquiries from your website.</p>
            </div>

            <button className="admin-refresh-btn" onClick={fetchEnquiries}>
              ↻ Refresh
            </button>
          </div>

          {loading ? (
            <p className="admin-message">Loading enquiries...</p>
          ) : error ? (
            <p className="admin-error">{error}</p>
          ) : (
            <EnquiryList enquiries={enquiries} onRefresh={fetchEnquiries} />
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
