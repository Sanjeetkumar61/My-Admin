 import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-400 text-center py-3 text-sm text-gray-700">
      © {new Date().getFullYear()} MyAdmin. All rights reserved.
    </footer>
  );
};

export default Footer;
