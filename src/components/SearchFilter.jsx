const SearchFilter = ({
  searchQuery,
  emailStatus,
  onSearchChange,
  onStatusChange,
}) => {
  return (
    <div className="search-filter">
      <div className="filter-field search-field">
        <label htmlFor="contact-search">Search contacts</label>

        <input
          id="contact-search"
          type="search"
          placeholder="Search name, email, company..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="filter-field">
        <label htmlFor="email-status">Email status</label>

        <select
          id="email-status"
          value={emailStatus}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value="all">All contacts</option>
          <option value="valid">Valid emails</option>
          <option value="missing">Missing emails</option>
          <option value="invalid">Invalid emails</option>
        </select>
      </div>
    </div>
  );
};

export default SearchFilter;
