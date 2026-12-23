import Header from "./components/Header.jsx";
import FileUpload from "./components/FileUpload.jsx";

import useContacts from "./hooks/useContacts.js";

import "./App.css";

const App = () => {
  const { contacts, fileName, error, isLoading, hasImported, importContacts } =
    useContacts();

  return (
    <div className="app">
      <Header />

      <main className="app-content">
        <section className="page-introduction">
          <h2>Connections Overview</h2>

          <p>Import, organize and export your LinkedIn connections.</p>
        </section>

        <FileUpload
          onFileSelect={importContacts}
          fileName={fileName}
          error={error}
          isLoading={isLoading}
          hasImported={hasImported}
          totalContacts={contacts.length}
        />
      </main>

      <footer className="app-footer">
        Your contact data stays on your device.
      </footer>
    </div>
  );
};

export default App;
