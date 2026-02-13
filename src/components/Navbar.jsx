// Navbar Component
// Day 4 Practice

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Job Portal</div>
      <ul className="nav-menu">
        <li><a href="#home">Home</a></li>
        <li><a href="#jobs">Jobs</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
