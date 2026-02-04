import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { GraduationCap, Heart, Users, Lightbulb, Book, Globe, Sparkles, Briefcase, Code, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useSiteContent } from '@/hooks/useSiteContent';

const ProgramsPage = () => {
  const { toast } = useToast();
  const { getContent } = useSiteContent();
  const programsContent = getContent('programs_content', {});

  const syakilaDesc = programsContent.syakila_desc || "Sekolah Syakila adalah institusi pendidikan formal yang menggabungkan kurikulum nasional dengan nilai-nilai islami dan pendekatan modern. Kami berkomitmen untuk menghasilkan siswa yang cerdas, berakhlak mulia, dan siap menghadapi tantangan global.";
  const syakilaImg = programsContent.syakila_img || "https://images.unsplash.com/photo-1656998504562-d9221ac9f739";

  const bentalaDesc = programsContent.bentala_desc || "Program sponsorship anak yang memberikan kesempatan pendidikan berkualitas bagi anak-anak kurang mampu. Melalui dukungan Anda, kami dapat mengubah masa depan seorang anak.";

  const instituteDesc = programsContent.institute_desc || "Lembaga pelatihan dan pengembangan profesional untuk guru dan tenaga pendidik. Kami percaya bahwa kualitas pendidikan dimulai dari kualitas pengajar.";
  const instituteImg = programsContent.institute_img || "https://images.unsplash.com/photo-1699271772975-a4cf35547d37";

  const kanzaDesc = programsContent.kanza_desc || "Kanza Training Center adalah pusat pelatihan terpadu yang didirikan untuk membekali individu dengan keterampilan praktis dan relevan, baik untuk pengembangan karir maupun kewirausahaan. Kami berkomitmen menciptakan tenaga kerja yang kompeten dan mandiri.";
  const kanzaImg = programsContent.kanza_img || "https://images.unsplash.com/photo-1517048676732-d65bc937f952";

  const otherProgramsDesc = programsContent.other_programs_desc || "Inisiatif tambahan untuk pemberdayaan komunitas dan pengembangan masyarakat";

  const handleSponsorClick = () => {
    toast({
      title: "🚧 Fitur Dalam Pengembangan",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const sponsorshipProfiles = [
    {
      name: 'Aisyah Putri',
      age: 8,
      grade: 'Kelas 3 SD',
      story: 'Aisyah bermimpi menjadi dokter untuk membantu keluarga dan lingkungannya.',
      image: 'Young Indonesian girl student smiling in school uniform'
    },
    {
      name: 'Muhammad Rizki',
      age: 10,
      grade: 'Kelas 5 SD',
      story: 'Rizki memiliki semangat belajar yang tinggi meski kondisi ekonomi keluarga terbatas.',
      image: 'Young Indonesian boy student with books and happy smile'
    },
    {
      name: 'Fatimah Zahra',
      age: 7,
      grade: 'Kelas 2 SD',
      story: 'Zahra sangat menyukai membaca dan bercita-cita menjadi guru.',
      image: 'Young Indonesian girl with hijab reading books happily'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Program Kami - Yayasan Bentala Kanza Talenta</title>
        <meta name="description" content="Jelajahi berbagai program pendidikan dan sosial Yayasan Bentala Kanza Talenta termasuk Sekolah Syakila, Bentala Foundation, Syakila Institute, Kanza Training Center, dan program lainnya." />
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
                Program & Layanan Kami
              </h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Berbagai program terpadu untuk memberikan dampak nyata bagi pendidikan dan kehidupan anak-anak Indonesia
              </p>
            </motion.div>
          </div>
        </section>

        {/* Sekolah Syakila */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 lg:order-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-6">
                  Sekolah Syakila
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  {syakilaDesc}
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Book className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-orange-900 mb-1">Kurikulum Terintegrasi</div>
                      <p className="text-gray-600">Perpaduan kurikulum nasional dengan pendidikan karakter islami</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-orange-900 mb-1">Tenaga Pendidik Berkualitas</div>
                      <p className="text-gray-600">Guru-guru berpengalaman dan bersertifikat profesional</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Globe className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-orange-900 mb-1">Fasilitas Modern</div>
                      <p className="text-gray-600">Ruang kelas nyaman, laboratorium, perpustakaan, dan area bermain</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-1 lg:order-2"
              >
                <img alt="Siswa Sekolah Syakila belajar di kelas modern" className="rounded-3xl shadow-2xl w-full h-[500px] object-cover" src={syakilaImg} />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Bentala Foundation */}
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
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Bentala Foundation
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                {bentalaDesc}
              </p>
            </motion.div>

            {/* Sponsorship Benefits */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  title: 'Biaya Pendidikan',
                  description: 'Mencakup SPP, buku, seragam, dan perlengkapan sekolah'
                },
                {
                  title: 'Dukungan Nutrisi',
                  description: 'Bantuan gizi dan makanan bergizi untuk tumbuh kembang optimal'
                },
                {
                  title: 'Bimbingan Belajar',
                  description: 'Program les tambahan dan mentoring untuk prestasi akademik'
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg text-center"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-orange-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Child Sponsorship Profiles Removed */}
          </div>
        </section>

        {/* Syakila Institute */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <img alt="Pelatihan guru di Syakila Institute" className="rounded-3xl shadow-2xl w-full h-[500px] object-cover" src={instituteImg} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-6">
                  Syakila Institute
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  {instituteDesc}
                </p>
                <div className="space-y-4">
                  <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500">
                    <div className="font-semibold text-orange-900 mb-1">Pelatihan Metodologi Pengajaran</div>
                    <p className="text-gray-600">Workshop dan sertifikasi metode pengajaran modern dan efektif</p>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500">
                    <div className="font-semibold text-orange-900 mb-1">Pengembangan Kompetensi</div>
                    <p className="text-gray-600">Program berkelanjutan untuk meningkatkan skill dan pengetahuan guru</p>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500">
                    <div className="font-semibold text-orange-900 mb-1">Komunitas Pendidik</div>
                    <p className="text-gray-600">Jaringan kolaborasi dan berbagi praktik terbaik antar pendidik</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Kanza Training Center */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 lg:order-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-6">
                  Kanza Training Center
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  {kanzaDesc}
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Briefcase className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-orange-900 mb-1">Pelatihan Soft Skill & Hard Skill</div>
                      <p className="text-gray-600">Workshop dan kursus untuk meningkatkan kemampuan teknis dan interpersonal</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Code className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-orange-900 mb-1">Sertifikasi Kompetensi</div>
                      <p className="text-gray-600">Program sertifikasi yang diakui industri untuk menunjang karir</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Network className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-orange-900 mb-1">Penyaluran Kerja & Mentoring</div>
                      <p className="text-gray-600">Dukungan penempatan kerja dan bimbingan karir berkelanjutan</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-1 lg:order-2"
              >
                <img alt="Pelatihan di Kanza Training Center" className="rounded-3xl shadow-2xl w-full h-[500px] object-cover" src={kanzaImg} />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Other Programs */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Program Lainnya
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                {otherProgramsDesc}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Program Literasi Komunitas',
                  description: 'Perpustakaan keliling dan gerakan membaca untuk masyarakat sekitar',
                  icon: Book
                },
                {
                  title: 'Kelas Keterampilan',
                  description: 'Pelatihan keterampilan praktis untuk orang tua dan komunitas',
                  icon: Users
                },
                {
                  title: 'Bimbingan Konseling',
                  description: 'Layanan konseling psikologi untuk siswa dan keluarga',
                  icon: Heart
                },
                {
                  title: 'Program Beasiswa Prestasi',
                  description: 'Penghargaan untuk siswa berprestasi akademik dan non-akademik',
                  icon: Sparkles
                },
                {
                  title: 'Kegiatan Ekstrakurikuler',
                  description: 'Olahraga, seni, robotik, dan berbagai klub pengembangan minat',
                  icon: Globe
                },
                {
                  title: 'Parenting Class',
                  description: 'Edukasi pengasuhan untuk membangun keluarga yang harmonis',
                  icon: Heart
                }
              ].map((program, index) => {
                const Icon = program.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-orange-900 mb-3">{program.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{program.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ProgramsPage;