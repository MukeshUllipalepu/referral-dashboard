import "./ServiceSummary.css";

function ServiceSummary({ serviceSummary }) {
  const {
    service,
    yourReferrals,
    activeReferrals,
    totalRefEarnings,
  } = serviceSummary;

  return (
    <section className="service-summary">
      <h2>Service Summary</h2>

      <div className="summary-card">
        <div className="summary-item">
          <p>Service</p>
          <h3>{service}</h3>
        </div>

        <div className="summary-item">
          <p>Your Referrals</p>
          <h3>{yourReferrals}</h3>
        </div>

        <div className="summary-item">
          <p>Active Referrals</p>
          <h3>{activeReferrals}</h3>
        </div>

        <div className="summary-item">
          <p>Total Ref. Earnings</p>
          <h3>{totalRefEarnings}</h3>
        </div>
      </div>
    </section>
  );
}

export default ServiceSummary;