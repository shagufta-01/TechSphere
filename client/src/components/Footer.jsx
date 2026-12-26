function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        Tech<span>Sphere</span>
        <b>.</b>
      </a>

      <p>Learn. Build. Grow. Keep Exploring.</p>

      <p className="copyright">
        © {new Date().getFullYear()} TechSphere. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
