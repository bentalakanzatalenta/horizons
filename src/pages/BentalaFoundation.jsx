import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Heart,
  Users,
  School,
  Stethoscope,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  FolderHeart as HandHeart,
  GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

import { useSiteContent } from '@/hooks/useSiteContent';

const BentalaFoundation = () => {
  const { toast } = useToast();
  const { getContent } = useSiteContent();
  const bentalaContent = getContent('bentala_content', {});

  const heroTitleText = bentalaContent.hero_title || "🌱 Program Bentala Foundation";
  const heroDescText = bentalaContent.hero_desc || "Kami hadir sebagai jembatan kebaikan, menghubungkan para dermawan dengan mereka yang membutuhkan. Melalui program terintegrasi di bidang pendidikan, sosial, dan kemanusiaan, kami bertekad membangun peradaban yang lebih bermartabat.";

  const handleSponsorClick = () => {
    toast({
      title: "🚧 Fitur Sponsorship Segera Hadir",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const programs = [
    {
      icon: Users,
      title: 'Bentala Sponsorship',
      subtitle: 'Program dukungan pendidikan dan tumbuh kembang anak',
      description: 'Menjamin masa depan anak-anak melalui akses pendidikan dan kebutuhan dasar yang layak.',
      points: [
        "Memberikan beasiswa penuh kepada anak-anak kurang mampu",
        "Mendukung akses pendidikan berkualitas untuk semua",
        "Membantu pengembangan potensi dan bakat anak",
        "Menyediakan perlengkapan sekolah",
        "Memastikan tidak ada anak yang tertinggal dari pendidikan"
      ],
      color: 'from-blue-500 to-cyan-500',
      emoji: '🔹'
    },
    {
      icon: School,
      title: 'Bentala Operations Support',
      subtitle: 'Dukungan operasional dan keberlanjutan sekolah',
      description: 'Memperkuat institusi pendidikan agar dapat memberikan layanan terbaik bagi siswa.',
      points: [
        "Membantu pembiayaan operasional unit Bentala",
        "Mendukung peningkatan kualitas fasilitas pendidikan",
        "Menyediakan sumber daya untuk pembelajaran yang lebih baik",
        "Membantu keberlanjutan program pendidikan jangka panjang",
      ],
      color: 'from-green-500 to-emerald-500',
      emoji: '🔹'
    },
    {
      icon: Stethoscope,
      title: 'Bentala Care',
      subtitle: 'Respon sosial, kemanusiaan, dan kebencanaan',
      description: 'Hadir di garda terdepan untuk membantu masyarakat dalam kondisi krisis dan bencana.',
      points: [
        "Memberikan bantuan darurat saat terjadi bencana alam",
        "Mendukung program kesehatan dan nutrisi masyarakat",
        "Merespons kebutuhan sosial kemanusiaan yang mendesak",
        "Membangun ketahanan komunitas dalam menghadapi krisis",
        "Memberikan harapan dan dukungan kepada yang membutuhkan"
      ],
      color: 'from-rose-500 to-pink-500',
      emoji: '🔹'
    }
  ];

  const impactStats = [
    { number: '150+', label: 'Anak Disponsori', icon: Users },
    { number: '95%', label: 'Tingkat Kelulusan', icon: TrendingUp },
    { number: '200+', label: 'Sponsor Aktif', icon: HandHeart },
    { number: '5 Tahun', label: 'Pengalaman', icon: GraduationCap }
  ];

  const sponsorshipTiers = [
    {
      name: 'Paket Harapan',
      amount: 'Rp 650.000',
      period: 'per bulan',
      features: [
        'Dukungan pendidikan untuk 1 anak',
        'Laporan perkembangan per semesester',
      ]
    },
    {
      name: 'Paket Impian',
      amount: 'Rp 1.000.000',
      period: 'per bulan',
      features: [
        'Dukungan pendidikan untuk 2 anak',
        'Laporan perkembangan per semester'
      ],
      highlighted: true
    },
    {
      name: 'Custome Donation',
      amount: 'Tak Terhingga',
      period: 'per bulan',
      features: [
        'Penyaluran donasi bisa disesuaikan dengan keinginan'
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>🌱 Program Bentala Foundation - Yayasan Bentala Kanza Talenta</title>
        <meta name="description" content="Unit Sosial & Kemanusiaan Yayasan Bentala Kanza Talenta. Berfokus pada Sponsorship, Bentala Operations Support, dan Bentala Care untuk kesejahteraan masyarakat." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-orange-100 via-amber-50 to-orange-50 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-orange-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center space-x-2 bg-orange-200/50 px-4 py-2 rounded-full mb-6">
                  <Heart className="w-5 h-5 text-orange-700" />
                  <span className="text-orange-900 font-semibold text-sm">Unit Sosial & Kemanusiaan</span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-900 mb-6 leading-tight">
                  {heroTitleText}
                </h1>
                <h2 className="text-2xl font-medium text-orange-800 mb-6">
                  Yayasan Bentala Kanza Talenta
                </h2>

                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  {heroDescText}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={handleSponsorClick}
                    className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    Dukung Program Kami
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Link to="/program">
                    <Button
                      variant="outline"
                      className="border-2 border-orange-600 text-orange-900 hover:bg-orange-50 px-8 py-6 text-lg w-full sm:w-auto"
                    >
                      Lihat Program Lain
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <img
                  alt="Anak-anak yang mendapat dukungan dari Bentala Foundation"
                  className="rounded-3xl shadow-2xl w-full h-[400px] lg:h-[500px] object-cover"
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c"
                />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-orange-900">150+</p>
                      <p className="text-gray-600">Penerima Manfaat</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-12 bg-white relative z-10 -mt-10 mx-4 rounded-3xl shadow-lg max-w-7xl lg:mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</p>
                  <p className="text-gray-600 text-sm font-medium uppercase tracking-wide">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Main Programs Section (Restored Card Layout) */}
        <section className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Pilar Program Utama
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Tiga fokus utama kami dalam menebar manfaat untuk umat
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {programs.map((program, index) => {
                const Icon = program.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="flex flex-col h-full bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
                  >
                    <div className={`h-3 bg-gradient-to-r ${program.color}`}></div>
                    <div className="p-8 flex-grow flex flex-col">
                      <div className="flex items-center justify-between mb-6">
                        <div className={`w-14 h-14 bg-gradient-to-br ${program.color} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <span className="text-2xl">{program.emoji}</span>
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.title}</h3>
                      <p className="text-orange-600 font-medium text-sm mb-4">
                        {program.subtitle}
                      </p>

                      <div className="mt-4 mb-6">
                        <ul className="space-y-3">
                          {program.points.map((point, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 text-${program.color.split('-')[1]}-500 opacity-80`} />
                              <span className="text-gray-600 text-sm leading-relaxed">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-auto pt-6 border-t border-gray-100">
                        <Button variant="ghost" className="w-full justify-between group-hover:text-orange-600 hover:bg-orange-50">
                          Pelajari Detail <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sponsorship Tiers Section */}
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
                Paket Donasi Rutin
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Pilih paket kontribusi bulanan untuk keberlanjutan program
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {sponsorshipTiers.map((tier, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`rounded-3xl p-8 flex flex-col ${tier.highlighted
                      ? 'bg-gradient-to-br from-orange-600 to-amber-600 text-white shadow-2xl scale-105 border-none z-10'
                      : 'bg-white shadow-xl border border-orange-100'
                    } hover:shadow-2xl transition-all duration-300 relative`}
                >
                  {tier.highlighted && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <span className="bg-white text-orange-600 px-6 py-2 rounded-full text-sm font-bold shadow-md uppercase tracking-wide">
                        Paling Diminati
                      </span>
                    </div>
                  )}

                  <div className="mb-6 text-center">
                    <h3 className={`text-2xl font-bold mb-2 ${tier.highlighted ? 'text-white' : 'text-orange-900'}`}>
                      {tier.name}
                    </h3>
                    <div className="flex items-center justify-center mb-1">
                      <span className={`text-3xl font-bold ${tier.highlighted ? 'text-white' : 'text-gray-900'}`}>
                        {tier.amount}
                      </span>
                    </div>
                    <span className={`text-sm ${tier.highlighted ? 'text-orange-100' : 'text-gray-500'}`}>
                      {tier.period}
                    </span>
                  </div>

                  <div className="space-y-4 mb-8 flex-grow">
                    {tier.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${tier.highlighted ? 'text-orange-200' : 'text-orange-500'
                          }`} />
                        <span className={`text-sm ${tier.highlighted ? 'text-orange-50' : 'text-gray-600'}`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={handleSponsorClick}
                    className={`w-full py-6 text-lg font-bold shadow-lg ${tier.highlighted
                        ? 'bg-white text-orange-700 hover:bg-orange-50'
                        : 'bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:from-orange-700 hover:to-amber-700'
                      }`}
                  >
                    Pilih Paket Ini
                  </Button>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-4">Ingin berdonasi dengan nominal lain atau untuk program khusus?</p>
              <Button variant="outline" className="border-orange-500 text-orange-700 hover:bg-orange-50">
                Hubungi Layanan Donatur
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-orange-600 to-amber-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Jadilah Jembatan Kebaikan
              </h2>
              <p className="text-xl text-orange-100 mb-8 leading-relaxed">
                Bergabunglah bersama kami untuk mewujudkan senyum di wajah mereka. Sekecil apapun bantuan Anda, sangat berarti bagi masa depan mereka.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleSponsorClick}
                  className="bg-white text-orange-900 hover:bg-orange-50 px-8 py-6 text-lg shadow-xl"
                >
                  Mulai Berdonasi
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Link to="/kontak-bergabung">
                  <Button
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg w-full sm:w-auto"
                  >
                    Pelajari Lebih Lanjut
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BentalaFoundation;