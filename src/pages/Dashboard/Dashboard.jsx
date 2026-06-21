import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

import Navbar from "../../components/Navbar/Navbar";
import Overview from "../../components/Overview/Overview";
import ServiceSummary from "../../components/ServiceSummary/ServiceSummary";
import ShareReferral from "../../components/ShareReferral/ShareReferral";
import ReferralTable from "../../components/ReferralTable/ReferralTable";
import Footer from "../../components/Footer/Footer";

import { REFERRALS_API } from "../../services/api";

import "./Dashboard.css";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("desc");

  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  const fetchDashboard = async (
    searchValue = "",
    sortValue = "desc"
  ) => {
    try {
      setLoading(true);

      const token = Cookies.get("jwt_token");

      const response = await axios.get(REFERRALS_API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          search: searchValue,
          sort: sortValue,
        },
      });

      setDashboardData(response.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard(search, sort);
  }, [search, sort]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, sort]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  const referrals = dashboardData.referrals;

  const totalPages = Math.ceil(
    referrals.length / rowsPerPage
  );

  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentReferrals = referrals.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  return (
    <>
      <Navbar />

      <main className="dashboard-container">
        <header className="dashboard-header">
          <h1>Referral Dashboard</h1>

          <p>
            Track your referrals, earnings,
            and partner activity in one place.
          </p>
        </header>

        <Overview metrics={dashboardData.metrics} />

        <ServiceSummary
          serviceSummary={dashboardData.serviceSummary}
        />

        <ShareReferral
          referral={dashboardData.referral}
        />

        <ReferralTable
          referrals={currentReferrals}
          totalEntries={referrals.length}
          currentPage={currentPage}
          totalPages={totalPages}
          rowsPerPage={rowsPerPage}
          setCurrentPage={setCurrentPage}
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
        />
      </main>

      <Footer />
    </>
  );
}

export default Dashboard;