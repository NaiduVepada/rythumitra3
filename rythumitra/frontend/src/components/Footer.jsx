import React from 'react';

const Footer = () => (
  <footer className="footer-area">
    <div className="flex-center gap-1 mb-1">
      <span className="text-xl">🌿</span>
      <span className="font-bold text-primary" style={{ fontFamily: 'Outfit, sans-serif' }}>RythuMitra</span>
    </div>
    <p className="text-sm opacity-60">
      AI-Powered Smart Agriculture Platform for Telugu Farmers
    </p>
    <div className="mt-2 opacity-40 text-xs">
      © {new Date().getFullYear()} RythuMitra · Built with ❤️ for the farmers of India
    </div>
  </footer>
);

export default Footer;
