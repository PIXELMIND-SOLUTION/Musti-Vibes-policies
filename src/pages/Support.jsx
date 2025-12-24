import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Support = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const supportData = {
    companyName: "Musti Vibes",
    email: "support@mustivibes.com",
    mobile: "+91 9876543210",
    features: [
      "Audio/Video call support",
      "Room creation assistance",
      "Account management",
      "Technical issues",
      "Report inappropriate content",
      "Privacy concerns",
    ],
  };

  const faqs = [
    {
      question: "How do I create a room?",
      answer: "Go to Rooms section → Click 'Create Room' → Add tags and description → Invite friends or make it public."
    },
    {
      question: "Can I change my language preference?",
      answer: "Yes, go to Profile → Settings → Language → Select your preferred language."
    },
    {
      question: "How do I report inappropriate behavior?",
      answer: "During a call, click 'Report' or go to user profile → Report User. You can also email us with details."
    },
    {
      question: "Is my call data recorded?",
      answer: "No, we do not record your audio/video calls. Calls are encrypted end-to-end for privacy."
    },
    {
      question: "How do I delete my account?",
      answer: "Go to Profile → Settings → Delete Account. This will permanently remove all your data."
    },
  ];

  const handleEmergencyReport = () => {
    // You can implement emergency report logic here
    alert("Emergency report feature would open here. For now, please email us immediately.");
  };

  const handleQuickAction = (action) => {
    // Handle different quick actions
    alert(`Opening ${action} support...`);
  };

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
              Customer Support
            </h1>
            <p className="lead text-muted">
              We're here to help you 24/7. Get in touch with our support team.
            </p>
          </div>

          <div className="row g-4">
            {/* Left Column - Contact Cards */}
            <div className="col-lg-6">
              {/* Main Support Card */}
              <div className="card support-card shadow-lg border-0 rounded-4 overflow-hidden mb-4">
                <div className="support-header bg-gradient-primary py-4 text-white text-center">
                  <div className="support-badge mb-3">
                    <div className="support-icon-wrapper">
                      <i className="bi bi-headset support-icon"></i>
                    </div>
                  </div>
                  <h3 className="fw-bold mb-2">{supportData.companyName}</h3>
                  <p className="mb-0 opacity-75">24/7 Support Center</p>
                </div>

                <div className="card-body p-4">
                  {/* Contact Methods */}
                  <div className="row g-3 mb-4">
                    {/* Email Card */}
                    <div className="col-md-6">
                      <div className="contact-method-card text-center p-3 rounded-3 h-100">
                        <div className="method-icon email-icon mb-3">
                          <i className="bi bi-envelope-fill"></i>
                        </div>
                        <h6 className="fw-bold mb-2">Email Support</h6>
                        <p className="text-muted small mb-2">Quick response within hours</p>
                        <a 
                          href={`mailto:${supportData.email}?subject=Musti Vibes Support`} 
                          className="btn btn-outline-primary btn-sm rounded-pill px-3"
                        >
                          Send Email
                        </a>
                        <div className="mt-2">
                          <small className="text-muted">{supportData.email}</small>
                        </div>
                      </div>
                    </div>

                    {/* Phone Card */}
                    <div className="col-md-6">
                      <div className="contact-method-card text-center p-3 rounded-3 h-100">
                        <div className="method-icon phone-icon mb-3">
                          <i className="bi bi-telephone-fill"></i>
                        </div>
                        <h6 className="fw-bold mb-2">Call Us</h6>
                        <p className="text-muted small mb-2">Available 24/7</p>
                        <a 
                          href={`tel:${supportData.mobile}`} 
                          className="btn btn-outline-success btn-sm rounded-pill px-3"
                        >
                          Call Now
                        </a>
                        <div className="mt-2">
                          <small className="text-muted">{supportData.mobile}</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Support Features */}
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3">We Can Help With:</h6>
                    <div className="row">
                      {supportData.features.map((feature, index) => (
                        <div className="col-6 mb-2" key={index}>
                          <div className="d-flex align-items-center">
                            <i className="bi bi-check-circle-fill text-success me-2"></i>
                            <small>{feature}</small>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              
            </div>

            {/* Right Column - FAQ */}
            <div className="col-lg-6">
              {/* FAQ Section */}
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <h4 className="fw-bold mb-4">
                    <i className="bi bi-question-circle me-2"></i>
                    Frequently Asked Questions
                  </h4>
                  
                  <div className="faq-accordion">
                    {faqs.map((faq, index) => (
                      <div className="faq-item mb-2" key={index}>
                        <button 
                          className={`faq-question w-100 text-start p-3 rounded-3 border-0 ${openFaq === index ? 'active' : ''}`}
                          onClick={() => toggleFaq(index)}
                        >
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="fw-semibold">{faq.question}</span>
                            <i className={`bi bi-chevron-${openFaq === index ? 'up' : 'down'}`}></i>
                          </div>
                        </button>
                        {openFaq === index && (
                          <div className="faq-answer p-3 mt-2 bg-light rounded-3">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  

                  {/* Response Time */}
                  <div className="mt-4">
                    <div className="alert alert-light border rounded-3 mb-0">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-clock-fill text-primary me-2"></i>
                        <div>
                          <small className="fw-semibold d-block">Response Time</small>
                          <small className="text-muted">
                            • Email: Within 2-4 hours<br/>
                            • Phone: Immediately<br/>
                            • Chat: Within 30 minutes
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .support-header {
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
        }
        
        .support-icon-wrapper {
          width: 80px;
          height: 80px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
        }
        
        .support-icon {
          font-size: 2rem;
        }
        
        .contact-method-card {
          border: 1px solid #e9ecef;
          transition: all 0.3s ease;
        }
        
        .contact-method-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }
        
        .method-icon {
          width: 50px;
          height: 50px;
          margin: 0 auto;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }
        
        .email-icon {
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
        }
        
        .phone-icon {
          background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
          color: white;
        }
        
        .alert-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .faq-question {
          background: #f8f9fa;
          border: 1px solid #dee2e6 !important;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .faq-question:hover {
          background: #e9ecef;
        }
        
        .faq-question.active {
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
        }
        
        .faq-answer {
          animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .btn {
          transition: all 0.3s ease;
        }
        
        .btn:hover {
          transform: translateY(-2px);
        }
        
        /* Responsive adjustments */
        @media (max-width: 768px) {
          .display-4 {
            font-size: 2.5rem;
          }
          .contact-method-card {
            margin-bottom: 1rem;
          }
        }
        
        @media (max-width: 576px) {
          .display-4 {
            font-size: 2rem;
          }
          .col-6 {
            margin-bottom: 0.5rem;
          }
        }
      `}</style>

      {/* Bootstrap Icons */}
      <link 
        rel="stylesheet" 
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css" 
      />
    </div>
  );
};

export default Support;