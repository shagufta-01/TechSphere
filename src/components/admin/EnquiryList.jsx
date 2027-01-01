const API_URL = "https://backendtechsphere-4zkq.onrender.com/api/admin";

function EnquiryList({ enquiries, onRefresh }) {
  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/enquiries/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      onRefresh();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteEnquiry = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?",
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/enquiries/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      onRefresh();
    } catch (error) {
      alert(error.message);
    }
  };

  if (!enquiries.length) {
    return (
      <div className="admin-empty">
        <h3>No enquiries found</h3>
        <p>New course enquiries will appear here.</p>
      </div>
    );
  }

  return (
    <div className="admin-table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Contact</th>
            <th>Course</th>
            <th>Education</th>
            <th>Message</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {enquiries.map((item) => (
            <tr key={item._id}>
              <td>{item.fullName || item.name}</td>
              <td>
                <div>{item.email}</div>
                <small>{item.mobileNumber || item.phone}</small>
              </td>
              <td>{item.interestedCourse || item.course}</td>
              <td>{item.currentEducation || item.education || "-"}</td>
              <td className="admin-message-cell">{item.message || "-"}</td>
              <td>
                <select
                  className="admin-status-select"
                  value={item.status || "New"}
                  onChange={(e) => updateStatus(item._id, e.target.value)}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Enrolled">Enrolled</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </td>
              <td>
                <button
                  className="admin-delete-btn"
                  onClick={() => deleteEnquiry(item._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EnquiryList;
