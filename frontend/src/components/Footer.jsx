import './styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h4>FARFETCH</h4>
          <p>The world's premier luxury fashion destination.</p>
        </div>
        <div className="footer-col">
          <h5>Customer Service</h5>
          <span>Contact Us</span>
          <span>Orders & Shipping</span>
          <span>Returns & Refunds</span>
        </div>
        <div className="footer-col">
          <h5>About</h5>
          <span>About Farfetch</span>
          <span>Careers</span>
          <span>Sustainability</span>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 FARFETCH Clone — University Project</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
