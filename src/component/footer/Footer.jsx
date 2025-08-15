import React from 'react';
import './Footer.css'
import { FaFacebookF, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
const Footer = () => {
    return (
      <footer className="footer">
      <div className="footer-top">
        {/* Product */}
        <div className="footer-column">
          <h3>Product</h3>
          <ul>
            <li>Email Row</li>
            <li>Free Tools</li>
            <li>Agents</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-column">
          <h3>Resources</h3>
          <ul>
            <li>Our Agents</li>
            <li>Member Stories</li>
            <li>Video</li>
            <li>Free trial</li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li>Partnerships</li>
            <li>Terms of use</li>
            <li>Privacy</li>
            <li>Sitemap</li>
          </ul>
        </div>

        {/* Get in touch */}
        <div className="footer-column">
          <h3>Get in touch</h3>
          <p>You'll find your next Marketing value you prefer.</p>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>Copyright © 2022 FASCO, All Rights Reserved.</p>
      </div>
    </footer>
    );
}

export default Footer;
