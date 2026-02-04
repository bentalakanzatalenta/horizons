
import React from 'react';

const Logo = ({ className }) => {
  return (
    <div className={`relative ${className}`}>
      <img 
        src="https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/db7d897fc0aa96dae254c43ea8058e1a.png" 
        alt="Betala Kanza Talenta Logo" 
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export default Logo;
