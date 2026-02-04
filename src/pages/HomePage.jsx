
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, GraduationCap, Users, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSiteContent } from '@/hooks/useSiteContent';


const HomePage = () => {
  const { getContent } = useSiteContent();
  const homeContent = getContent('home_content', {});
  const heroTitle = homeContent.hero_title || "Membersamai Anak Indonesia Menemukan Peran Peradabannya";
  const heroSubtitle = homeContent.hero_subtitle || "Yayasan Bentala berupaya menciptakan ruang tumbuh bagi individu dan komunitas agar berkembang sesuai potensi alaminya, berdaya secara mental dan sosial, serta mampu berkontribusi secara berkelanjutan bagi masa depan.";
  const heroImage = homeContent.hero_image || "https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/20250226_113453-P0Y8F.jpg";
  const visionText = homeContent.vision_text || "🌱 VISI - Menumbuhkan generasi Indonesia yang berkembang sesuai fitrahnya, sehat secara mental, berdaya dalam keterampilan hidup, dan berperan aktif dalam membangun peradaban yang berkelanjutan.";

  const divisions = [{
    icon: GraduationCap,
    title: 'Sekolah Syakila',
    description: 'Sekolah Ramah Bakat: Setiap anak ditakdirkan berbeda dengan keunikan masing-masing. Salah satu prinsip dari Sekolah Syakila adalah sekolah Ramah Bakat. Berusaha memotret hilal bakat anak melalui 3B (Banyak wawasan, Banyak Kegiatan, dan Banyak bertemu orang)',
    color: 'from-orange-500 to-amber-500',
    link: '/sekolah-syakila'
  }, {
    icon: Heart,
    title: 'Bentala Foundation',
    description: 'Program perantara penunaian dana sosial untuk keperluan umat manusia. Dana tersebut akan dimanfaatkan dalam bentuk sponsorship pendidikan anak kurang mampu, bantuan bencana, dan lain-lain',
    color: 'from-amber-500 to-orange-400',
    link: '/bentala-foundation'
  }, {
    icon: Users,
    title: 'Syakila Institute',
    description: 'Syakila Institute merupakan cikal bakal pengembangan institut di bawah Yayasan Bentala Kanza Talenta yang berfokus pada pendidikan dan pengembangan potensi manusia',
    color: 'from-orange-600 to-amber-600',
    link: '/syakila-institute'
  }, {
    icon: Lightbulb,
    title: 'Kanza Training Center',
    description: 'Pusat pelatihan terpadu untuk pengembangan keterampilan dan karir.',
    color: 'from-red-500 to-orange-500',
    link: '/kanza-training-center'
  }];

  return (
    <>
      <Helmet>
        <title>Yayasan Bentala Kanza Talenta - Membangun Masa Depan Anak Indonesia</title>
        <meta name="description" content="Yayasan Bentala Kanza Talenta berdedikasi untuk memberikan pendidikan berkualitas dan dukungan bagi anak-anak Indonesia melalui berbagai program pendidikan dan sosial." />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-amber-50 to-orange-50 opacity-70"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-900 leading-tight">
                  {heroTitle}
                </h1>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {heroSubtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <Link to="/kontak-bergabung" className="flex items-center">
                      Bergabung Bersama Kami
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-2 border-orange-600 text-orange-900 hover:bg-orange-50">
                    <Link to="/tentang-kami">Pelajari Lebih Lanjut</Link>
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    alt="Anak-anak Indonesia yang bahagia sedang belajar di kelas"
                    className="w-full h-[500px] object-cover"
                    src={heroImage}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full blur-3xl opacity-30"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision Static Text Section */}
        <section className="py-10 bg-gradient-to-r from-orange-600 to-amber-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xl md:text-2xl font-semibold text-white leading-relaxed"
            >
              {visionText}
            </motion.p>
          </div>
        </section>

        {/* Divisions Section */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">Unit Program Yayasan</h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Melalui berbagai program terpadu, kami berkomitmen memberikan dampak nyata bagi pendidikan dan kehidupan anak-anak Indonesia.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
              {divisions.map((division, index) => {
                const Icon = division.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Link to={division.link} className="block group h-full">
                      <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border-2 border-transparent hover:border-orange-200 flex flex-col">
                        <div className={`w-16 h-16 bg-gradient-to-br ${division.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-orange-900 mb-3 group-hover:text-orange-700 transition-colors">
                          {division.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4 flex-grow">
                          {division.description}
                        </p>
                        <div className="flex items-center text-orange-600 font-semibold group-hover:text-orange-700 pt-2">
                          Pelajari Lebih Lanjut
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Mari Bersama Membangun Masa Depan Anak Indonesia
              </h2>
              <p className="text-lg text-orange-100 max-w-2xl mx-auto">
                Setiap kontribusi Anda membuat perbedaan nyata dalam kehidupan anak-anak Indonesia. Bergabunglah dengan kami hari ini.
              </p>
              <Button asChild size="lg" className="bg-white text-orange-900 hover:bg-orange-50 shadow-xl hover:shadow-2xl transition-all duration-300">
                <Link to="/kontak-bergabung" className="flex items-center">
                  Mulai Berkontribusi
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
