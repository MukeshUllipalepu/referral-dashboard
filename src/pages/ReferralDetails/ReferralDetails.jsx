import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { REFERRALS_API } from "../../services/api";

import "./ReferralDetails.css";

function ReferralDetails() {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [referral, setReferral] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetchReferralDetails();
  }, [id]);

  const fetchReferralDetails = async () => {
    try {
      setLoading(true);

      const token = Cookies.get("jwt_token");

      const response = await axios.get(REFERRALS_API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          id,
        },
      });

      const data = response.data.data;

      let row = null;

      // API may return a single referral object
      if (data && data.id) {
        row = data;
      }

      // API may return referrals array
      else if (data && Array.isArray(data.referrals)) {
        row = data.referrals.find(
          item => String(item.id) === String(id)
        );
      }

      if (row) {
        setReferral(row);
      } else {
        setNotFound(true);
      }
    } catch (error) {
      console.log(error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = date => {
    if (!date) return "N/A";
    return date.replace(/-/g, "/");
  };

  const formatProfit = profit =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(profit ?? 0);

  if (loading) {
    return (
      <>
        <Navbar />

        <main className="details-container">
          <h2>Loading...</h2>
        </main>

        <Footer />
      </>
    );
  }

  if (notFound || !referral) {
    return (
      <>
        <Navbar />

        <main className="details-container">

          <div className="not-found-card">

            <h1>Referral not found</h1>

            <p>
              The referral you are looking for does not exist.
            </p>

            <Link className="back-btn" to="/">
              ← Back to Dashboard
            </Link>

          </div>

        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="details-container">

        <Link className="back-link" to="/">
          ← Back to Dashboard
        </Link>

        <h1 className="details-title">
          Referral Details
        </h1>

        <div className="details-card">

          <div className="card-header">

            <div>

              <h2>{referral.name}</h2>

              <p>Referral Partner Information</p>

            </div>

          </div>

          <div className="card-body">

            <div className="info-grid">

              <div className="info-box">
                <label>Referral ID</label>
                <p>{referral.id}</p>
              </div>

              <div className="info-box">
                <label>Service Name</label>
                <p>{referral.serviceName}</p>
              </div>

              <div className="info-box">
                <label>Date</label>
                <p>{formatDate(referral.date)}</p>
              </div>

              <div className="info-box">
                <label>Status</label>
                <span className="status completed">
                  Completed
                </span>
              </div>

            </div>

            <div className="profit-card">

              <h3>Total Referral Profit</h3>

              <p>
                {formatProfit(referral.profit)}
              </p>

            </div>

          </div>

        </div>

      </main>

      <Footer />
    </>
  );
}

export default ReferralDetails;