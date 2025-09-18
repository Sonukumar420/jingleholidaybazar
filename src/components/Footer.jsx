import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa6';
import './Footer.css';

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="widgets-section">
        <div className="container">
          <div className="columns">
            <div className="col col-lg-5">
              <div className="subcols">
                <div className="footer-widget">
                  <div className="logo">
                    <h2><a href="#" className="text-white">Jingle Holiday bazar</a></h2>
                    <p>Travel with us from here to any where...</p>
                  </div>
                  <ul className="footer-info">
                    <li>📞 Phone:<br/>
                      <a className="aboutus" href="https://wa.link/9hwu05">+91 8506922777</a> /
                      <a className="aboutus" href="https://api.whatsapp.com/send?phone=8506944777&text=Hello,%20I%20want%20more%20info%20about%20the%20your%20tours%20plane...?">+91 8506944777</a>
                    </li>
                    <li>✉️ <a className="aboutus" href="mailto:jingleholidaybazar@gmail.com">jingleholidaybazar@gmail.com</a></li>
                    <li>✉️ <a className="aboutus" href="mailto:thejingleholidaybazar@gmail.com">thejingleholidaybazar@gmail.com</a></li>
                    <li>📞 24/7 Dedicated Customer Support</li>
                  </ul>
                </div>

                <div className="footer-widget">
                  <h2>Quick Links</h2>
                  <ul className="list">
                    <li><a href="index.php">Home</a></li>
                    <li><a href="about.php">About Us</a></li>
                    <li><a href="#">Blog list</a></li>
                    <li><a href="destinations.php">Destinations</a></li>
                    <li><a href="hotel.php">Hotels</a></li>
                    <li><a href="gallery.php">Gallery</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col col-lg-7">
              <div className="subcols three">
                <div className="footer-widget">
                  <h2><a href="domestic-package-service.php" className="text-white">Domestic Packages</a></h2>
                  <ul className="list">
                    <li><a href="Uttarakhand-Tour-Packages.php">Uttarakhand</a></li>
                    <li><a href="Mumbai-Tour-Packages.php">Mumbai</a></li>
                    <li><a href="Ladakh-Tour-Packages.php">Ladakh</a></li>
                    <li><a href="Meghalaya-Tour-Packages.php">Meghalaya</a></li>
                    <li><a href="North-east-india-Tour-Packages.php">North East India</a></li>
                    <li><a href="Rajasthan-Tour-Packages.php">Rajasthan</a></li>
                  </ul>
                </div>

                <div className="footer-widget">
                  <h2><a href="international-package-service.php" className="text-white">International Packages</a></h2>
                  <ul className="list">
                    <li><a href="Maldives-Tour-Packages.php">Maldives</a></li>
                    <li><a href="Singapore-Tour-Packages.php">Singapore</a></li>
                    <li><a href="Switzerland-Tour-Packages.php">Switzerland</a></li>
                    <li><a href="Saudi-Arabia-Tour-Packages.php">Saudi Arabia</a></li>
                    <li><a href="Thailand-Tour-Packages.php">Thailand</a></li>
                    <li><a href="Dubai-Tour-Packages.php">Dubai</a></li>
                  </ul>
                </div>

                <div className="footer-widget">
                  <h2><a href="#" className="text-white">Yatra</a></h2>
                  <ul className="list">
                    <li><a href="Mata-Vaishno-Devi-Tour-Packages.php">Mata Vaishno</a></li>
                    <li><a href="Kedarnath-Tour-Packages.php">Kedarnath</a></li>
                    <li><a href="Badrinath-Tour-Packages.php">Badrinath</a></li>
                    <li><a href="Char-Dham-Yatra-Tour-Packages.php">Char Dham Yatra</a></li>
                    <li><a href="Ramayana-Tour-Packages.php">Ramayana Yatra</a></li>
                    <li><a href="9-Devi-Tour-Packages.php">9 Devi Yatra</a></li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-inner">
            <p className="powered"> Created By <a href="https://namratauniversal.com/">Mr.Sonu</a>  All Rights are Reserved by Jingleholidaybazar</p>
            <ul className="social">
              <li><a href="https://m.facebook.com/jingleholidaybazar"><FaFacebook /></a></li>
              <li><a href="#"><FaInstagram /></a></li>
              <li><a href="#"><FaLinkedin /></a></li>
              <li><a href="#"><FaTwitter /></a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
