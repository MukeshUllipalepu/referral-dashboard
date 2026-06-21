import "./ShareReferral.css";

function ShareReferral({ referral }) {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied Successfully");
  };

  return (
    <section className="share-referral">

      <h2>Refer friends and earn more</h2>

      <div className="share-card">

        <div className="share-group">

          <label>Your Referral Link</label>

          <div className="copy-box">

            <input
              type="text"
              readOnly
              value={referral.link}
            />

            <button
              onClick={() => copyToClipboard(referral.link)}
            >
              Copy
            </button>

          </div>

        </div>

        <div className="share-group">

          <label>Your Referral Code</label>

          <div className="copy-box">

            <input
              type="text"
              readOnly
              value={referral.code}
            />

            <button
              onClick={() => copyToClipboard(referral.code)}
            >
              Copy
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ShareReferral;