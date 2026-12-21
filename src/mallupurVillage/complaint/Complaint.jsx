

import React from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileWarning,
  MapPin,
  MessageSquareWarning,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Complaint.scss";

const complaintCategories = [
  {
    icon: Wrench,
    title: "Road & Infrastructure",
    description: "Report damaged roads, drains, street infrastructure and related issues.",
  },
  {
    icon: AlertCircle,
    title: "Cleanliness",
    description: "Report garbage, drainage, sanitation and cleanliness problems.",
  },
  {
    icon: MapPin,
    title: "Public Places",
    description: "Report problems related to public areas and village facilities.",
  },
  {
    icon: MessageSquareWarning,
    title: "Other Issues",
    description: "Have another village-related concern? Let us know.",
  },
];

const complaintSteps = [
  {
    icon: FileWarning,
    number: "01",
    title: "Report the Issue",
    description: "Submit your complaint with the required details and location.",
  },
  {
    icon: Clock3,
    number: "02",
    title: "Under Review",
    description: "The complaint is reviewed by the responsible administration.",
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Issue Resolved",
    description: "Once the issue is addressed, the complaint status is updated.",
  },
];

const Complaint = () => {
  const navigate = useNavigate();

  return (
    <div className="complaints">
      {/* Hero */}
      <section className="complaints__hero">
        <div className="container">
          <div className="complaints__hero-content">
            <span className="complaints__eyebrow">
              <ShieldCheck size={17} />
              VILLAGE PORTAL
            </span>

            <h1 className="complaints__hero-title">
              Raise Your Voice,
              <span> Improve Our Village</span>
            </h1>

            <p className="complaints__hero-text">
              Help make Mallupur better by reporting problems and issues
              around your village. Your complaint can help bring positive
              change to the community.
            </p>

            <div className="complaints__hero-actions">
              <button
                className="complaints__button complaints__button--primary"
                onClick={() => navigate("/services/complaint/create")}
              >
                Report a Problem
                <ArrowRight size={18} />
              </button>

              <button
                className="complaints__button complaints__button--outline"
                onClick={() => navigate("/services/complaint/my")}
              >
                View My Complaints
              </button>
            </div>
          </div>

          <div className="complaints__hero-card">
            <div className="complaints__hero-card-icon">
              <MessageSquareWarning size={32} />
            </div>

            <h3>Your Voice Matters</h3>

            <p>
              Every genuine complaint helps us identify problems and work
              towards a cleaner, safer and better village.
            </p>

            <div className="complaints__hero-card-line" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="complaints__intro">
        <div className="container">
          <div className="complaints__section-heading">
            <span className="complaints__section-label">
              REPORT AN ISSUE
            </span>

            <h2>What would you like to report?</h2>

            <p>
              Select an area related to your complaint and help us understand
              the problem better.
            </p>
          </div>

          <div className="complaints__categories">
            {complaintCategories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  className="complaints__category"
                  key={category.title}
                >
                  <div className="complaints__category-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <button
                    onClick={() =>
                      navigate("/services/complaint/create")
                    }
                  >
                    Report Issue
                    <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="complaints__process">
        <div className="container">
          <div className="complaints__section-heading">
            <span className="complaints__section-label">
              HOW IT WORKS
            </span>

            <h2>From Complaint to Resolution</h2>

            <p>
              Our simple process makes it easy to report and track village
              issues.
            </p>
          </div>

          <div className="complaints__steps">
            {complaintSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div className="complaints__step" key={step.number}>
                  <div className="complaints__step-number">
                    {step.number}
                  </div>

                  <div className="complaints__step-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="complaints__cta">
        <div className="container">
          <div className="complaints__cta-content">
            <div>
              <span className="complaints__section-label">
                MAKE A DIFFERENCE
              </span>

              <h2>Have you noticed a problem in the village?</h2>

              <p>
                Don't ignore it. Report the issue and help make Mallupur
                a better place for everyone.
              </p>
            </div>

            <button
              className="complaints__button complaints__button--primary"
              onClick={() => navigate("/services/complaint/create")}
            >
              Report a Complaint
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Complaint;