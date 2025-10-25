import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#172337] text-gray-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wide">About</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Flipkart Stories</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Press</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Corporate Information</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wide">Help</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Payments</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Shipping</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Cancellation & Returns</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Report Infringement</Link></li>
            </ul>
          </div>

          {/* Policy */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wide">Policy</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Return Policy</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Terms Of Use</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Security</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Privacy</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Sitemap</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">EPR Compliance</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wide">Social</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Facebook</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Twitter</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">YouTube</Link></li>
            </ul>

            <div className="mt-6">
              <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wide">Mail Us</h3>
              <p className="text-sm leading-relaxed">
                Flipkart Internet Private Limited,<br />
                Buildings Alyssa, Begonia &<br />
                Clove Embassy Tech Village,<br />
                Outer Ring Road, Devarabeesanahalli Village,<br />
                Bengaluru, 560103,<br />
                Karnataka, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <span className="text-white font-bold text-lg italic">Flipkart</span>
          </div>
          <p className="text-gray-400">© 2007-2025 Flipkart.com</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/payment-method.svg" alt="Payment Methods" className="h-5" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;