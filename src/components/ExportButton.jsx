import { useState } from "react";

import { generateContactsCSV } from "../services/export.service.js";

import { downloadCSV } from "../utils/downloadFile.js";

const ExportButton = ({ contacts }) => {
  const [mode, setMode] = useState("unique");
  const [error, setError] = useState("");

  const handleExport = () => {
    setError("");

    try {
      const csvContent = generateContactsCSV(contacts, mode);

      const date = new Date().toISOString().slice(0, 10);

      downloadCSV(csvContent, `linkedin-contacts-${mode}-${date}.csv`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to export contacts.",
      );
    }
  };

  return (
    <div className="export-container">
      <div className="export-controls">
        <div className="filter-field">
          <label htmlFor="export-mode">Export format</label>

          <select
            id="export-mode"
            value={mode}
            onChange={(event) => setMode(event.target.value)}
          >
            <option value="all">All contacts</option>

            <option value="valid">Valid emails</option>

            <option value="unique">Unique valid emails</option>
          </select>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={handleExport}
          disabled={contacts.length === 0}
        >
          Download CSV
        </button>
      </div>

      <p className="export-note">
        Export applies to the currently filtered contacts.
      </p>

      {error && (
        <p className="upload-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default ExportButton;
