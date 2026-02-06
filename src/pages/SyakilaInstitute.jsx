
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Laptop,
  Brain,
  Target,
  Users,
  ArrowRight,
  BookOpen,
  CheckCircle,
  Lightbulb,
  Briefcase,
  UserCheck,
  Heart,
  Globe,
  MonitorPlay,
  MessageCircle,
  Shield,
  Clock,
  Video,
  GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

import { useSiteContent } from '@/hooks/useSiteContent';

const SyakilaInstitute = () => {
  const { toast } = useToast();
  const { getContent } = useSiteContent();
  const syakilaInstitute = getContent('syakila_institute_content', {});

  const heroTitleText = syakilaInstitute.hero_title;
  const heroDescText = syakilaInstitute.hero_desc || "Syakila Institute merupakan cikal bakal institute yang menyelenggarakan kelas-kelas daring yang berfokus pada pengembangan hard skill dan soft skill. Pembelajaran dirancang aplikatif, relevan dengan kehidupan nyata, serta mendukung pengembangan manusia berbasis fitrah, kesadaran diri, dan keberlanjutan.";
  const aboutDescText = syakilaInstitute.about_desc;

  const handleEnrollClick = (courseName) => {
    toast({
      title: courseName ? `Daftar: ${courseName}` : "Pendaftaran Kelas",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const learningApproaches = [
    {
      icon: Briefcase,
      title: "Berbasis Praktik",
      description: "Materi dirancang dengan studi kasus nyata untuk penerapan langsung."
    },
    {
      icon: UserCheck,
      title: "Refleksi Diri",
      description: "Mendorong pengembangan kesadaran diri yang mendalam."
    },
    {
      icon: Target,
      title: "Tugas Aplikatif",
      description: "Penugasan yang relevan dengan tantangan dunia kerja dan kehidupan."
    },
    {
      icon: Shield,
      title: "Lingkungan Inklusif",
      description: "Ruang belajar yang aman, suportif, dan menghargai keragaman."
    },
    {
      icon: Globe,
      title: "Fleksibel",
      description: "Sistem pembelajaran daring yang dapat diakses dari mana saja."
    }
  ];

  const classCatalog = {
    hardSkill: [
      {
        title: "Penulisan Akademik & Publikasi",
        description: "Teknik menulis karya ilmiah terstruktur dan strategi publikasi jurnal.",
        format: "Online Course",
        level: "Intermediate"
      },
      {
        title: "Riset & Metodologi Penelitian",
        description: "Penguasaan metode penelitian kualitatif dan kuantitatif yang valid.",
        format: "Live Workshop",
        level: "Advanced"
      },
      {
        title: "Digital Skill & Produktivitas",
        description: "Optimasi tools digital untuk meningkatkan efisiensi kerja.",
        format: "Video on Demand",
        level: "Beginner"
      },
      {
        title: "Keterampilan Profesional Industri",
        description: "Skill teknis spesifik sesuai kebutuhan industri terkini.",
        format: "Bootcamp",
        level: "All Levels"
      }
    ],
    softSkill: [
      {
        title: "Komunikasi Efektif & Public Speaking",
        description: "Seni berbicara di depan umum dan menyampaikan ide dengan persuasif.",
        format: "Live Coaching",
        level: "All Levels"
      },
      {
        title: "Manajemen Emosi & Mental Health",
        description: "Strategi mengelola stres dan menjaga kesehatan mental di tempat kerja.",
        format: "Webinar Series",
        level: "Beginner"
      },
      {
        title: "Leadership & Self Development",
        description: "Membangun jiwa kepemimpinan dan karakter yang kuat.",
        format: "Online Course",
        level: "Intermediate"
      },
      {
        title: "Problem Solving & Decision Making",
        description: "Teknik berpikir kritis untuk mengambil keputusan yang tepat.",
        format: "Workshop",
        level: "Advanced"
      }
    ],
    lifeSkill: [
      {
        title: "Kesadaran Diri & Perencanaan Hidup",
        description: "Mengenali potensi diri dan merancang peta jalan kehidupan.",
        format: "Mentoring",
        level: "All Levels"
      },
      {
        title: "Kesiapan Karier & Peran Sosial",
        description: "Persiapan memasuki dunia kerja dan kontribusi bermasyarakat.",
        format: "Online Course",
        level: "Beginner"
      },
      {
        title: "Parenting & Relasi Sehat",
        description: "Membangun hubungan keluarga harmonis dan pola asuh efektif.",
        format: "Seminar",
        level: "All Levels"
      },
      {
        title: "Keterampilan Hidup Berkelanjutan",
        description: "Gaya hidup ramah lingkungan dan kemandirian pangan.",
        format: "Workshop",
        level: "Beginner"
      }
    ]
  };

  const targets = [
    {
      icon: GraduationCap,
      title: "Mahasiswa & Fresh Graduate",
      description: "Persiapan matang memasuki dunia profesional."
    },
    {
      icon: Briefcase,
      title: "Profesional & Pendidik",
      description: "Peningkatan kompetensi dan pengembangan karir."
    },
    {
      icon: Users,
      title: "Orang Tua & Pembelajar",
      description: "Mereka yang berkomitmen belajar sepanjang hayat."
    },
    {
      icon: Lightbulb,
      title: "Individu Bertumbuh",
      description: "Siapapun yang ingin berkembang personal & profesional."
    }
  ];

  const benefits = [
    "Materi terstruktur, mendalam, dan relevan dengan kebutuhan zaman.",
    "Pengajar berpengalaman dari kalangan praktisi dan akademisi.",
    "Metode pembelajaran yang aplikatif dan berbasis refleksi.",
    "Akses fleksibel, belajar kapan saja dan di mana saja.",
    "Berbasis nilai fitrah dan pengembangan manusia seutuhnya."
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <>
      <Helmet>
        <title>Syakila Institute - Pengembangan Skill & Potensi Diri | Yayasan Bentala</title>
        <meta name="description" content="Syakila Institute menyelenggarakan kelas daring pengembangan hard skill dan soft skill yang aplikatif, relevan, dan berbasis fitrah untuk mahasiswa, profesional, dan umum." />
      </Helmet>

      <div className="min-h-screen font-sans bg-stone-50">

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1608600712992-03e5325d94c8"
              alt="Learning environment"
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-950/90 via-amber-900/80 to-orange-900/70 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/20">
                <Laptop className="w-5 h-5 text-orange-300" />
                <span className="text-orange-50 font-medium text-sm tracking-wide">Platform Belajar Online Terpadu</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight tracking-tight">
                {heroTitleText ? heroTitleText : (
                  <>
                    Bangun Kompetensi, <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 to-amber-200">
                      Wujudkan Potensi Terbaikmu
                    </span>
                  </>
                )}
              </h1>

              <p className="text-lg md:text-xl text-orange-50 mb-10 max-w-4xl mx-auto leading-relaxed font-light">
                {heroDescText}
              </p>

              <div className="flex flex-col sm:flex-row gap-5 justify-center">
                <Button
                  onClick={() => document.getElementById('katalog-kelas').scrollIntoView({ behavior: 'smooth' })}
                  size="lg"
                  className="bg-white text-orange-900 hover:bg-orange-50 text-lg px-8 py-6 rounded-full font-bold shadow-xl transition-all hover:scale-105"
                >
                  Lihat Katalog Kelas
                </Button>
                <Button
                  onClick={() => handleEnrollClick()}
                  size="lg"
                  variant="outline"
                  className="border-2 border-orange-200 text-orange-100 hover:bg-white/10 hover:text-white text-lg px-8 py-6 rounded-full font-bold transition-all"
                >
                  Mulai Belajar
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50 animate-bounce"
          >
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-white/50 rounded-full"></div>
            </div>
          </motion.div>
        </section>

        {/* Tentang Syakila Institute */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
                <div className="relative bg-gradient-to-br from-orange-50 to-white p-8 rounded-3xl shadow-xl border border-orange-100">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                      SI
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Syakila Institute</h3>
                      <p className="text-orange-600 text-sm">Unit Yayasan Bentala Kanza Talenta</p>
                    </div>
                  </div>
                  {aboutDescText ? (
                    <p className="text-gray-700 leading-relaxed mb-6 whitespace-pre-wrap">{aboutDescText}</p>
                  ) : (
                    <>
                      <p className="text-gray-700 leading-relaxed mb-6">
                        Sebagai bagian integral dari Yayasan Bentala Kanza Talenta, kami hadir dengan visi besar untuk menjadi pusat inkubasi talenta. Kami percaya bahwa pendidikan tidak berhenti di bangku sekolah formal.
                      </p>
                      <p className="text-gray-700 leading-relaxed">
                        Kami memfasilitasi pembelajaran seumur hidup (lifelong learning) yang menjembatani kesenjangan antara teori akademik dan kebutuhan praktis dunia nyata.
                      </p>
                    </>
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Cikal Bakal Institut Masa Depan
                </h2>
                <div className="w-20 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Syakila Institute diposisikan sebagai embrio institut pendidikan tinggi yang berfokus pada pengembangan komprehensif. Kurikulum kami dirancang untuk menyeimbangkan kecerdasan intelektual, emosional, dan spiritual.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="flex items-center space-x-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>Hard Skill Expert</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>Soft Skill Mastery</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>Life Skill Ready</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>Fitrah Based</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Fokus Pembelajaran */}
        <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Fokus Pembelajaran Utama</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Kami memadukan dua elemen krusial untuk kesuksesan holistik</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Hard Skill Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group relative bg-white rounded-3xl p-8 lg:p-12 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-blue-50 w-32 h-32 rounded-bl-full opacity-50 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <Laptop className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Hard Skill</h3>
                  <p className="text-gray-600 leading-relaxed text-lg mb-6">
                    Keterampilan teknis, akademik, dan profesional yang dapat diukur dan diterapkan langsung dalam pekerjaan. Fokus pada kompetensi spesifik yang dibutuhkan industri modern.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700"><div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>Riset & Penulisan</li>
                    <li className="flex items-center text-gray-700"><div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>Teknologi Digital</li>
                    <li className="flex items-center text-gray-700"><div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>Analisis Data</li>
                  </ul>
                </div>
              </motion.div>

              {/* Soft Skill Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group relative bg-white rounded-3xl p-8 lg:p-12 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-orange-50 w-32 h-32 rounded-bl-full opacity-50 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                    <Brain className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Soft Skill</h3>
                  <p className="text-gray-600 leading-relaxed text-lg mb-6">
                    Keterampilan interpersonal dan intrapersonal seperti komunikasi, kepemimpinan, manajemen emosi, dan pemecahan masalah. Kunci sukses beradaptasi di berbagai lingkungan.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700"><div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>Komunikasi Efektif</li>
                    <li className="flex items-center text-gray-700"><div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>Emotional Intelligence</li>
                    <li className="flex items-center text-gray-700"><div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>Leadership</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pendekatan Pembelajaran */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pendekatan Pembelajaran</h2>
              <p className="text-lg text-gray-600">Metode kami dirancang untuk memastikan pemahaman yang mendalam</p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
            >
              {learningApproaches.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-stone-50 p-6 rounded-2xl border border-stone-100 hover:border-orange-200 hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6 text-gray-700 group-hover:text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-orange-700">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Katalog Kelas */}
        <section id="katalog-kelas" className="py-20 lg:py-28 bg-orange-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-orange-600 font-semibold tracking-wider uppercase text-sm">Upgrade Skill Anda</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">Katalog Kelas Syakila</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Pilih kategori kelas yang sesuai dengan kebutuhan pengembangan diri Anda saat ini.
              </p>
            </div>

            <Tabs defaultValue="hard" className="w-full">
              <div className="flex justify-center mb-12">
                <TabsList className="bg-white shadow-sm border border-orange-100 p-1.5 h-auto">
                  <TabsTrigger value="hard" className="text-base px-6 py-3">Kelas Hard Skill</TabsTrigger>
                  <TabsTrigger value="soft" className="text-base px-6 py-3">Kelas Soft Skill</TabsTrigger>
                  <TabsTrigger value="life" className="text-base px-6 py-3">Keterampilan Hidup</TabsTrigger>
                </TabsList>
              </div>

              {Object.entries(classCatalog).map(([key, courses]) => (
                <TabsContent key={key} value={key.replace('Skill', '')} className="mt-0">
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {courses.map((course, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-transparent hover:border-orange-100 flex flex-col h-full"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded">{course.format}</span>
                          <span className="text-xs text-gray-400 font-medium">{course.level}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem]">{course.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{course.description}</p>

                        <div className="mt-auto pt-4 border-t border-gray-100">
                          <Button
                            onClick={() => handleEnrollClick(course.title)}
                            className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                          >
                            Lihat Detail
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Sasaran Peserta */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Siapa yang Cocok Bergabung?</h2>
              <p className="text-gray-600">Program kami dirancang untuk berbagai tahapan kehidupan</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {targets.map((target, index) => {
                const Icon = target.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="text-center p-6 rounded-2xl bg-gradient-to-br from-white to-orange-50/50 border border-orange-100"
                  >
                    <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-orange-400 to-amber-400 rounded-full flex items-center justify-center mb-6 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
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
        <section className="py-20 bg-stone-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-[120px] opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500 rounded-full blur-[100px] opacity-20"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                  Mengapa Memilih <br />
                  <span className="text-orange-400">Syakila Institute?</span>
                </h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-gray-200 text-lg">{benefit}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl transform rotate-3 opacity-30"></div>
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998"
                  alt="Students collaborating"
                  className="relative rounded-2xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500 object-cover h-[500px] w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative py-24 bg-orange-600 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1681745207022-51332f176844"
              alt="Background pattern"
              className="w-full h-full object-cover opacity-10 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-orange-900/90 to-orange-600/90"></div>
          </div>

          <div className="relative max-w-4xl mx-auto px-4 text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Siap Memulai Perjalanan Belajarmu?
            </h2>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Temukan kelas yang sesuai dengan kebutuhan dan tahap hidupmu. Bergabunglah dengan ribuan pembelajar lainnya di Syakila Institute.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                onClick={() => document.getElementById('katalog-kelas').scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                className="bg-white text-orange-900 hover:bg-orange-50 text-lg px-8 py-6 rounded-full font-bold shadow-lg"
              >
                Jelajahi Kelas
              </Button>
              <Button
                onClick={() => handleEnrollClick()}
                size="lg"
                variant="outline"
                className="border-2 border-orange-200 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full font-bold"
              >
                Daftar Sekarang
              </Button>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default SyakilaInstitute;
