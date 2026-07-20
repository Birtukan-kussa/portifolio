import React from 'react';
import Image from 'next/image'; // ✅ Required import for Next.js Image

const Footer = () => {
  return (
    <footer className="footer border-t border-[#33353F] text-white py-8">
      <div className="container mx-auto px-12 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <span className="text-2xl font-bold">
          <Image
            src="/images/loo.png"  /* path to your image in public/images */
            alt="Logo"
            width={80}
            height={80}
            className="object-contain"
          />
        </span>
        <p className="text-slate-400 text-sm md:text-base">
          All Rights Are Reserved!
        </p>
      </div>
    </footer>
  );
};

export default Footer;
