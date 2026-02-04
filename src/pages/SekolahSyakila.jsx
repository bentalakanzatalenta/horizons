import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { GraduationCap, Book, Users, Globe, Heart, Award, CheckCircle, ArrowRight, Baby, School, BookOpen, Leaf, Target, Brain, Sparkles, Sprout, Recycle, Users2, Zap, Shield, Eye, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';
const SekolahSyakila = () => {
  const {
    toast
  } = useToast();
  const handleEnrollClick = () => {
    toast({
      title: "🚧 Fitur Pendaftaran Segera Hadir",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };
  const vision = "Menumbuhkan generasi Indonesia yang berkembang sesuai fitrahnya, sehat secara mental, berdaya dalam keterampilan hidup, dan berperan aktif dalam membangun peradaban yang berkelanjutan.";
  const missions = [{
    icon: Sparkles,
    title: "Pendidikan Berbasis Fitrah",
    description: "Mengembangkan pendidikan yang menghargai keunikan potensi, tahap perkembangan, dan kebutuhan psikologis setiap individu."
  }, {
    icon: Heart,
    title: "Kesehatan Mental",
    description: "Mendorong kesehatan mental yang prima melalui edukasi, pendampingan, serta lingkungan belajar yang aman dan suportif."
  }, {
    icon: Target,
    title: "Pengembangan Bakat",
    description: "Memfasilitasi pengembangan bakat dan keterampilan hidup dasar agar anak mampu mengenali potensi diri serta mandiri."
  }, {
    icon: Sprout,
    title: "Ketahanan Pangan",
    description: "Menguatkan kesadaran ketahanan pangan dan pemberdayaan berbasis komunitas sebagai fondasi kesejahteraan."
  }, {
    icon: Globe,
    title: "Keberlanjutan",
    description: "Mengintegrasikan prinsip pembangunan berkelanjutan dalam setiap program demi masa depan manusia dan lingkungan."
  }];
  const features = [{
    title: 'Pendidikan Berbasis Fitrah Anak',
    description: 'Sekolah Syakila memandang setiap anak sebagai individu unik dengan potensi alami yang perlu dikenali dan dikembangkan, bukan diseragamkan. Proses belajar disesuaikan dengan tahap perkembangan dan karakter anak.',
    icon: Book
  }, {
    title: 'Integrasi Akademik, Bakat, dan Kesehatan Mental',
    description: 'Pembelajaran tidak hanya berfokus pada capaian akademik, tetapi juga pada penguatan bakat, keterampilan hidup, serta kesehatan mental agar anak tumbuh seimbang secara intelektual dan emosional.',
    icon: Users2
  }, {
    title: 'Lingkungan Belajar Aman dan Humanis',
    description: 'Sekolah Syakila menghadirkan suasana belajar yang aman, suportif, dan penuh empati, sehingga anak merasa dihargai, didengar, dan percaya diri dalam proses tumbuh kembangnya.',
    icon: Zap
  }, {
    title: 'Pendekatan Pembelajaran Kontekstual dan Bermakna',
    description: 'Kegiatan belajar dirancang dekat dengan kehidupan nyata, mendorong anak berpikir kritis, mandiri, dan mampu memahami perannya dalam keluarga, masyarakat, dan masa depan peradaban.',
    icon: Shield
  }];
  const educationLevels = [{
    title: 'Prime Kidz',
    age: 'Usia 0-6 tahun',
    icon: Baby,
    color: 'from-pink-500 to-rose-500',
    description: 'Pendidikan anak usia dini yang berfokus pada stimulasi motorik, sensorik, dan pembentukan karakter dasar.'
  }, {
    title: 'Pendidikan Dasar',
    age: 'Setara SD/MI',
    icon: BookOpen,
    color: 'from-blue-500 to-cyan-500',
    description: 'Membangun fondasi akademik yang kuat dan akhlak mulia dengan metode pembelajaran yang menyenangkan.'
  }, {
    title: 'Pendidikan Menengah',
    age: 'Setara SMP/MTS',
    icon: School,
    color: 'from-green-500 to-emerald-500',
    description: 'Mengembangkan potensi minat bakat dan kemandirian siswa dalam menyongsong masa remaja.'
  }, {
    title: 'Pendidikan Atas',
    age: 'Setara SMA/MA',
    icon: GraduationCap,
    color: 'from-orange-500 to-amber-500',
    description: 'Persiapan matang menuju jenjang pendidikan tinggi dan dunia profesional dengan keunggulan akademik.'
  }];
  const pillars = [{
    title: 'Pendidikan Berbasis Fitrah',
    icon: Heart,
    description: 'Mengembalikan pendidikan sesuai dengan sifat alamiah tumbuh kembang manusia.'
  }, {
    title: '10 Kompetensi Hidup',
    icon: Target,
    description: 'Pembekalan skill dasar & lanjutan untuk menghadapi tantangan kehidupan.'
  }, {
    title: 'Kesehatan Mental',
    icon: Brain,
    description: 'Lingkungan yang mendukung kesejahteraan psikologis seluruh warga sekolah.'
  }, {
    title: 'Sekolah Ramah Bakat',
    icon: Sparkles,
    description: 'Menghargai keunikan setiap anak dan memfasilitasi pengembangan potensinya.'
  }, {
    title: 'Kemandirian & Pangan',
    icon: Sprout,
    description: 'Membangun jiwa mandiri dan kesadaran akan ketahanan pangan sejak dini.'
  }, {
    title: 'Green Campus',
    icon: Recycle,
    description: 'Komitmen terhadap keberlanjutan lingkungan dan gaya hidup ramah bumi.'
  }];
  const curriculum = [{
    level: 'Tingkat 1-2',
    subjects: ['Bahasa Indonesia', 'Matematika', 'IPA Terpadu', 'Bahasa Inggris', 'Pendidikan Agama Islam', 'Seni & Kreativitas'],
    focus: 'Fondasi literasi, numerasi, dan pembiasaan ibadah dasar'
  }, {
    level: 'Tingkat 3-4',
    subjects: ['Bahasa Indonesia', 'Matematika', 'IPA', 'IPS', 'Bahasa Inggris', 'Pendidikan Agama Islam', 'Olahraga & Kesehatan'],
    focus: 'Pengembangan critical thinking dan problem solving'
  }, {
    level: 'Tingkat 5-6',
    subjects: ['Bahasa Indonesia', 'Matematika', 'IPA', 'IPS', 'Bahasa Inggris', 'Pendidikan Agama Islam', 'Teknologi & Komputer'],
    focus: 'Persiapan ujian nasional dan pengembangan leadership'
  }];
  const achievements = ['Akreditasi A dari BAN-S/M', 'Juara 1 Lomba Cerdas Cermat tingkat Kota', 'Prestasi Olimpiade Sains Nasional', '95% siswa diterima di SMP favorit', 'Program pertukaran pelajar internasional', 'Sertifikasi Cambridge English'];
  return <>
      <Helmet>
        <title>Sekolah Syakila - Pendidikan Berkualitas Berbasis Nilai Islami | Yayasan Bentala Kanza Talenta</title>
        <meta name="description" content="Sekolah Syakila menawarkan pendidikan berkualitas dengan kurikulum terintegrasi, tenaga pendidik profesional, dan fasilitas modern. Daftar sekarang untuk masa depan cerah anak Anda." />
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
              <motion.div initial={{
              opacity: 0,
              x: -30
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.8
            }}>
                <div className="inline-flex items-center space-x-2 bg-orange-200/50 px-4 py-2 rounded-full mb-6">
                  <GraduationCap className="w-5 h-5 text-orange-700" />
                  <span className="text-orange-900 font-semibold text-sm">Sekolah Syakila</span>
                </div>
                
                <h1 className="text-2xl md:text-5xl lg:text-3xl font-bold text-orange-900 mb-6 leading-tight">قُلْ كُلٌّ يَّعْمَلُ عَلٰى شَاكِلَتِهٖۗ فَرَبُّكُمْ اَعْلَمُ بِمَنْ هُوَ اَهْدٰى سَبِيْلًا  ۝٨٤ </h1>
                
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  Katakanlah (Nabi Muhammad), "Setiap orang berbuat sesuai dengan pembawaannya masing-masing." Maka, Tuhanmu lebih mengetahui siapa yang lebih benar jalannya. (Qs Al-Isra' Ayat 84)
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button onClick={handleEnrollClick} className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">
                    Daftar Sekarang
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Link to="/program">
                    <Button variant="outline" className="border-2 border-orange-600 text-orange-900 hover:bg-orange-50 px-8 py-6 text-lg w-full sm:w-auto">
                      Lihat Program Lain
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              x: 30
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.8
            }} className="relative">
                <img alt="Siswa Sekolah Syakila belajar dengan antusias" className="rounded-3xl shadow-2xl w-full h-[400px] lg:h-[500px] object-cover" src="https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/untitled-design-3-ThKWk.png" />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center">
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-orange-900">Sekolah Syakila
                    </p>
                      <p className="text-gray-600">Setara SD - SMA</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Visi & Misi Kami
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Landasan cita-cita dalam membentuk generasi unggul
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="mb-16">
              <div className="relative bg-gradient-to-r from-orange-500 to-amber-600 rounded-3xl p-8 md:p-12 shadow-2xl text-white overflow-hidden">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-orange-900 opacity-10 rounded-full blur-3xl"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                  <div className="bg-white/20 p-6 rounded-full backdrop-blur-sm">
                    <Eye className="w-12 h-12 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-orange-100 mb-4 uppercase tracking-wider">Visi Sekolah</h3>
                    <p className="text-xl md:text-3xl font-bold leading-relaxed">
                      "{vision}"
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mission Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {missions.map((mission, index) => {
              const Icon = mission.icon;
              return <motion.div key={index} initial={{
                opacity: 0,
                y: 30
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.5,
                delay: index * 0.1
              }} className="bg-stone-50 rounded-xl p-8 border border-orange-100 hover:shadow-xl hover:border-orange-300 transition-all duration-300 group">
                    <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-orange-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-700 transition-colors">{mission.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{mission.description}</p>
                  </motion.div>;
            })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Keunggulan Sekolah Syakila
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Kami berkomitmen memberikan pendidikan terbaik untuk membentuk generasi masa depan
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
              const Icon = feature.icon;
              return <motion.div key={index} initial={{
                opacity: 0,
                y: 30
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.6,
                delay: index * 0.1
              }} className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-orange-100">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-orange-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>;
            })}
            </div>
          </div>
        </section>

        {/* 6 Pilar Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                6 Pilar Sekolah Syakila
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Fondasi utama kami dalam membangun ekosistem pendidikan yang holistik
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return <motion.div key={index} initial={{
                opacity: 0,
                scale: 0.95
              }} whileInView={{
                opacity: 1,
                scale: 1
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.5,
                delay: index * 0.1
              }} className="group bg-gradient-to-br from-stone-50 to-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border-l-4 border-orange-500">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-100 to-amber-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                        <Icon className="w-6 h-6 text-orange-600" />
                      </div>
                      <h3 className="text-lg font-bold text-orange-900 leading-tight">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed pl-16">
                      {pillar.description}
                    </p>
                  </motion.div>;
            })}
            </div>
          </div>
        </section>

        {/* Jenjang Pendidikan Section */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Jenjang Pendidikan Syakila
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Pendampingan berkelanjutan dari usia dini hingga remaja
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {educationLevels.map((level, index) => {
              const Icon = level.icon;
              return <motion.div key={index} initial={{
                opacity: 0,
                y: 30
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.6,
                delay: index * 0.1
              }} className="flex flex-col h-full bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2">
                    <div className={`h-2 bg-gradient-to-r ${level.color}`}></div>
                    <div className="p-6 flex-grow flex flex-col items-center text-center">
                      <div className={`w-16 h-16 bg-gradient-to-br ${level.color} rounded-full flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{level.title}</h3>
                      <p className="text-orange-600 text-sm font-semibold mb-3">{level.age}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {level.description}
                      </p>
                    </div>
                  </motion.div>;
            })}
            </div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Struktur Kurikulum
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Program pembelajaran terstruktur untuk setiap jenjang kelas
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {curriculum.map((level, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: index * 0.1
            }} className="bg-stone-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-stone-100">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full mb-4">
                      <span className="text-white font-bold text-2xl">{index + 1}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-orange-900">{level.level}</h3>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-orange-700 mb-3">Mata Pelajaran:</p>
                    <div className="space-y-2">
                      {level.subjects.map((subject, idx) => <div key={idx} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-1" />
                          <span className="text-gray-700 text-sm">{subject}</span>
                        </div>)}
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-xl p-4 border-l-4 border-orange-500 shadow-sm">
                    <p className="text-sm font-semibold text-orange-900 mb-1">Fokus Pembelajaran:</p>
                    <p className="text-sm text-gray-700">{level.focus}</p>
                  </div>
                </motion.div>)}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Prestasi & Pencapaian
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Bukti nyata komitmen kami terhadap keunggulan pendidikan
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {achievements.map((achievement, index) => <motion.div key={index} initial={{
              opacity: 0,
              scale: 0.9
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.4,
              delay: index * 0.1
            }} className="flex items-center space-x-3 bg-white rounded-xl p-4 border border-orange-200 shadow-md">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <p className="text-gray-800 font-medium">{achievement}</p>
                </motion.div>)}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-orange-600 to-amber-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Daftarkan Anak Anda Sekarang
              </h2>
              <p className="text-xl text-orange-100 mb-8 leading-relaxed">
                Berikan anak Anda pendidikan terbaik di Sekolah Syakila. Tempat terbatas untuk tahun ajaran mendatang.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleEnrollClick} className="bg-white text-orange-900 hover:bg-orange-50 px-8 py-6 text-lg shadow-xl">
                  Daftar Sekarang
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Link to="/kontak-bergabung">
                  <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg w-full sm:w-auto">
                    Hubungi Kami
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>;
};
export default SekolahSyakila;