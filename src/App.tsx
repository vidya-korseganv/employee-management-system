import "./App.css";
import Navbar from "./navbar";
import Sidebar from "./sidebar";
import Dashboard from "./dashboard";

function App() {
  return (
    <div className="app-shell">

      <Navbar />

      <div className="content">

        <Sidebar />

        <main className="main-content">
          <section className="hero-card">
            <div>
              <h2>Manage teams, track performance, and grow your business.</h2>
              <p>
                A clean employee dashboard built with React. Use the sidebar to
                navigate and review your team's status instantly.
              </p>
            </div>
          </section>

          <Dashboard />
        </main>

      </div>

    </div>
  );
}

export default App;