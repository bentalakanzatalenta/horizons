
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Compass,
  TrendingUp,
  Heart,
  School,
  User,
  ShieldCheck,
  Scale,
  RefreshCw,
  Users,
  ClipboardList,
  UserPlus,
  Presentation,
  Building2,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Baby,
  Home,
  Briefcase,
  HeartHandshake,
  Activity,
  Award,
  Network,
  Brain
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

import { useSiteContent } from '@/hooks/useSiteContent';

const KanzaTrainingCenter = () => {
  const { toast } = useToast();
  const { getContent } = useSiteContent();
  const kanzaContent = getContent('kanza_content', {});

  const heroTitleText = kanzaContent.hero_title;
  const heroDescText = kanzaContent.hero_desc || "Kanza Talenta Center merupakan pusat identifikasi, pendampingan, dan pengembangan potensi, bakat, dan talenta berbasis pendekatan fitrah, psikologi perkembangan, dan kesehatan mental.";

  const handleActionClick = (actionName) => {
    toast({
      title: actionName || "Permintaan Diproses",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const serviceFocus = [
    {
      icon: Compass,
      title: "Identifikasi Potensi & Bakat",
      description: "Menemukan kekuatan unik setiap individu melalui asesmen mendalam."
    },
    {
      icon: TrendingUp,
      title: "Pendampingan Pengembangan",
      description: "Memfasilitasi pertumbuhan talenta dengan roadmap yang terarah."
    },
    {
      icon: Heart,
      title: "Kesehatan Mental & Kesadaran Diri",
      description: "Membangun pondasi psikologis yang kuat untuk aktualisasi diri."
    },
    {
      icon: School,
      title: "Kapasitas Pendidik",
      description: "Meningkatkan kompetensi guru dalam mendampingi siswa secara holistik."
    }
  ];

  const approaches = [
    {
      title: "Berbasis Fitrah",
      description: "Pendekatan yang mengembalikan manusia pada sifat aslinya yang baik dan potensial."
    },
    {
      title: "Non-labeling",
      description: "Menghindari stigma negatif, fokus pada pemahaman perilaku dan kebutuhan."
    },
    {
      title: "Asesmen Etis",
      description: "Proses evaluasi yang menghargai privasi, konteks, dan keunikan individu."
    },
    {
      title: "Berkelanjutan",
      description: "Pendampingan jangka panjang, bukan sekadar solusi instan sesaat."
    },
    {
      title: "Kolaboratif",
      description: "Melibatkan orang tua dan pendidik sebagai mitra utama pertumbuhan."
    }
  ];

  const services = [
    {
      icon: ClipboardList,
      title: "Asesmen Potensi & Bakat",
      description: "Pemetaan lengkap potensi kognitif, kepribadian, dan minat untuk mengenali diri lebih dalam.",
      target: "Anak, Remaja, Dewasa",
      btnText: "Lihat Detail"
    },
    {
      icon: Compass,
      title: "Pendampingan Talenta",
      description: "Sesi one-on-one untuk merancang strategi pengembangan diri dan pencapaian tujuan hidup.",
      target: "Personal & Profesional",
      btnText: "Lihat Detail"
    },
    {
      icon: Users,
      title: "Konsultasi Keluarga",
      description: "Bimbingan pengasuhan berbasis potensi untuk menciptakan lingkungan tumbuh yang sehat.",
      target: "Orang Tua & Pasangan",
      btnText: "Lihat Detail"
    },
    {
      icon: UserPlus,
      title: "Program Remaja",
      description: "Pendampingan khusus masa transisi menuju dewasa: penjurusan studi, karier, dan peran hidup.",
      target: "Pelajar & Mahasiswa",
      btnText: "Lihat Detail"
    },
    {
      icon: Presentation,
      title: "Training Pendidik",
      description: "Pelatihan manajemen kelas, pendekatan fitrah, dan skill konseling dasar bagi guru.",
      target: "Guru & Pengajar",
      btnText: "Daftar Training"
    },
    {
      icon: Building2,
      title: "Konsultasi Lembaga",
      description: "Perancangan sistem pendidikan ramah anak dan pengembangan budaya sekolah positif.",
      target: "Sekolah & Institusi",
      btnText: "Hubungi Kami"
    }
  ];

  const targets = [
    {
      icon: Baby,
      title: "Anak & Remaja",
      description: "Masa eksplorasi dan pembentukan identitas diri."
    },
    {
      icon: Home,
      title: "Orang Tua & Keluarga",
      description: "Pondasi utama ekosistem pendukung pertumbuhan."
    },
    {
      icon: GraduationCap,
      title: "Mahasiswa & Dewasa",
      description: "Fase pemantapan karier dan kontribusi sosial."
    },
    {
      icon: Briefcase,
      title: "Pendidik & Lembaga",
      description: "Fasilitator pembelajaran dan lingkungan pendidikan."
    }
  ];

  const benefits = [
    {
      icon: HeartHandshake,
      title: "Pendekatan Manusiawi",
      description: "Kami memanusiakan hubungan, mengutamakan empati dan pemahaman mendalam dalam setiap interaksi."
    },
    {
      icon: Activity,
      title: "Berorientasi Proses",
      description: "Menghargai setiap langkah kecil kemajuan, fokus pada pertumbuhan jangka panjang yang berkelanjutan."
    },
    {
      icon: Award,
      title: "Mendukung Pendidik",
      description: "Memberikan dukungan nyata bagi guru dan orang tua sebagai garda terdepan pendidikan."
    },
    {
      icon: Network,
      title: "Terintegrasi Ekosistem",
      description: "Terhubung langsung dengan unit pendidikan lain di Yayasan Bentala Kanza Talenta."
    }
  ];

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Kanza Talenta Center - Pengembangan Potensi & Kesehatan Mental | Yayasan Bentala</title>
        <meta name="description" content="Pusat identifikasi, pendampingan, dan pengembangan potensi berbasis fitrah. Layanan asesmen bakat, konseling, dan pelatihan untuk individu, keluarga, dan pendidik." />
      </Helmet>

      <div className="min-h-screen bg-stone-50 font-sans">

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1687600154329-150952c73169"
              alt="Mentoring session"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-orange-950/90 via-amber-900/80 to-transparent mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/10">
                <Brain className="w-5 h-5 text-orange-200" />
                <span className="text-orange-50 font-medium text-sm tracking-wide">Pusat Pengembangan Potensi</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                {heroTitleText ? heroTitleText : (
                  <>
                    Temukan Potensi, <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 to-amber-200">
                      Perkuat Peran Pendidik
                    </span>
                  </>
                )}
              </h1>

              <p className="text-lg md:text-xl text-orange-50 mb-10 leading-relaxed font-light">
                {heroDescText}
              </p>

              <div className="flex flex-col sm:flex-row gap-5">
                <Button
                  onClick={() => handleActionClick("Kenali Potensi")}
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-6 rounded-full shadow-xl transition-all hover:scale-105 border-0"
                >
                  Kenali Potensi
                </Button>
                <Button
                  onClick={() => handleActionClick("Info Training Pendidik")}
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6 rounded-full transition-all"
                >
                  Ikuti Training Pendidik
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Tentang Kanza Talenta Center */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="absolute -top-4 -left-4 w-full h-full bg-orange-100 rounded-3xl transform -rotate-3"></div>
                <div className="relative bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-orange-50">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-6 text-white">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Mitra Tumbuh Kembang</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Kami percaya bahwa setiap individu lahir dengan fitrah yang baik dan potensi yang unik. Tugas pendidikan adalah menumbuhkan benih-benih kebaikan tersebut.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Kanza Talenta Center hadir untuk mendampingi proses tersebut dengan pendekatan yang ilmiah namun tetap menyentuh sisi kemanusiaan.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <span className="text-orange-600 font-semibold tracking-wider uppercase text-sm">Tentang Kami</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Unit Pengembangan Potensi <br />Yayasan Bentala Kanza Talenta
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Sebagai unit layanan profesional, Kanza Talenta Center berdedikasi pada pengembangan sumber daya manusia melalui integrasi psikologi, pendidikan, dan nilai-nilai fitrah.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Kami berkomitmen menghadirkan layanan yang inklusif, ramah, dan memberdayakan, baik bagi individu yang ingin bertumbuh maupun lembaga yang ingin meningkatkan kualitas SDM-nya.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Fokus Layanan */}
        <section className="py-20 bg-orange-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Fokus Layanan Utama</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Empat pilar utama layanan kami untuk mendukung pertumbuhan holistik</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {serviceFocus.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -10 }}
                    className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-orange-500"
                  >
                    <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6 text-orange-600">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pendekatan */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-12 text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pendekatan Kami</h2>
              <p className="text-gray-600">Metodologi yang kami gunakan menjamin proses yang aman dan efektif</p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" // Adjusted grid for 5 items
            >
              {approaches.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  className="flex items-start p-6 rounded-xl bg-gradient-to-br from-stone-50 to-white border border-stone-200 hover:border-orange-300 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-600 text-white rounded-lg flex items-center justify-center font-bold mr-4 shadow-md">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Layanan Catalog */}
        <section className="py-20 bg-stone-900 text-stone-50 relative overflow-hidden">
          {/* Background Image Overlay */}
          <div className="absolute inset-0 z-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1681745207024-42f0dfbcedd5"
              alt="Services background"
              className="w-full h-full object-cover grayscale"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <span className="text-orange-400 font-bold tracking-wider uppercase text-sm">Katalog Layanan</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-6">Program & Layanan Profesional</h2>
              <p className="text-stone-300 max-w-2xl mx-auto">
                Solusi komprehensif untuk kebutuhan pengembangan diri, keluarga, dan institusi pendidikan.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-stone-800/80 backdrop-blur-sm rounded-2xl p-8 border border-stone-700 hover:border-orange-500/50 transition-all duration-300 flex flex-col"
                  >
                    <div className="w-12 h-12 bg-orange-600/20 rounded-xl flex items-center justify-center mb-6 border border-orange-500/30">
                      <Icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-stone-300 text-sm leading-relaxed mb-6 flex-grow">
                      {service.description}
                    </p>
                    <div className="mb-6 pt-4 border-t border-stone-700">
                      <p className="text-xs text-orange-300 uppercase tracking-wider font-semibold mb-1">Sasaran Peserta</p>
                      <p className="text-sm text-white">{service.target}</p>
                    </div>
                    <div className="flex gap-3 mt-auto">
                      <Button
                        onClick={() => handleActionClick(`Detail: ${service.title}`)}
                        variant="outline"
                        className="flex-1 border-stone-600 text-stone-200 hover:bg-stone-700 hover:text-white"
                      >
                        Detail
                      </Button>
                      <Button
                        onClick={() => handleActionClick(`Daftar: ${service.title}`)}
                        className="flex-1 bg-orange-600 hover:bg-orange-700 text-white border-0"
                      >
                        {service.btnText === "Daftar" ? "Daftar" : "Daftar"}
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sasaran Layanan */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Siapa yang Kami Layani?</h2>
              <p className="text-gray-600">Layanan kami dirancang inklusif untuk berbagai tahapan usia dan peran</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {targets.map((target, index) => {
                const Icon = target.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="flex flex-col items-center text-center p-6 rounded-2xl bg-orange-50/50 border border-orange-100"
                  >
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-md text-orange-600">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{target.title}</h3>
                    <p className="text-sm text-gray-600">{target.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-gradient-to-b from-white to-stone-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <img
                  src="https://images.unsplash.com/photo-1675270714610-11a5cadcc7b3"
                  alt="Counseling session"
                  className="rounded-3xl shadow-2xl w-full object-cover h-[500px]"
                />
              </motion.div>

              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    Mengapa Memilih <span className="text-orange-600">Kanza Talenta Center?</span>
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Komitmen kami adalah memberikan layanan terbaik yang tidak hanya menyelesaikan masalah sesaat, tetapi membangun kapasitas jangka panjang.
                  </p>
                </motion.div>

                <div className="space-y-6">
                  {benefits.map((benefit, index) => {
                    const Icon = benefit.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
                      >
                        <div className="flex-shrink-0 mr-4">
                          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                            <Icon className="w-5 h-5" />
                          </div>
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 mb-1">{benefit.title}</h3>
                          <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-amber-600"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight"
            >
              "Setiap individu memiliki potensi unik. Pendidik yang tepat membantu potensi itu bertumbuh dengan sehat."
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                onClick={() => handleActionClick("Mulai Konsultasi")}
                size="lg"
                className="bg-white text-orange-900 hover:bg-orange-50 text-lg px-8 py-6 rounded-full font-bold shadow-xl"
              >
                Mulai Konsultasi
              </Button>
              <Button
                onClick={() => handleActionClick("Ikuti Training")}
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full font-bold"
              >
                Ikuti Training
              </Button>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
};

export default KanzaTrainingCenter;
