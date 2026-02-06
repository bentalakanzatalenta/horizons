
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Download,
  BookOpen,
  GraduationCap,
  Heart,
  Sparkles,
  Briefcase,
  Leaf,
  Globe,
  Users,
  Calendar,
  MapPin,
  Target,
  ArrowRight,
  Quote,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';

import { useSiteContent } from '@/hooks/useSiteContent';

const AnnualReportPage = () => {
  const { toast } = useToast();
  const { getContent } = useSiteContent();
  const annualReport = getContent('annual_report_content', {});

  const heroTitleText = annualReport.hero_title;
  const heroDescText = annualReport.hero_desc || "Dokumentasi perjalanan, dampak, dan dedikasi kami dalam membangun pendidikan berbasis fitrah dan pemberdayaan manusia setahun terakhir.";
  const introText = annualReport.intro_text;

  const handleDownload = () => {
    toast({
      title: "Mengunduh Laporan",
      description: "Laporan Tahunan 2025 sedang diunduh (Simulasi).",
    });
  };

  const focusAreas = [
    { icon: GraduationCap, title: "Pendidikan Berbasis Fitrah" },
    { icon: Heart, title: "Kesehatan Mental" },
    { icon: Sparkles, title: "Pengembangan Bakat" },
    { icon: Briefcase, title: "Keterampilan Hidup" },
    { icon: Leaf, title: "Ketahanan Pangan" },
    { icon: Globe, title: "Keberlanjutan" },
  ];

  const stats = [
    { label: "Kegiatan Terlaksana", value: "120+", icon: Calendar },
    { label: "Penerima Manfaat", value: "2,500+", icon: Users },
    { label: "Mitra & Kolaborasi", value: "45+", icon: Target },
    { label: "Wilayah Jangkauan", value: "12", icon: MapPin },
  ];

  const stories = [
    {
      name: "Ibu Rahma",
      role: "Orang Tua Siswa",
      story: "Melihat anak saya tumbuh bukan hanya cerdas secara akademik, tapi juga matang secara emosi dan mengenali dirinya sendiri, adalah anugerah terbesar dari pendekatan pendidikan di sini.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2"
    },
    {
      name: "Pak Budi",
      role: "Relawan Pengajar",
      story: "Bergabung sebagai relawan membuka mata saya bahwa pendidikan bukan sekadar transfer ilmu, tapi transfer nilai kehidupan. Saya belajar sebanyak yang saya ajarkan.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
    },
    {
      name: "Ananda Putri",
      role: "Peserta Mentoring",
      story: "Dulu saya bingung mau jadi apa. Lewat sesi asesmen dan mentoring bakat, saya kini punya peta jalan yang jelas untuk masa depan saya.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    }
  ];

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <>
      <Helmet>
        <title>Annual Report 2025 - Bentala Kanza Talenta</title>
        <meta name="description" content="Laporan Tahunan Yayasan Bentala Kanza Talenta 2025. Dokumentasi perjalanan, dampak, dan transparansi kegiatan setahun." />
      </Helmet>

      <div className="min-h-screen bg-stone-50 font-sans">

        {/* Hero Section */}
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1678132218412-0f18fab9b537"
              alt="Annual Report Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-orange-900/90 via-amber-800/80 to-transparent mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-orange-50 font-medium mb-6">
                Laporan Tahunan 2025
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                {heroTitleText ? heroTitleText : (
                  <>
                    Annual Report <br />
                    <span className="text-orange-200">Bentala Kanza Talenta</span>
                  </>
                )}
              </h1>
              <p className="text-xl text-orange-100 mb-10 leading-relaxed font-light max-w-2xl">
                {heroDescText}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
                <Button
                  onClick={handleDownload}
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-6 rounded-full shadow-xl transition-all hover:scale-105"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download PDF
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full"
                  onClick={() => {
                    document.getElementById('intro').scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  Baca Laporan
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Introduction Section */}
        <section id="intro" className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Pengantar Perjalanan Setahun</h2>
              <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed">
                {introText ? (
                  <p className="whitespace-pre-wrap">{introText}</p>
                ) : (
                  <>
                    <p className="mb-6">
                      Tahun 2025 adalah tahun yang penuh dengan tantangan sekaligus harapan bagi Yayasan Bentala Kanza Talenta. Di tengah dinamika perubahan sosial dan pendidikan, kami terus berikhtiar menjaga nyala api semangat untuk membersamai tumbuh kembang anak-anak Indonesia.
                    </p>
                    <p className="mb-6">
                      Fokus kami tahun ini adalah penguatan fondasi kelembagaan dan perluasan dampak melalui sinergi antar unit. Dari ruang-ruang kelas di Sekolah Syakila hingga sesi daring di Syakila Institute, setiap langkah kami dedikasikan untuk merawat fitrah dan potensi manusia.
                    </p>
                    <p>
                      Laporan ini bukan sekadar deretan angka, melainkan kumpulan cerita perjuangan, pembelajaran, dan cinta yang kami semai bersama seluruh pemangku kepentingan.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Foundation Section */}
        <section className="py-20 bg-orange-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Sekilas Tentang Kami</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Visi kami diterjemahkan dalam aksi nyata melalui enam fokus utama</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {focusAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center flex flex-col items-center border border-orange-100"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center mb-4 text-orange-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm md:text-base leading-tight">{area.title}</h3>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Program Documentation Tabs */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Dokumentasi Program & Kegiatan</h2>
              <p className="text-gray-600">Rekam jejak aktivitas unit-unit di bawah naungan yayasan</p>
            </motion.div>

            <Tabs defaultValue="sekolah" className="w-full">
              <div className="flex justify-center mb-8 overflow-x-auto pb-2">
                <TabsList className="bg-orange-50 p-1">
                  <TabsTrigger value="sekolah" className="text-base">Sekolah Syakila</TabsTrigger>
                  <TabsTrigger value="institute" className="text-base">Syakila Institute</TabsTrigger>
                  <TabsTrigger value="kanza" className="text-base">Kanza Talenta Center</TabsTrigger>
                  <TabsTrigger value="bentala" className="text-base">Bentala Foundation</TabsTrigger>
                </TabsList>
              </div>

              {/* Sekolah Syakila Content */}
              <TabsContent value="sekolah">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-orange-900">Pembelajaran yang Memerdekakan</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Di Sekolah Syakila, tahun ini kami berfokus pada penguatan kurikulum berbasis proyek dan alam. Siswa diajak untuk belajar langsung dari lingkungan sekitar, menumbuhkan rasa ingin tahu, dan memecahkan masalah nyata.
                    </p>
                    <ul className="space-y-3">
                      {[
                        "Pekan Budaya & Literasi",
                        "Project-Based Learning: Kebunku Hartaku",
                        "Outing Class: Mengenal Profesi",
                        "Pentas Seni Tutup Tahun"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center text-gray-700">
                          <CheckCircle2 className="w-5 h-5 text-orange-500 mr-2" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <img src="https://images.unsplash.com/photo-1588075592446-265fd1e6e76f" alt="Kegiatan Kelas" className="rounded-2xl shadow-md w-full h-48 object-cover hover:scale-105 transition-transform" />
                    <img src="https://images.unsplash.com/photo-1588072432733-2b6a4873b187" alt="Kegiatan Outdoor" className="rounded-2xl shadow-md w-full h-48 object-cover hover:scale-105 transition-transform translate-y-8" />
                  </div>
                </div>
              </TabsContent>

              {/* Syakila Institute Content */}
              <TabsContent value="institute">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="order-2 lg:order-1">
                    <img src="https://images.unsplash.com/photo-1699271772975-a4cf35547d37" alt="Online Learning" className="rounded-2xl shadow-xl w-full h-[400px] object-cover" />
                  </div>
                  <div className="space-y-6 order-1 lg:order-2">
                    <h3 className="text-2xl font-bold text-orange-900">Perluasan Akses Belajar</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Syakila Institute telah menyelenggarakan lebih dari 50 kelas daring sepanjang tahun ini, menjangkau peserta dari berbagai daerah. Fokus kami pada hard skill dan soft skill terbukti relevan dengan kebutuhan zaman.
                    </p>
                    <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                      <h4 className="font-bold text-orange-800 mb-2">Kelas Unggulan:</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• Menulis Kreatif untuk Pemula</li>
                        <li>• Manajemen Emosi dalam Pengasuhan</li>
                        <li>• Dasar-dasar Digital Marketing</li>
                        <li>• Leadership for Youth</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Kanza Talenta Center Content */}
              <TabsContent value="kanza">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-orange-900">Menggali Potensi Terbaik</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Kanza Talenta Center terus menjadi mitra terpercaya bagi orang tua dan pendidik. Tahun ini kami meningkatkan layanan asesmen bakat dan training untuk guru, memastikan setiap anak dilihat sebagai individu unik yang berharga.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="bg-stone-50 p-4 rounded-lg text-center border border-stone-200">
                        <span className="block text-2xl font-bold text-orange-600">300+</span>
                        <span className="text-sm text-gray-600">Asesmen Individu</span>
                      </div>
                      <div className="bg-stone-50 p-4 rounded-lg text-center border border-stone-200">
                        <span className="block text-2xl font-bold text-orange-600">15</span>
                        <span className="text-sm text-gray-600">Sekolah Mitra</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <img src="https://images.unsplash.com/photo-1560849144-739435323954" alt="Consulting Session" className="rounded-2xl shadow-lg w-full h-[350px] object-cover" />
                  </div>
                </div>
              </TabsContent>

              {/* Bentala Foundation Content */}
              <TabsContent value="bentala">
                <div className="flex flex-col gap-8">
                  <div className="text-center max-w-3xl mx-auto">
                    <h3 className="text-2xl font-bold text-orange-900 mb-4">Bentala Care: Aksi Sosial & Kemanusiaan</h3>
                    <p className="text-gray-700">
                      Wujud nyata kepedulian kami terhadap masyarakat sekitar dan korban bencana. Melalui Bentala Care, kami menyalurkan bantuan dan dukungan psikososial.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group relative overflow-hidden rounded-2xl shadow-lg h-64">
                      <img src="https://images.unsplash.com/photo-1555438024-d66e271f6575" alt="Social Activity 1" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                        <p className="text-white font-medium">Distribusi Bantuan Pangan</p>
                      </div>
                    </div>
                    <div className="group relative overflow-hidden rounded-2xl shadow-lg h-64">
                      <img src="https://images.unsplash.com/photo-1682009562551-419cbd18091b" alt="Social Activity 2" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                        <p className="text-white font-medium">Pendampingan Psikososial</p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Impact Statistics */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Dampak dalam Angka</h2>
              <p className="text-orange-100 max-w-2xl mx-auto">Statistik capaian kami sepanjang tahun 2025</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-colors"
                  >
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-4xl font-bold mb-2">{stat.value}</div>
                    <div className="text-orange-100 text-sm uppercase tracking-wider font-medium">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Change Stories */}
        <section className="py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cerita Perubahan</h2>
              <p className="text-gray-600">Suara mereka yang bertumbuh bersama kami</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {stories.map((story, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border border-stone-100 relative"
                >
                  <Quote className="absolute top-6 right-6 w-8 h-8 text-orange-200" />
                  <div className="flex items-center space-x-4 mb-6">
                    <img src={story.image} alt={story.name} className="w-14 h-14 rounded-full object-cover border-2 border-orange-100" />
                    <div>
                      <h4 className="font-bold text-gray-900">{story.name}</h4>
                      <p className="text-sm text-orange-600">{story.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic leading-relaxed">"{story.story}"</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Learnings & Transparency */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Pembelajaran */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-8 h-1 bg-orange-500 mr-4 rounded-full"></span>
                  Pembelajaran & Refleksi
                </h3>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Tahun ini mengajarkan kami bahwa kolaborasi adalah kunci. Tantangan terbesar bukan pada kurangnya sumber daya, tetapi pada penyelarasan visi antar pemangku kepentingan.
                  </p>
                  <p>
                    Kami juga belajar bahwa adaptabilitas dalam metode pengajaran—terutama integrasi teknologi—harus diimbangi dengan sentuhan humanis yang kuat agar esensi pendidikan tidak hilang.
                  </p>
                </div>
              </motion.div>

              {/* Transparansi */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-8 h-1 bg-amber-500 mr-4 rounded-full"></span>
                  Transparansi Singkat
                </h3>
                <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                  <p className="text-gray-700 mb-4">
                    Yayasan Bentala Kanza Talenta berkomitmen pada tata kelola yang transparan dan akuntabel. Sumber pendanaan kami berasal dari donasi publik, kemitraan program, dan unit usaha sosial.
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium text-gray-600">
                      <span>Program Pendidikan & Sosial</span>
                      <span>75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>

                    <div className="flex justify-between text-sm font-medium text-gray-600 pt-2">
                      <span>Operasional & Pengembangan</span>
                      <span>25%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Closing & Final CTA */}
        <section className="py-24 bg-stone-900 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Terima Kasih Atas Dukungan Anda</h2>
            <p className="text-stone-300 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
              Perjalanan ini tidak mungkin terwujud tanpa dukungan para donatur, mitra, relawan, dan orang tua. Mari terus bergandengan tangan untuk tahun-tahun mendatang yang lebih gemilang.
            </p>
            <Button
              onClick={handleDownload}
              size="lg"
              className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-lg px-10 py-6 rounded-full shadow-2xl transition-all hover:scale-105"
            >
              Download Laporan Lengkap (PDF)
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>

      </div>
    </>
  );
};

export default AnnualReportPage;
