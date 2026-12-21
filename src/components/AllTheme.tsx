import ThemeToggle from "./ToggleTheme";

const AllTheme = () => {
  return (
    <div className="space-x-2 space-y-2">
      <h1 className="nb-h1">Testing Theme Page</h1>
      <button className="nb-btn-primary">Save contact</button>
      <input className="nb-input-gold" placeholder="Search" />
      <div className="nb-code">console.log("Hello, world!")</div>
      {/* Card */}
      <div className="nb-card">
        <h3 className="nb-h3">Card Component</h3>
        <p className="nb-p-muted">Last contacted 2 days ago</p>
        <span className="nb-badge-gold">Negotiation</span>
        <a className="nb-link">Go To This page</a>
        <ThemeToggle />
      </div>
      {/* Buttons */}
      <div className="nb-card">
        <h3 className="nb-h3">Button</h3>
        <button className="nb-btn-block">block</button>
        <button className="nb-btn-gold">gold</button>
        <button className="nb-btn-ghost">ghost</button>
        <button className="nb-btn-danger">danger</button>
        <button className="nb-btn-info">info</button>
      </div>
      {/* forms */}
      <div className="nb-card-hover">
        <h3 className="nb-h3">forms</h3>
        <label className="nb-label">Name</label>
        <input className="nb-input" placeholder="name" />
        <label className="nb-label">Roll No</label>
        <input className="nb-input-pill" placeholder="roll" />
        <label className="nb-label">Age</label>
        <select className="nb-select">
          <option>1</option>
          <option>2</option>
        </select>
      </div>
      {/* forms */}
      <div className="nb-panel">
        <h3 className="nb-h3 nb-nav-item-active">forms</h3>
      </div>
    </div>
  );
};

export default AllTheme;
