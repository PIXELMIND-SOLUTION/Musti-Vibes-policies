import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="container-fluid py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10 col-md-11 col-12">
          {/* Header */}
          <div className="text-center mb-5">
            <h1
              className="display-4 fw-bold mb-3"
              style={{
                background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Terms and Conditions
            </h1>
            <p className="text-muted">Effective Date: {new Date().toLocaleDateString()}</p>
            <div
              className="divider mx-auto bg-gradient-primary"
              style={{ width: "80px", height: "4px", borderRadius: "2px" }}
            ></div>
          </div>

          {/* Content */}
          <div className="terms-content">
            {/* 1. Introduction */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">1</span> Introduction
                </h4>
                <p>
                  Welcome to <strong>Musti Vibes</strong> — a social connection platform 
                  that enables users to create rooms, join group audio/video calls, 
                  connect with friends, and share memories. By registering or using our 
                  app, you agree to follow these Terms and Conditions.
                </p>
              </div>
            </div>

            {/* 2. Account Registration */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">2</span> Account Registration
                </h4>
                <p>
                  To use Musti Vibes, you must:
                </p>
                <ul className="list-styled">
                  <li>Verify your mobile number via OTP</li>
                  <li>Provide accurate registration information (Name, Nick Name, Gender, Date of Birth)</li>
                  <li>Select an avatar and preferred language</li>
                  <li>Be at least 13 years old</li>
                  <li>Agree to community guidelines</li>
                </ul>
                <p className="mt-3">
                  You are responsible for maintaining the confidentiality of your 
                  account and all activities under your account.
                </p>
              </div>
            </div>

            {/* 3. App Features */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">3</span> App Features
                </h4>
                <ul className="list-styled">
                  <li>
                    <strong>Room Creation:</strong> Create rooms with tags for specific topics or interests
                  </li>
                  <li>
                    <strong>Group Calls:</strong> Join audio/video calls with multiple participants
                  </li>
                  <li>
                    <strong>Individual Calls:</strong> Connect with friends through one-on-one audio calls
                  </li>
                  <li>
                    <strong>Memory Sharing:</strong> Share moments and memories within rooms
                  </li>
                  <li>
                    <strong>Language Support:</strong> Use the app in your preferred language
                  </li>
                </ul>
              </div>
            </div>

            {/* 4. User Conduct */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">4</span> User Conduct
                </h4>
                <ul className="list-styled">
                  <li>Treat all users with respect and kindness</li>
                  <li>Do not share inappropriate or explicit content</li>
                  <li>Do not harass, bully, or threaten other users</li>
                  <li>Do not impersonate others or create fake accounts</li>
                  <li>Do not share personal information of others without consent</li>
                  <li>Do not use the app for illegal activities</li>
                  <li>Do not spam or flood rooms with unwanted content</li>
                  <li>Do not record calls without consent of all participants</li>
                </ul>
              </div>
            </div>

            {/* 5. Blocking Policy */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">5</span> Blocking Policy
                </h4>
                <p>
                  By using Musti Vibes, you acknowledge that:
                </p>
                <ul className="list-styled">
                  <li>Misbehavior with any user may result in permanent account blocking</li>
                  <li>Repeated violations will lead to immediate account termination</li>
                  <li>Blocked accounts cannot be reinstated</li>
                  <li>We reserve the right to block users without prior warning for severe violations</li>
                </ul>
              </div>
            </div>

            {/* 6. Room Guidelines */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">6</span> Room Guidelines
                </h4>
                <ul className="list-styled">
                  <li>Room creators are responsible for moderating their rooms</li>
                  <li>Inappropriate rooms will be removed by administrators</li>
                  <li>Rooms must have appropriate tags and descriptions</li>
                  <li>Private rooms should respect participants' privacy</li>
                  <li>Report rooms that violate our guidelines</li>
                </ul>
              </div>
            </div>

            {/* 7. Audio/Video Calls */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">7</span> Audio/Video Calls
                </h4>
                <ul className="list-styled">
                  <li>All calls require participant consent</li>
                  <li>Recording calls without consent is prohibited</li>
                  <li>Respect others' privacy during calls</li>
                  <li>Report inappropriate behavior during calls</li>
                  <li>Calls may be monitored for compliance with terms</li>
                </ul>
              </div>
            </div>

            {/* 8. Account Management */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">8</span> Account Management
                </h4>
                <ul className="list-styled">
                  <li>You can update your profile information at any time</li>
                  <li>Language preferences can be changed in settings</li>
                  <li>You can delete your account permanently</li>
                  <li>Account deletion removes all your data from our servers</li>
                  <li>Referral codes can only be used once per new user</li>
                </ul>
              </div>
            </div>

            {/* 9. Intellectual Property */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">9</span> Intellectual Property
                </h4>
                <ul className="list-styled">
                  <li>Musti Vibes retains all rights to the app and its features</li>
                  <li>Users retain rights to their original content</li>
                  <li>By sharing content, you grant us license to display it within the app</li>
                  <li>Do not infringe on others' intellectual property rights</li>
                </ul>
              </div>
            </div>

            {/* 10. Account Suspension/Termination */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">10</span> Account Suspension/Termination
                </h4>
                <p>
                  We may suspend or terminate accounts for:
                </p>
                <ul className="list-styled">
                  <li>Violation of these terms and conditions</li>
                  <li>Harassment or abusive behavior</li>
                  <li>Sharing illegal or inappropriate content</li>
                  <li>Creating multiple accounts to bypass restrictions</li>
                  <li>Any activity that harms the Musti Vibes community</li>
                </ul>
              </div>
            </div>

            {/* 11. Disclaimer of Liability */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">11</span> Disclaimer of Liability
                </h4>
                <p>
                  Musti Vibes provides the platform "as is." We are not responsible for:
                </p>
                <ul className="list-styled">
                  <li>User-generated content or behavior</li>
                  <li>Technical issues during calls</li>
                  <li>Loss of data or account access</li>
                  <li>Disputes between users</li>
                  <li>Third-party content or links</li>
                </ul>
              </div>
            </div>

            {/* 12. Updates to Terms */}
            <div className="terms-card card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">12</span> Updates to Terms
                </h4>
                <p>
                  We reserve the right to modify these Terms and Conditions at any time. 
                  Updated versions will include a revised effective date. Continued use 
                  of the app indicates acceptance of the updated terms.
                </p>
              </div>
            </div>

            {/* 13. Contact Us */}
            <div className="terms-card card border-0 shadow-sm">
              <div className="card-body p-4">
                <h4 className="mb-3">
                  <span className="number-badge me-3">13</span> Contact Us
                </h4>
                <p>
                  For questions, feedback, or support:
                </p>
                <ul className="list-styled">
                  <li>📧 Email: support@mustivibes.com</li>
                  <li>📞 Phone: +91-9876543210</li>
                  <li>⏰ Support Hours: 24/7</li>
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
          color: white;
          border-radius: 50%;
          font-weight: bold;
        }
        .terms-card {
          border-left: 4px solid #6a11cb;
          transition: 0.3s ease;
        }
        .terms-card:hover {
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
      `}</style>
    </div>
  );
};

export default TermsAndConditions;