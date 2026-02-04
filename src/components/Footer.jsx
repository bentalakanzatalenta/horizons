import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-gradient-to-br from-orange-900 via-orange-800 to-amber-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-orange-900 font-bold text-lg">BKT</span>
              </div>
              <div>
                <div className="font-bold text-lg">Yayasan Bentala</div>
                <div className="text-sm text-orange-200">Kanza Talenta</div>
              </div>
            </div>
            <p className="text-orange-100 text-sm leading-relaxed">
              Berdedikasi untuk memberikan pendidikan berkualitas dan dukungan bagi anak-anak Indonesia.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <span className="font-semibold text-lg">Tautan Cepat</span>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="text-orange-100 hover:text-white transition-colors duration-200 text-sm">
                Beranda
              </Link>
              <Link to="/tentang-kami" className="text-orange-100 hover:text-white transition-colors duration-200 text-sm">
                Tentang Kami
              </Link>
              <Link to="/program" className="text-orange-100 hover:text-white transition-colors duration-200 text-sm">
                Program
              </Link>
              <Link to="/dampak-transparansi" className="text-orange-100 hover:text-white transition-colors duration-200 text-sm">
                Dampak & Transparansi
              </Link>
            </nav>
          </div>

          {/* Programs */}
          <div className="space-y-4">
            <span className="font-semibold text-lg">Program Kami</span>
            <nav className="flex flex-col space-y-2">
              <Link to="/program" className="text-orange-100 hover:text-white transition-colors duration-200 text-sm">
                Sekolah Syakila
              </Link>
              <Link to="/program" className="text-orange-100 hover:text-white transition-colors duration-200 text-sm">
                Bentala Foundation
              </Link>
              <Link to="/program" className="text-orange-100 hover:text-white transition-colors duration-200 text-sm">
                Syakila Institute
              </Link>
              <Link to="/program" className="text-orange-100 hover:text-white transition-colors duration-200 text-sm">
                Program Lainnya
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <span className="font-semibold text-lg">Hubungi Kami</span>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" />
                <span className="text-orange-100 text-sm">Yogyakarta, Indonesia</span>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" />
                <span className="text-orange-100 text-sm">bentalakanzatalenta.official@gmail.com
              </span>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" />
                <span className="text-orange-100 text-sm">+62 878 9180 9000</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-orange-700 mt-12 pt-8 text-center">
          <p className="text-orange-200 text-sm">
            © 2026 Yayasan Bentala Kanza Talenta. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;