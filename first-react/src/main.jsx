import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"));

function Header() {
  return (
    <header className="header">
      <img className="logo" src="img/react.svg" />
      <nav>
        <ul className="nav-list">
          <li>Pricing</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}
function MainContent() {
  return (
    <main>
      <h1 className="main-header">Reasons I am excited to learn React:</h1>
      <ol className="main-list">
        <li>I want money</li>
        <li>I need a job</li>
        <li>I have a family to feed</li>
        <li>I am fucked without this profession</li>
      </ol>
    </main>
  );
}
function Footer() {
  return (
    <footer>
      <small className="samll-text">
        {" "}
        © 2026 sulamanidze development. All rights reserved.
      </small>
    </footer>
  );
}

function Page() {
  return (
    <>
      <Header />
      <MainContent />
      <Footer />
    </>
  );
}
root.render(<Page />);
