import React from 'react';
import { SectionId } from '../types';

const Footer: React.FC = () => {
  return (
    <footer id={SectionId.CONTACT} className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="text-xl font-bold text-white mb-2">4w4n.com studio</p>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} Open Cloud Services. All rights reserved.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          <a href="/policies/terms/index.html" className="text-gray-400 hover:text-white transition-colors text-sm">
            Terms &amp; Conditions
          </a>
          <a href="/policies/privacy/index.html" className="text-gray-400 hover:text-white transition-colors text-sm">
            Privacy Policy
          </a>
          <a href="/policies/refunds/index.html" className="text-gray-400 hover:text-white transition-colors text-sm">
            Refund Policy
          </a>
          <a href="/policies/shipping/index.html" className="text-gray-400 hover:text-white transition-colors text-sm">
            Shipping Policy
          </a>
          <a href="mailto:support@4w4n.com" className="text-gray-400 hover:text-white transition-colors text-sm">
            support@4w4n.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;