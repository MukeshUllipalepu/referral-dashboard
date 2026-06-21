import { useNavigate } from "react-router-dom";
import "./ReferralTable.css";

function ReferralTable({
  referrals,
  totalEntries,
  currentPage,
  totalPages,
  rowsPerPage,
  setCurrentPage,
  search,
  setSearch,
  sort,
  setSort,
}) {
  const navigate = useNavigate();

  const formatDate = (date) => {
    return date.replaceAll("-", "/");
  };

  const formatProfit = (profit) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(profit);
  };

  const startEntry =
    totalEntries === 0
      ? 0
      : (currentPage - 1) * rowsPerPage + 1;

  const endEntry = Math.min(
    currentPage * rowsPerPage,
    totalEntries
  );

  return (
    <section className="referral-table-section">
      <h2>All Referrals</h2>

      <div className="table-controls">
        <input
          type="text"
          placeholder="Name or service..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      {referrals.length === 0 ? (
        <div className="empty-state">
          No matching entries
        </div>
      ) : (
        <>
          <table className="referral-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Date</th>
                <th>Profit</th>
              </tr>
            </thead>

            <tbody>
              {referrals.map((item) => (
                <tr
                  key={item.id}
                  onClick={() =>
                    navigate(`/referral/${item.id}`)
                  }
                >
                  <td>{item.name}</td>

                  <td>{item.serviceName}</td>

                  <td>{formatDate(item.date)}</td>

                  <td>{formatProfit(item.profit)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination-container">
            <p>
              Showing {startEntry}–{endEntry} of{" "}
              {totalEntries} entries
            </p>

            <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(currentPage - 1)
                }
              >
                Previous
              </button>

              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={
                    currentPage === index + 1
                      ? "active-page"
                      : ""
                  }
                  onClick={() =>
                    setCurrentPage(index + 1)
                  }
                >
                  {index + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage(currentPage + 1)
                }
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default ReferralTable;