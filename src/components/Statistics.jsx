const StatCard = ({ label, value, variant = "default" }) => {
  return (
    <article className={`stat-card stat-card--${variant}`}>
      <p className="stat-label">{label}</p>

      <p className="stat-value">{value.toLocaleString()}</p>
    </article>
  );
};

const Statistics = ({ statistics }) => {
  const cards = [
    {
      label: "Total Contacts",
      value: statistics.totalContacts,
      variant: "default",
    },
    {
      label: "Valid Emails",
      value: statistics.contactsWithValidEmail,
      variant: "success",
    },
    {
      label: "Missing Emails",
      value: statistics.contactsWithoutEmail,
      variant: "warning",
    },
    {
      label: "Invalid Emails",
      value: statistics.contactsWithInvalidEmail,
      variant: "danger",
    },
    {
      label: "Duplicate Emails",
      value: statistics.duplicateEmails,
      variant: "neutral",
    },
    {
      label: "Unique Valid Emails",
      value: statistics.uniqueValidEmails,
      variant: "default",
    },
  ];

  return (
    <section
      className="statistics-section"
      aria-labelledby="statistics-heading"
    >
      <div className="statistics-heading">
        <h3 id="statistics-heading">Contact Statistics</h3>

        <p>Overview of your imported LinkedIn connections.</p>
      </div>

      <div className="statistics-grid">
        {cards.map((card) => (
          <StatCard
            key={card.label}
            label={card.label}
            value={card.value}
            variant={card.variant}
          />
        ))}
      </div>

      <p className="statistics-note">
        Email validity is based on format validation, not deliverability
        verification.
      </p>
    </section>
  );
};

export default Statistics;
