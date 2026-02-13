import React from "react";

const Homepage: React.FC = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="fw-bold display-5">
                Simple CRM to grow your business
              </h1>
              <p className="text-muted mt-3">
                Manage customers, track leads, and close deals faster —
                all in one powerful CRM platform.
              </p>

              <div className="d-flex gap-3 mt-4">
                <button className="btn btn-primary btn-lg">
                  Get Started Free
                </button>
                <button className="btn btn-outline-secondary btn-lg">
                  View Demo
                </button>
              </div>
            </div>

            <div className="col-md-6 text-center mt-4 mt-md-0 p-md-5">
              <img
                src="/assets/hero.png"
                alt="CRM Dashboard"
                className="img-fluid rounded-3 shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Everything you need in one CRM</h2>
            <p className="text-muted">
              Designed for startups and growing teams
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-lg">
                <div className="card-body">
                  <h5 className="fw-semibold">Lead Management</h5>
                  <p className="text-muted">
                    Track leads, assign owners, and convert them into customers
                    effortlessly.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-lg ">
                <div className="card-body">
                  <h5 className="fw-semibold">Customer Insights</h5>
                  <p className="text-muted">
                    Get a complete view of customer interactions and history in
                    one place.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-lg">
                <div className="card-body">
                  <h5 className="fw-semibold">Sales Analytics</h5>
                  <p className="text-muted">
                    Visualize pipeline performance and make data-driven
                    decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4">
              <h2 className="fw-bold">10k+</h2>
              <p className="mb-0">Active Users</p>
            </div>
            <div className="col-md-4">
              <h2 className="fw-bold">1M+</h2>
              <p className="mb-0">Deals Tracked</p>
            </div>
            <div className="col-md-4">
              <h2 className="fw-bold">99.9%</h2>
              <p className="mb-0">Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold">Start managing customers smarter</h2>
          <p className="text-muted mt-2">
            Try our CRM free. No credit card required.
          </p>

          <button className="btn btn-success btn-lg mt-3">
            Start Free Trial
          </button>
        </div>
      </section>
    </>
  );
};

export default Homepage;
