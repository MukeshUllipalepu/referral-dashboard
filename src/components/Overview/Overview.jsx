import "./Overview.css";

function Overview({ metrics }) {
  return (
    <section className="overview-section">
      <h2>Overview</h2>

      <div className="overview-grid">
        {metrics.map((metric) => (
          <div key={metric.id} className="overview-card">
            <h3>{metric.value}</h3>
            <p>{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Overview;