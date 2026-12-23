import { useState } from "react";

const PAGE_SIZE = 25;

const isLinkedInProfile = (value) => {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      (url.hostname === "linkedin.com" ||
        url.hostname.endsWith(".linkedin.com"))
    );
  } catch {
    return false;
  }
};

const ContactsTable = ({ contacts }) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(contacts.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const visibleContacts = contacts.slice(startIndex, startIndex + PAGE_SIZE);

  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <h4>No contacts found</h4>

        <p>Try changing your search or email filter.</p>
      </div>
    );
  }

  return (
    <div className="contacts-table-container">
      <div
        className="table-scroll"
        tabIndex={0}
        aria-label="Imported contacts table"
        role="region"
      >
        <table className="contacts-table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email Address</th>
              <th scope="col">Email Status</th>
              <th scope="col">Company</th>
              <th scope="col">Position</th>
              <th scope="col">Connected On</th>
              <th scope="col">Profile</th>
            </tr>
          </thead>

          <tbody>
            {visibleContacts.map((contact, index) => (
              <tr key={startIndex + index}>
                <td className="contact-name">{contact.fullName || "—"}</td>

                <td>{contact.email || "—"}</td>

                <td>
                  <span
                    className={`email-status email-status--${contact.emailStatus}`}
                  >
                    {contact.emailStatus}
                  </span>
                </td>

                <td>{contact.company || "—"}</td>

                <td>{contact.position || "—"}</td>

                <td>{contact.connectedOn || "—"}</td>

                <td>
                  {isLinkedInProfile(contact.profileUrl) ? (
                    <a
                      href={contact.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View profile
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <p>
          Showing {startIndex + 1}–
          {Math.min(startIndex + PAGE_SIZE, contacts.length)} of{" "}
          {contacts.length.toLocaleString()} contacts
        </p>

        <div className="pagination-controls">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            Previous
          </button>

          <span>
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactsTable;
