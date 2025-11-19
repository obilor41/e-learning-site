import { Link } from 'react-router-dom';
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">

          <div className="footer-section">
            <h3>About EduLearn</h3>
            <p>
              Empowering learners worldwide with high-quality online courses.
              Master new skills, advance your career, and achieve your goals.
            </p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Courses</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Us</h3>
            <ul className="footer-links">
              <li>Email: greatnessrks@gmail.com</li>
              <li>Phone: +234 905 996 3351</li>
              <li>Address: L'Arcade Plaza</li>
            </ul>
          </div>

          {/* === FOLLOW US SECTION WITH REAL ICONS === */}
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a 
                href="https://facebook.com/Grace Blessed" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link" 
                aria-label="Facebook"
              >
                <FacebookIcon fontSize="large" />
              </a>

              <a 
                href="https://twitter.com/YourUsername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link" 
                aria-label="Twitter"
              >
                <TwitterIcon fontSize="large" />
              </a>

              <a 
                href="https://linkedin.com/in/YourProfileName" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link" 
                aria-label="LinkedIn"
              >
                <LinkedInIcon fontSize="large" />
              </a>

              <a 
                href="https://instagram.com/great_nez08" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link" 
                aria-label="Instagram"
              >
                <InstagramIcon fontSize="large" />
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} EduLearn. All rights reserved. Built with passion for education.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;