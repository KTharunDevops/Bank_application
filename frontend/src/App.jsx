import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [activeService, setActiveService] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (username === "admin" && password === "admin") {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Invalid username or password. Please try again.");
    }
  }

  function logout() {
    setLoggedIn(false);
    setUsername("");
    setPassword("");
    setActiveService("");
  }

  const services = [
    { icon: "▣", name: "Accounts" },
    { icon: "↗", name: "Payments" },
    { icon: "💳", name: "Cards" },
    { icon: "🏦", name: "Loans" },
    { icon: "↔", name: "Transactions" },
    { icon: "☏", name: "Support" },
  ];

  if (loggedIn) {
    return (
      <div className="dashboard-page">
        <header className="dashboard-header">
          <div className="dashboard-brand">
            <img className="bank-logo-img" src="/bank-logo.jpeg" alt="Standard Trust Bank of Germany" />
            <div>
              <h2>STANDARD TRUST BANK</h2>
              <span>OF GERMANY</span>
            </div>
          </div>
          <button className="logout-button" onClick={logout}>
            Logout ↗
          </button>
        </header>

        <main className="dashboard-content">
          <div className="dashboard-welcome">
            <p>WELCOME BACK</p>
            <h1>Good Evening, Admin!</h1>
            <span>Welcome to your banking dashboard.</span>
          </div>

          <section className="balance-card">
            <p>TOTAL ACCOUNT BALANCE</p>
            <h2>€ 25,450.00</h2>
            <span>Demo account · Simulated balance</span>
          </section>

          <section className="services-section">
            <h2>Banking Services</h2>
            <p>Select a service to continue.</p>

            <div className="services-grid">
              {services.map((service) => (
                <button
                  className="service-card"
                  key={service.name}
                  onClick={() => setActiveService(service.name)}
                >
                  <span className="service-icon">{service.icon}</span>
                  <strong>{service.name}</strong>
                  <span className="service-arrow">→</span>
                </button>
              ))}
            </div>
          </section>

          {activeService && (
            <section className="service-message">
              <button
                className="close-message"
                onClick={() => setActiveService("")}
              >
                ×
              </button>
              <div className="success-icon">✓</div>
              <h2>{activeService}</h2>
              <p>
                Congratulations! Your request has been approved successfully.
              </p>
              <span>Student banking simulation only.</span>
            </section>
          )}

          <section className="transactions-section">
            <h2>Recent Transactions</h2>
            <div className="transaction-row">
              <div>
                <strong>Online Shopping</strong>
                <p>Sample transaction</p>
              </div>
              <strong className="debit-amount">- €120.00</strong>
            </div>
            <div className="transaction-row">
              <div>
                <strong>Salary Credit</strong>
                <p>Sample transaction</p>
              </div>
              <strong className="credit-amount">+ €3,500.00</strong>
            </div>
            <div className="transaction-row">
              <div>
                <strong>Utility Payment</strong>
                <p>Sample transaction</p>
              </div>
              <strong className="debit-amount">- €85.00</strong>
            </div>
          </section>
        </main>

        <footer className="page-footer">
          <span>© 2026 Standard Trust Bank of Germany</span>
          <span>Student Training Simulation · Not a real bank</span>
        </footer>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="rainbow-line"></div>

      <header className="bank-header">
        <img className="bank-logo-img" src="/bank-logo.jpeg" alt="Standard Trust Bank of Germany" />
        <div>
          <h2>STANDARD TRUST BANK</h2>
          <span>OF GERMANY</span>
        </div>
      </header>

      <main className="login-container">
        <section className="welcome-section">
          <h1>
            <span className="ultra-green">Banking made</span>
            <br />
            <span>Simple & Secure.</span>
          </h1>

          <p>
            Experience modern digital banking with
            Standard Trust Bank of Germany.
          </p>

          <div className="feature-list">
            <div>✓ Digital banking services</div>
            <div>✓ Payments, cards and loans</div>
          </div>

          <div className="color-decoration">
            <span className="color-red"></span>
            <span className="color-orange"></span>
            <span className="color-yellow"></span>
            <span className="color-green"></span>
            <span className="color-blue"></span>
            <span className="color-purple"></span>
          </div>
        </section>

        <section className="login-card">
          <div className="login-card-heading">
            <div className="login-icon">↗</div>
            <h2>Welcome Back</h2>
            <p>Login to access your account</p>
          </div>

          <form onSubmit={handleLogin}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <div className="error-message">{error}</div>}

            <button className="login-button" type="submit">
              Login to Banking <span> →</span>
            </button>
          </form>

          <div className="login-footer">Secure Banking Access</div>
        </section>
      </main>

      <footer className="page-footer">
        <span>© 2026 Standard Trust Bank of Germany</span>
        <span>Student Training Simulation · Not a real bank</span>
      </footer>
    </div>
  );
}

export default App;
