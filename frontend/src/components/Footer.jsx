import React from 'react';

function Footer() {
  return (
    <footer className="app-footer">
      StoreRate Web Application &copy; {new Date().getFullYear()} &middot; Java Spring Boot, React &amp; MySQL
    </footer>
  );
}

export default Footer;
