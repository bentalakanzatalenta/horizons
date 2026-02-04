
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Users, BookOpen, Heart, DollarSign, FileText, CheckCircle } from 'lucide-react';

const ImpactPage = () => {
  const impacts = [
    { 
      icon: Users, 
      number: '500+', 
      label: 'Siswa Terdampak',
      description: 'Anak-anak yang mendapat akses pendidikan berkualitas'
    },
    { 
      icon: Award, 
      number: '200+', 
      label: 'Beasiswa Diberikan',
      description: 'Anak kurang mampu yang terbantu'
    },
    { 
      icon: BookOpen, 
      number: '50+', 
      label: 'Guru Terlatih',
      description: 'Pendidik yang mengikuti program pelatihan'
    },
    { 
      icon: Heart, 
      number: '95%', 
      label: 'Tingkat Kepuasan',
      description: 'Dari orang tua dan siswa'
    }
  ];

  const financialData = [
    { category: 'Pendidikan & Operasional Sekolah', percentage: 60, amount: 'Rp 1.200.000.000' },
    { category: 'Program Beasiswa', percentage: 25, amount: 'Rp 500.000.000' },
    { category: 'Pelatihan Guru', percentage: 10, amount: 'Rp 200.000.000' },
    { category: 'Operasional & Administrasi', percentage: 5, amount: 'Rp 100.000.000' }
  ];

  const testimonials = [
    {
      name: 'Ibu Siti Aminah',
      role: 'Orang Tua Siswa',
      text: 'Terima kasih kepada Yayasan Bentala Kanza Talenta. Anak saya yang dulunya tidak mampu sekolah, sekarang bisa belajar dengan baik dan berprestasi.',
      image: 'Happy Indonesian mother testimonial portrait'
    },
    {
      name: 'Ahmad Fauzi',
      role: 'Alumni Beasiswa',
      text: 'Program beasiswa ini mengubah hidup saya. Sekarang saya sudah lulus kuliah dan bisa membantu keluarga berkat pendidikan yang saya terima.',
      image: 'Successful young Indonesian graduate student smiling'
    },
    {
      name: 'Nur Hasanah, S.Pd',
      role: 'Guru Sekolah Syakila',
      text: 'Pelatihan yang diberikan oleh Syakila Institute sangat membantu saya meningkatkan kualitas mengajar dan memahami kebutuhan siswa dengan lebih baik.',
      image: 'Professional Indonesian female teacher with warm smile'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Dampak & Transparansi - Yayasan Bentala Kanza Talenta</title>
        <meta name="description" content="Lihat dampak nyata program Yayasan Bentala Kanza Talenta dan laporan transparansi keuangan kami dalam memberikan pendidikan berkualitas bagi anak-anak Indonesia." />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-orange-100 via-amber-50 to-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-900 mb-6">
                Dampak & Transparansi
              </h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Komitmen kami terhadap akuntabilitas dan dampak nyata bagi masyarakat
              </p>
            </motion.div>
          </div>
        </section>

        {/* Impact Statistics */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Dampak Nyata yang Kami Ciptakan
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Angka-angka yang menunjukkan dedikasi kami dalam memberikan pendidikan berkualitas
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {impacts.map((impact, index) => {
                const Icon = impact.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-2">
                      {impact.number}
                    </div>
                    <div className="text-lg font-semibold text-orange-900 mb-2">{impact.label}</div>
                    <p className="text-gray-600 text-sm">{impact.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Kisah Sukses Mereka
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Testimoni dari mereka yang merasakan langsung dampak program kami
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <img alt={testimonial.name} className="w-full h-72 object-cover" src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  <div className="p-8">
                    <div className="mb-4">
                      <div className="flex text-orange-500 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-gray-700 leading-relaxed mb-4 italic">"{testimonial.text}"</p>
                    </div>
                    <div className="border-t border-gray-200 pt-4">
                      <div className="font-bold text-orange-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Financial Transparency */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Transparansi Keuangan
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Laporan penggunaan dana tahun 2025 - Total: Rp 2.000.000.000
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 lg:p-12 shadow-xl">
                <div className="space-y-8">
                  {financialData.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-orange-900 text-lg">{item.category}</span>
                        <span className="text-orange-600 font-bold text-lg">{item.percentage}%</span>
                      </div>
                      <div className="relative h-4 bg-white rounded-full overflow-hidden shadow-inner">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="absolute h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
                        />
                      </div>
                      <div className="text-gray-600 text-sm">{item.amount}</div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 pt-8 border-t border-orange-200">
                  <div className="flex items-center justify-center space-x-2 text-green-700 mb-4">
                    <CheckCircle className="w-6 h-6" />
                    <span className="font-semibold text-lg">Diaudit Independen</span>
                  </div>
                  <p className="text-center text-gray-600">
                    Laporan keuangan kami diaudit oleh KAP terdaftar dan tersedia untuk umum
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Annual Reports */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Laporan Tahunan
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Akses laporan lengkap kegiatan dan keuangan kami
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {['2025', '2024', '2023'].map((year, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group cursor-pointer"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <FileText className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-orange-900 mb-3">Laporan {year}</h3>
                  <p className="text-gray-600 mb-6">Laporan lengkap program dan keuangan</p>
                  <div className="text-orange-600 font-semibold group-hover:text-orange-700">
                    Unduh Laporan →
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ImpactPage;
