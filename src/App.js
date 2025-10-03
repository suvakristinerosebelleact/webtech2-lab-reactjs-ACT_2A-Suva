import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div className="text-center">
      <div className="alert alert-info" role="alert">
        <h2 className="mb-3">About Us</h2>
        <p className="lead">
          Learn more about our React lab project and how we build navigation with style!
        </p>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="text-center">
      <div className="card shadow-lg p-4">
        <h2 className="mb-3 text-primary">Contact Page</h2>
        <p className="lead">You can reach us through the following:</p>
        <ul className="list-group">
          <li className="list-group-item">📧 Email: support@example.com</li>
          <li className="list-group-item">📞 Phone: +63 912 345 6789</li>
          <li className="list-group-item">🏢 Address: Manila, Philippines</li>
        </ul>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="text-center">
      <div className="alert alert-primary" role="alert">
        Welcome to the <strong>Home Page</strong> 🎉
      </div>

      <p className="lead mb-4">
        Explore useful resources and sections below:
      </p>

      <div className="d-flex justify-content-center gap-3 mb-4">
        <a
          href="https://react.dev"
          target="_blank"
          rel="noreferrer"
          className="btn btn-success"
        >
          Go to React Docs
        </a>
        <a
          href="/files/guide.pdf"
          target="_blank"
          className="btn btn-outline-primary"
        >
          Download Guide (PDF)
        </a>
      </div>

      <div className="list-group mb-5">
        <a href="#section1" className="list-group-item list-group-item-action">
          Jump to Section 1
        </a>
        <a href="#section2" className="list-group-item list-group-item-action">
          Jump to Section 2
        </a>
      </div>

      <div style={{ marginTop: "200px" }} id="section1">
        <h3 className="text-danger">Section 1</h3>
        <p className="fst-italic">This is a specific point in the page.</p>
      </div>

      <div style={{ marginTop: "200px" }} id="section2">
        <h3 className="text-primary">Section 2</h3>
        <p className="fw-bold">This is another specific point in the page.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">My React Lab</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
