import React from "react";

const PrivacyAndPolicy = () => {
  return (
    <div className="container-fluid py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10 col-md-11 col-12">
          {/* Header */}
          <div className="text-center mb-5">
            <h1
              className="display-4 fw-bold mb-3 text-white"
              style={{
                background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Privacy Policy
            </h1>

            <p className="text-muted">
              Effective Date: {new Date().toLocaleDateString()}
            </p>

            <div
              className="divider mx-auto bg-gradient-primary"
              style={{ width: "80px", height: "4px", borderRadius: "2px" }}
            ></div>
          </div>

          {/* Content */}
          <div className="privacy-content">
            {/* 1. Introduction */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">1</span> Introduction
                </h4>
                <p>
                  Welcome to <strong>Musti Vibes</strong> ("we", "our", "us"). Musti Vibes is a social
                  connection platform that allows users to create rooms, join group audio/video calls,
                  connect with friends, and share memories through various interactive features.
                </p>
                <p>
                  This Privacy Policy describes how we collect, use, and protect your personal data
                  when you use the <strong>Musti Vibes App</strong>.
                </p>
              </div>
            </div>

            {/* 2. Information We Collect */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">2</span> Information We Collect
                </h4>

                <h6 className="fw-semibold mt-3">a. Registration Information</h6>
                <ul className="list-styled">
                  <li>Mobile Number (for OTP verification)</li>
                  <li>Full Name and Nick Name</li>
                  <li>Gender</li>
                  <li>Date of Birth</li>
                  <li>Referral Code (optional)</li>
                  <li>Selected Avatar</li>
                  <li>Preferred Language</li>
                  <li>Only Appliable for 18+ users only</li>
                </ul>

                <h6 className="fw-semibold mt-3">b. App Activity Data</h6>
                <ul className="list-styled">
                  <li>Room creation and participation data</li>
                  <li>Audio/Video call logs and durations</li>
                  <li>Friends connections and interactions</li>
                  <li>Shared memories and content</li>
                  <li>Language preferences and settings</li>
                </ul>

                <h6 className="fw-semibold mt-3">c. Technical Data</h6>
                <ul className="list-styled">
                  <li>Device information (model, OS version)</li>
                  <li>IP address and connection information</li>
                  <li>App usage analytics and crash reports</li>
                  <li>Audio/Video permissions usage</li>
                </ul>
              </div>
            </div>

            {/* 3. How We Use Your Information */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">3</span> How We Use Your Information
                </h4>
                <ul className="list-styled">
                  <li>To provide audio/video calling features</li>
                  <li>To facilitate room creation and group interactions</li>
                  <li>To personalize your experience based on language preferences</li>
                  <li>To verify your identity through OTP authentication</li>
                  <li>To connect you with friends and manage connections</li>
                  <li>To improve app performance and user experience</li>
                  <li>To send important notifications about your account</li>
                </ul>
              </div>
            </div>

            {/* 4. Audio/Video Data Handling */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">4</span> Audio/Video Data Handling
                </h4>
                <ul className="list-styled">
                  <li>Audio and video calls are encrypted end-to-end</li>
                  <li>We do not record or store your call content</li>
                  <li>Call metadata (duration, participants) is stored for functionality</li>
                  <li>You can report inappropriate content during calls</li>
                  <li>All calls require participant consent</li>
                </ul>
              </div>
            </div>

            {/* 5. Information Sharing */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">5</span> Information Sharing
                </h4>
                <p>We share data only when necessary:</p>
                <ul className="list-styled">
                  <li>With other users during calls (audio/video streams)</li>
                  <li>With room participants when you join a room</li>
                  <li>With analytics providers for app improvement</li>
                  <li>As required by law or legal process</li>
                </ul>
                <p className="mt-3">
                  We <strong>never sell</strong> your personal data to third parties.
                </p>
              </div>
            </div>

            {/* 6. Data Security */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">6</span> Data Security
                </h4>
                <p>
                  We implement robust security measures including:
                </p>
                <ul className="list-styled">
                  <li>End-to-end encryption for calls</li>
                  <li>Secure OTP verification</li>
                  <li>Regular security audits</li>
                  <li>Data encryption at rest and in transit</li>
                  <li>Access controls and authentication</li>
                </ul>
              </div>
            </div>

            {/* 7. Your Rights */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">7</span> Your Rights
                </h4>
                <ul className="list-styled">
                  <li>Access and update your profile information</li>
                  <li>Delete your account and personal data</li>
                  <li>Export your data</li>
                  <li>Control notification preferences</li>
                  <li>Manage friends and connections</li>
                </ul>
                <div className="mt-3 p-3 bg-light rounded">
                  <p className="mb-0">
                    For account deletion or data requests, contact:{" "}
                    <a
                      href="mailto:support@mustivibes.com?subject=Account%20Deletion%20Request"
                      className="fw-semibold text-decoration-none"
                    >
                      support@mustivibes.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* 8. Children's Privacy */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">8</span> Children's Privacy
                </h4>
                <p>
                  Musti Vibes is not intended for users under 18 years of age.
                  We do not knowingly collect personal information from children under 18.
                  If we become aware that a child under 18 has provided us with personal
                  information, we will take steps to delete such information.
                </p>
              </div>
            </div>

            {/* 9. Updates */}
            <div className="policy-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">9</span> Updates to Policy
                </h4>
                <p>
                  We may update this Privacy Policy periodically. We will notify you of
                  significant changes through the app or via email. Continued use of the
                  app after updates implies acceptance of the revised policy.
                </p>
              </div>
            </div>

            {/* 10. Contact */}
            <div className="policy-card card border-0 shadow-sm">
              <div className="card-body p-4">
                <h4 className="mb-3 d-flex align-items-center">
                  <span className="number-badge me-3">10</span> Contact Us
                </h4>
                <ul className="list-styled">
                  <li>📧 Email: support@mustivibes.com</li>
                  <li>📞 Phone: +91-9876543210</li>
                  <li>📍 Address: Musti Vibes Inc., Mumbai, India</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .number-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: #fff;
          border-radius: 50%;
          font-weight: bold;
        }
        .policy-card {
          border-left: 4px solid #6a11cb;
          transition: 0.3s ease;
        }
        .policy-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 0.5rem 1.2rem rgba(0, 0, 0, 0.1);
        }
        .list-styled {
          list-style: none;
          padding-left: 0;
        }
        .list-styled li {
          padding-left: 1.3rem;
          position: relative;
        }
        .list-styled li::before {
          content: "•";
          position: absolute;
          left: 0.5rem;
          color: #6a11cb;
          font-weight: bold;
        }
        @media (max-width: 768px) {
          .display-4 {
            font-size: 2.2rem;
          }
        }
        @media (max-width: 576px) {
          .display-4 {
            font-size: 1.8rem;
          }
          .card-body {
            padding: 1.25rem !important;
          }
          .number-badge {
            width: 28px;
            height: 28px;
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default PrivacyAndPolicy;