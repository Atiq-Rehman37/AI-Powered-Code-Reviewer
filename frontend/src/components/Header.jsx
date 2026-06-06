const Header = () => (
  <header
    className="bg-black text-light d-flex align-items-center justify-content-between shadow-sm px-4"
    style={{ height: "60px", fontWeight: "600" }}
  >
    <h5 className="m-0" style={{ fontSize: "1.25rem", fontWeight: "600" }}>
      AI-Powered Code Reviewer
    </h5>
    <span className="text-light" style={{ fontSize: "0.9rem" }}>
      Powered by OpenAI
    </span>
  </header>
);

export default Header;
