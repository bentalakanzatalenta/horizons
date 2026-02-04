
import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const navItems = [{
    name: 'Beranda',
    path: '/'
  }, {
    name: 'Tentang Kami',
    path: '/tentang-kami'
  }, {
    name: 'Program',
    path: '/program',
    hasDropdown: true,
    dropdownKey: 'program',
    subItems: [{
      name: 'Sekolah Syakila',
      path: '/sekolah-syakila'
    }, {
      name: 'Bentala Foundation',
      path: '/bentala-foundation'
    }, {
      name: 'Syakila Institute',
      path: '/syakila-institute'
    }, {
      name: 'Kanza Training Center',
      path: '/kanza-training-center'
    }]
  }, {
    name: 'Tata Kelola',
    path: '/tata-kelola',
    hasDropdown: true,
    dropdownKey: 'tata-kelola',
    subItems: [{
      name: 'Laporan Keuangan',
      path: '/financial-report'
    }, {
      name: 'Legal Formal',
      path: '/legal'
    }, {
      name: 'Annual Report',
      path: '/annual-report'
    }]
  }, {
    name: 'Kontak & Bergabung',
    path: '/contact-join'
  }];

  const isActive = path => location.pathname === path || path !== '/' && location.pathname.startsWith(path);
  const isAdminActive = location.pathname.startsWith('/admin');

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDropdownEnter = key => {
    setActiveDropdown(key);
  };
  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  return <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <img src="https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/syakila-logo-9-4M0uv.png" alt="Bentala Kanza Talenta Logo" className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1" ref={dropdownRef}>
            {navItems.map(item => item.hasDropdown ? <div key={item.dropdownKey} className="relative" onMouseEnter={() => handleDropdownEnter(item.dropdownKey)} onMouseLeave={handleDropdownLeave}>
                  <button onClick={() => setActiveDropdown(activeDropdown === item.dropdownKey ? null : item.dropdownKey)} className={`flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(item.path) ? 'bg-orange-100 text-orange-900' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'}`}>
                    <span>{item.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.dropdownKey ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === item.dropdownKey && <motion.div initial={{
                opacity: 0,
                y: -10
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0,
                y: -10
              }} transition={{
                duration: 0.2
              }} className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-orange-100 overflow-hidden">
                        <div className="py-2">
                          <Link to={item.path} onClick={() => setActiveDropdown(null)} className={`block px-4 py-3 text-sm font-medium transition-all duration-200 ${location.pathname === item.path ? 'bg-orange-100 text-orange-900' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'}`}>
                            {`Semua ${item.name}`}
                          </Link>
                          <div className="border-t border-orange-100 my-2"></div>
                          {item.subItems.map(subItem => <Link key={subItem.path} to={subItem.path} onClick={() => setActiveDropdown(null)} className={`block px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive(subItem.path) ? 'bg-orange-100 text-orange-900' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'}`}>
                              {subItem.name}
                            </Link>)}
                        </div>
                      </motion.div>}
                  </AnimatePresence>
                </div> : <Link key={item.path} to={item.path} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(item.path) ? 'bg-orange-100 text-orange-900' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'}`}>
                  {item.name}
                </Link>)}
                
                {/* Admin Link - Desktop */}
                <div className="pl-2 ml-2 border-l border-gray-200">
                  <Link 
                    to="/admin/login" 
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1 ${isAdminActive ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                    title="Login Admin"
                  >
                    <Lock className="w-4 h-4" />
                    <span className="hidden xl:inline">Admin</span>
                  </Link>
                </div>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="lg:hidden text-orange-900" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} transition={{
        duration: 0.3
      }} className="lg:hidden bg-white border-t border-orange-100 overflow-hidden">
            <div className="px-4 py-4 space-y-2">
              {navItems.map(item => item.hasDropdown ? <div key={item.dropdownKey}>
                    <button onClick={() => setMobileActiveDropdown(mobileActiveDropdown === item.dropdownKey ? null : item.dropdownKey)} className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(item.path) ? 'bg-orange-100 text-orange-900' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'}`}>
                      <span>{item.name}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileActiveDropdown === item.dropdownKey ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {mobileActiveDropdown === item.dropdownKey && <motion.div initial={{
                opacity: 0,
                height: 0
              }} animate={{
                opacity: 1,
                height: 'auto'
              }} exit={{
                opacity: 0,
                height: 0
              }} transition={{
                duration: 0.2
              }} className="ml-4 mt-2 space-y-2 overflow-hidden">
                          <Link to={item.path} onClick={() => {
                  setIsOpen(false);
                  setMobileActiveDropdown(null);
                }} className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${location.pathname === item.path ? 'bg-orange-100 text-orange-900' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'}`}>
                            {`Semua ${item.name}`}
                          </Link>
                          {item.subItems.map(subItem => <Link key={subItem.path} to={subItem.path} onClick={() => {
                  setIsOpen(false);
                  setMobileActiveDropdown(null);
                }} className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(subItem.path) ? 'bg-orange-100 text-orange-900' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'}`}>
                              {subItem.name}
                            </Link>)}
                        </motion.div>}
                    </AnimatePresence>
                  </div> : <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)} className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(item.path) ? 'bg-orange-100 text-orange-900' : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'}`}>
                    {item.name}
                  </Link>)}
                  
                  {/* Admin Link - Mobile */}
                  <div className="pt-2 mt-2 border-t border-gray-100">
                    <Link 
                      to="/admin/login" 
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isAdminActive ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
                    >
                      <Lock className="w-4 h-4" />
                      <span>Masuk sebagai Admin</span>
                    </Link>
                  </div>
            </div>
          </motion.div>}
      </AnimatePresence>
    </nav>;
};
export default Navigation;
