import Header from "./components/Header.jsx";

import "./App.css";

const App = () => {
  return (
    <div className="app">
      <Header />

      <main className="app-content">
        <section className="page-introduction">
          <h2>Connections Overview</h2>

          <p>Import, organize and export your LinkedIn connections.</p>
        </section>
      </main>

      <footer className="app-footer">
        Your contact data stays on your device.
      </footer>
    </div>
  );
};

export default App;
