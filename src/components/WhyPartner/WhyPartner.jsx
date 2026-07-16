import "./WhyPartner.css";

import {
  TbHeartHandshake,
  TbBrain,
  TbSettingsAutomation,
  TbBulb,
} from "react-icons/tb";

function WhyPartner() {
  return (
    <section className="why">
      <div className="why-container">
        <h2>Why Partner with DynaTech?</h2>

        <div className="why-grid">
          <div className="why-card">
            <TbHeartHandshake className="why-icon" />

            <div className="why-content">
              <h3>Certified Microsoft Solutions Partner</h3>

              <p>
                Recognized for excellence in Business Applications and AI
                integration.
              </p>
            </div>
          </div>

          <div className="why-card">
            <TbBrain className="why-icon" />

            <div className="why-content">
              <h3>End-to-End AI Expertise</h3>

              <p>
                Proven success across Dynamics 365, Power Platform, and
                Microsoft Fabric.
              </p>
            </div>
          </div>

          <div className="why-card">
            <TbSettingsAutomation className="why-icon" />

            <div className="why-content">
              <h3>OpenAI & Enterprise Data Integration</h3>

              <p>
                Experience in fusing advanced AI with secure, enterprise-grade
                data systems.
              </p>
            </div>
          </div>

          <div className="why-card">
            <TbBulb className="why-icon" />

            <div className="why-content">
              <h3>Business-Centric Approach</h3>

              <p>
                Delivering measurable outcomes that align technology with your
                strategic goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyPartner;
