import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
  FaShoppingCart,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#254d4d] text-white mt-12">
      <div className="container-custom py-12 grid gap-8 md:grid-cols-4">
        <div data-aos="fade-up">
          <a
            href="#"
            className="text-xl font-header font-bold flex items-center gap-2"
          >
            <FaShoppingCart className="text-xl" />
            Fugo.shop
          </a>
          <p className="text-extra-light opacity-80 mt-4">
            Join us in transforming your living spaces with furniture that
            blends elegance and practicality seamlessly.
          </p>
          <ul className="flex gap-4 mt-4" data-aos="fade-right">
            <li>
              <a href="#" aria-label="Facebook" className="hover:text-gray-300">
                <FaFacebookF size={20} />
              </a>
            </li>
            <li>
              <a href="#" aria-label="Twitter" className="hover:text-gray-300">
                <FaTwitter size={20} />
              </a>
            </li>
            <li>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-gray-300"
              >
                <FaInstagram size={20} />
              </a>
            </li>
            <li>
              <a
                href="#"
                aria-label="Pinterest"
                className="hover:text-gray-300"
              >
                <FaPinterestP size={20} />
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div data-aos="fade-up" data-aos-delay="200">
          <h4 className="font-medium">Services</h4>
          <ul className="mt-4 space-y-2 text-extra-light opacity-80">
            <li>
              <a href="#">Contact Us</a>
            </li>
            <li>
              <a href="#">Press</a>
            </li>
            <li>
              <a href="#">Payrol</a>
            </li>
            <li>
              <a href="#">Library</a>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div data-aos="fade-up" data-aos-delay="400">
          <h4 className="font-medium">Resources</h4>
          <ul className="mt-4 space-y-2 text-extra-light opacity-80">
            <li>
              <a href="#">Pricing</a>
            </li>
            <li>
              <a href="#">FAQs</a>
            </li>
            <li>
              <a href="#">Contact Support</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div data-aos="fade-up" data-aos-delay="600">
          <h4 className="font-medium">Support</h4>
          <ul className="mt-4 space-y-2 text-extra-light opacity-80">
            <li>
              <a href="#">Contact</a>
            </li>
            <li>
              <a href="#">Affiliates</a>
            </li>
            <li>
              <a href="#">Sitemap</a>
            </li>
            <li>
              <a href="#">Security</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div
        className="text-center text-extra-light opacity-80 py-4"
        data-aos="fade-up"
      >
        <p>© {new Date().getFullYear()} FredTech.AI. All rights reserved.</p>
      </div>
    </footer>
  );
}
