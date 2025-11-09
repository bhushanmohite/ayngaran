import ayngaranWhiteLogo from '../../../assets/images/ayngaran-white-logo.png';
import WhatsApp from '../WhatsApp/WhatsApp';

function Footer() {
  return (
    <footer className="bg-brand-blue py-12 lg:py-16 text-white">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 mb-8 lg:mb-12">
          {/* Company Info Section */}
          <div className="w-full lg:w-[38%] pr-4">
            <div className="flex items-center mb-4">
              <img
                src={ayngaranWhiteLogo}
                alt="Ayngaran Employment Agency"
                width="227"
              />
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Best affordable maid agency in Singapore. We stand for simplicity,
              clarity, and total transparency.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/share/17JN96Nz6K/?mibextid=wwXIfr"
                target="_blank"
                className="text-white hover:text-gray-300 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/citambaramso?igsh=NTc4MTIwNjQ2YQ=="
                target="_blank"
                className="text-white hover:text-gray-300 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <WhatsApp />
            </div>
          </div>

          <div className="flex flex-col md:flex-row lg:flex-row gap-8 lg:gap-16 w-full lg:w-[62%]">
            {/* Quick Links Section */}
            <div className="w-full lg:w-[33%]">
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="/about-us"
                    className="hover:text-gray-300 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    className="hover:text-gray-300 transition-colors"
                  >
                    Our Services
                  </a>
                </li>
                <li>
                  <a
                    href="/faq"
                    className="hover:text-gray-300 transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="/contact-us"
                    className="hover:text-gray-300 transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Services Section */}
            <div className="w-full lg:w-[33%]">
              <h3 className="font-semibold text-lg mb-4">Our Services</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="/services"
                    className="hover:text-gray-300 transition-colors"
                  >
                    Find a Maid
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    className="hover:text-gray-300 transition-colors"
                  >
                    Pre Employment Training
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    className="hover:text-gray-300 transition-colors"
                  >
                    Work Permit Renewal
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    className="hover:text-gray-300 transition-colors"
                  >
                    Insurance
                  </a>
                </li>
              </ul>
            </div>

            {/* Get in Touch Section */}
            <div className="w-full lg:w-[33%]">
              <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p>109A, Rowell Road,</p>
                  <p>Singapore-208033</p>
                </div>
                <div>
                  <a
                    href="tel:+6597552355"
                    className="hover:text-gray-300 transition-colors"
                  >
                    +65 9755 2355
                  </a>
                </div>
                <div>
                  <a
                    href="mailto:ayngaran.ea@gmail.com"
                    className="hover:text-gray-300 transition-colors"
                  >
                    ayngaran.ea@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-blue-900 pt-8 flex flex-col md:flex-row justify-between text-sm">
          <div className="flex flex-col mb-4 md:mb-0">
            <div className="pb-1">UEN No: 202520113D</div>
            <div>EA License No: 25C2955</div>
          </div>
          <div className="flex flex-col md:text-right">
            <div className="pb-1">
              Copyright © {new Date().getFullYear()} All Rights Reserved.
            </div>
            <div>Site Credits: Bhushan Mohite</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
