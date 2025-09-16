import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../api/api";

const TemplateBuilder = () => {
  const { auth } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [fields, setFields] = useState([]);
  const [isActive, setIsActive] = useState(true);
  const [message, setMessage] = useState("");

  const addField = () => {
    setFields([...fields, { name: "", type: "number" }]);
  };

  const updateField = (index, key, value) => {
    const newFields = [...fields];
    newFields[index][key] = value;
    setFields(newFields);
  };

  const removeField = (index) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || fields.length === 0) {
      setMessage("⚠️ Please enter a template name and at least one field.");
      return;
    }

    const jsonSchema = JSON.stringify({ fields });

    try {
      await api.post(
        "/templates",
        { name, jsonSchema, isActive },
        { headers: { Authorization: `Bearer ${auth.token}` } }
      );
      setMessage("✅ Template saved successfully!");
      setName("");
      setFields([]);
      setIsActive(true);
    } catch (err) {
      setMessage("❌ Error saving template.");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Create Performance Review Template</h3>
      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Template Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Fields</label>
          {fields.map((field, index) => (
            <div key={index} className="d-flex mb-2 align-items-center">
              <input
                type="text"
                className="form-control me-2"
                placeholder="Field Name"
                value={field.name}
                onChange={(e) => updateField(index, "name", e.target.value)}
                required
              />
              <select
                className="form-select me-2"
                value={field.type}
                onChange={(e) => updateField(index, "type", e.target.value)}
              >
                <option value="number">Number (Rating)</option>
                <option value="text">Text</option>
                <option value="textarea">Textarea</option>
                <option value="select">Dropdown</option>
              </select>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => removeField(index)}
              >
                ✕
              </button>
            </div>
          ))}
          <button type="button" className="btn btn-secondary" onClick={addField}>
            + Add Field
          </button>
        </div>

        <div className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            id="isActive"
          />
          <label htmlFor="isActive" className="form-check-label">
            Active Template
          </label>
        </div>

        <button type="submit" className="btn btn-primary">
          Save Template
        </button>
      </form>

      {fields.length > 0 && (
        <div className="mt-4">
          <h5>Preview JSON Schema</h5>
          <pre className="bg-light p-2">
            {JSON.stringify({ fields }, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default TemplateBuilder;
