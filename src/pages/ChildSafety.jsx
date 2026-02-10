import React from "react";

const ChildSafetyStandards = () => {
  return (
    <div className="container my-5 px-3 px-md-5">
      
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="fw-bold">Child Safety Standards</h1>
        <p className="text-muted">Musti Vibes</p>
        <p className="text-muted">Effective Date: {new Date().toLocaleDateString()}</p>
      </div>

      {/* Intro */}
      <section className="mb-4">
        <p>
          <strong>Musti Vibes</strong> is committed to providing a safe and respectful
          environment for all users. We have zero tolerance for child sexual abuse,
          exploitation, or any form of harmful behavior involving minors.
        </p>
      </section>

      {/* Section 1 */}
      <section className="mb-4">
        <h5 className="fw-semibold">1. Protection of Minors</h5>
        <ul>
          <li>Users must be <strong>18 years or older</strong> to use Musti Vibes.</li>
          <li>Accounts suspected to belong to minors are reviewed and may be removed.</li>
          <li>
            Content involving minors in sexual, suggestive, or exploitative contexts
            is strictly prohibited.
          </li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="mb-4">
        <h5 className="fw-semibold">2. Prohibited Content</h5>
        <p>The following content is strictly prohibited:</p>
        <ul>
          <li>Child sexual abuse material (CSAM)</li>
          <li>Sexual content involving minors</li>
          <li>Grooming, exploitation, or inappropriate communication with minors</li>
          <li>Any attempt to solicit or distribute illegal content</li>
        </ul>
        <p className="text-danger fw-semibold">
          Violations result in immediate account suspension or permanent ban.
        </p>
      </section>

      {/* Section 3 */}
      <section className="mb-4">
        <h5 className="fw-semibold">3. Reporting & Moderation</h5>
        <ul>
          <li>Users can report inappropriate behavior or content directly within the app.</li>
          <li>Reports related to child safety are prioritized and reviewed immediately.</li>
          <li>
            We actively monitor rooms and user activity to prevent abuse.
          </li>
        </ul>
      </section>

      {/* Section 4 */}
      <section className="mb-4">
        <h5 className="fw-semibold">4. Legal Compliance</h5>
        <p>
          Musti Vibes complies with all applicable local, national, and international
          child protection laws.
        </p>
        <p>
          When required, we report CSAM-related violations to relevant authorities
          and child protection organizations.
        </p>
      </section>

      {/* Section 5 */}
      <section className="mb-4">
        <h5 className="fw-semibold">5. Contact for Child Safety</h5>
        <p>
          For child safety concerns or law enforcement inquiries, contact us at:
        </p>
        <p>
          📧 <a href="mailto:justforfun54992@gmail.com">
            justforfun54992@gmail.com
          </a>
        </p>
      </section>

    </div>
  );
};

export default ChildSafetyStandards;
