import { useState, useRef } from "react";

import { parseLinkedInCSV } from "../services/csv.service.js";
import { normalizeContacts } from "../services/contact.service.js";

const useContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasImported, setHasImported] = useState(false);

  const importLock = useRef(false);

  const importContacts = async (file) => {
    if (!file || importLock.current) return;

    importLock.current = true;

    setError("");
    setContacts([]);
    setFileName("");
    setHasImported(false);
    setIsLoading(true);

    try {
      if (!file.name.toLowerCase().endsWith(".csv")) {
        throw new Error("Please select a valid CSV file.");
      }

      if (file.size === 0) {
        throw new Error("The selected CSV file is empty.");
      }

      const csvText = await file.text();

      const parsed = parseLinkedInCSV(csvText);

      const normalizedContacts = normalizeContacts(parsed.contacts);

      setContacts(normalizedContacts);
      setFileName(file.name);
      setHasImported(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while importing the file.",
      );
    } finally {
      importLock.current = false;
      setIsLoading(false);
    }
  };

  return {
    contacts,
    fileName,
    error,
    isLoading,
    hasImported,
    importContacts,
  };
};

export default useContacts;
