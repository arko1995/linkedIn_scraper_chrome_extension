import { useState } from "react";

import Header from "./components/Header.jsx";
import FileUpload from "./components/FileUpload.jsx";
import Statistics from "./components/Statistics.jsx";
import SearchFilter from "./components/SearchFilter.jsx";
import ContactsTable from "./components/ContactsTable.jsx";
import ExportButton from "./components/ExportButton.jsx";

import useContacts from "./hooks/useContacts.js";

import {
  getContactStatistics,
  filterContactsByEmailStatus,
} from "./services/contact.service.js";

import "./App.css";

const App = () => {
  const { contacts, fileName, error, isLoading, hasImported, importContacts } =
    useContacts();

  const [searchQuery, setSearchQuery] = useState("");
  const [emailStatus, setEmailStatus] = useState("all");

  const statistics = hasImported ? getContactStatistics(contacts) : null;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredContacts = filterContactsByEmailStatus(
    contacts,
    emailStatus,
  ).filter((contact) => {
    if (!normalizedQuery) return true;

    const searchableFields = [
      contact.fullName,
      contact.email,
      contact.company,
      contact.position,
      contact.profileUrl,
    ];

    return searchableFields.some((value) =>
      value.toLowerCase().includes(normalizedQuery),
    );
  });

  const handleImport = (file) => {
    setSearchQuery("");
    setEmailStatus("all");

    return importContacts(file);
  };

  return (
    <div className="app">
      <Header />

      <main className="app-content">
        <section className="page-introduction">
          <h2>Connections Overview</h2>

          <p>Import, organize and export your LinkedIn connections.</p>
        </section>

        <FileUpload
          onFileSelect={handleImport}
          fileName={fileName}
          error={error}
          isLoading={isLoading}
          hasImported={hasImported}
          totalContacts={contacts.length}
        />

        {hasImported && statistics && (
          <>
            <Statistics statistics={statistics} />

            <section className="contacts-section">
              <div className="contacts-heading">
                <h3>Contacts</h3>

                <p>Search, filter and export your imported connections.</p>
              </div>

              <div className="contacts-toolbar">
                <SearchFilter
                  searchQuery={searchQuery}
                  emailStatus={emailStatus}
                  onSearchChange={setSearchQuery}
                  onStatusChange={setEmailStatus}
                />

                <ExportButton contacts={filteredContacts} />
              </div>

              <ContactsTable
                key={JSON.stringify([searchQuery, emailStatus])}
                contacts={filteredContacts}
              />
            </section>
          </>
        )}
      </main>

      <footer className="app-footer">
        Your contact data stays on your device.
      </footer>
    </div>
  );
};

export default App;
