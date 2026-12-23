const FileUpload = ({
  onFileSelect,
  fileName,
  error,
  isLoading,
  hasImported,
  totalContacts,
}) => {
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    onFileSelect(file);

    event.target.value = "";
  };

  return (
    <section className="upload-card">
      <div className="upload-heading">
        <h3>Import LinkedIn Connections</h3>

        <p>
          Select the Connections.csv file from your downloaded LinkedIn data
          archive.
        </p>
      </div>

      <div className="upload-area">
        <div className="upload-icon" aria-hidden="true">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 16V3" />
            <path d="m7 8 5-5 5 5" />
            <path d="M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
          </svg>
        </div>

        <h4>Select your connections file</h4>

        <p>Supported format: CSV</p>

        <label className="upload-input-label">
          <span>{isLoading ? "Processing..." : "Choose CSV File"}</span>

          <input
            className="file-input"
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            disabled={isLoading}
            aria-label="Choose CSV file"
          />
        </label>
      </div>

      {error && (
        <div className="upload-error" role="alert">
          {error}
        </div>
      )}

      {hasImported && !error && (
        <div className="upload-success" role="status">
          <strong>{fileName}</strong>

          <span>
            {totalContacts} {totalContacts === 1 ? "contact" : "contacts"}{" "}
            imported successfully.
          </span>
        </div>
      )}
    </section>
  );
};

export default FileUpload;
