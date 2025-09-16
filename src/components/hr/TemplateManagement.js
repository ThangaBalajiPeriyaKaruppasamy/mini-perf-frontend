import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from '../../auth/AuthProvider';
import api from "../../api/api";

const TemplateManagement = () => {
  const { auth } = useContext(AuthContext);
  const [templates, setTemplates] = useState([]);
  const [message, setMessage] = useState("");

  const fetchTemplates = async () => {
    try {
      const res = await api.get("/templates", {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setTemplates(res.data);
    } catch (err) {
      setMessage("❌ Error loading templates.");
    }
  };

  const toggleActive = async (id, currentStatus) => {
    try {
      await api.put(
        `/templates/${id}`,
        { isActive: !currentStatus },
        { headers: { Authorization: `Bearer ${auth.token}` } }
      );
      setMessage("✅ Template status updated.");
      fetchTemplates();
    } catch (err) {
      setMessage("❌ Error updating template.");
    }
  };

  const deleteTemplate = async (id) => {
    if (!window.confirm("Are you sure you want to delete this template?")) return;
    try {
      await api.delete(`/templates/${id}`, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setMessage("✅ Template deleted.");
      fetchTemplates();
    } catch (err) {
      setMessage("❌ Error deleting template.");
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  return (
    <div className="container mt-4">
      <h3>Manage Templates</h3>
      {message && <div className="alert alert-info">{message}</div>}

      {templates.length === 0 ? (
        <p>No templates found.</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Created By</th>
              <th>Created At</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {templates.map((tpl) => (
              <tr key={tpl.id}>
                <td>{tpl.name}</td>
                <td>{tpl.createdById}</td>
                <td>{new Date(tpl.createdAt).toLocaleDateString()}</td>
                <td>
                  <span
                    className={`badge ${
                      tpl.isActive ? "bg-success" : "bg-secondary"
                    }`}
                  >
                    {tpl.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => toggleActive(tpl.id, tpl.isActive)}
                  >
                    {tpl.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteTemplate(tpl.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TemplateManagement;
