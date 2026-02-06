
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Scale,
  FileText,
  Building2,
  MapPin,
  ShieldCheck,
  UserCheck,
  Users,
  Eye,
  BarChart3,
  Download,
  Mail,
  Phone,
  CheckCircle,
  Gavel,
  ScrollText,
  Landmark
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

import { useSiteContent } from '@/hooks/useSiteContent';

const LegalPage = () => {
  const { toast } = useToast();
  const { getContent } = useSiteContent();
  const legalContent = getContent('legal_content', {});

  const heroTitleText = legalContent.hero_title;
  const heroDescText = legalContent.hero_desc || "Informasi status hukum, kepatuhan regulasi, dan komitmen kami terhadap tata kelola organisasi yang akuntabel.";
  const identityIntroText = legalContent.identity_intro || "Yayasan Bentala Kanza Talenta adalah lembaga yang sah secara hukum dan beroperasi sepenuhnya di bawah regulasi Republik Indonesia. Kami menjunjung tinggi prinsip transparansi dan akuntabilitas dalam setiap aspek tata kelola, memastikan bahwa setiap amanah yang kami terima dikelola sesuai dengan ketentuan perundang-undangan yang berlaku.";

  const handleDownload = (docName) => {
    toast({
      title: "Permintaan Unduhan",
      description: `Sedang menyiapkan dokumen: ${docName}.`,
    });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Legal & Formal - Yayasan Bentala Kanza Talenta</title>
        <meta name="description" content="Informasi legalitas, status hukum, dan struktur organisasi Yayasan Bentala Kanza Talenta sebagai wujud kepatuhan dan tata kelola yang transparan." />
      </Helmet>

      <div className="min-h-screen bg-stone-50 font-sans">

        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-stone-900 via-stone-800 to-orange-900 overflow-hidden text-white">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center p-4 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20"
            >
              <Scale className="w-8 h-8 text-orange-400" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6"
            >
              {heroTitleText ? heroTitleText : (
                <>
                  Legal & Formal <br />
                  <span className="text-orange-200">Yayasan Bentala Kanza Talenta</span>
                </>
              )}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-stone-300 max-w-2xl mx-auto font-light"
            >
              {heroDescText}
            </motion.p>
          </div>
        </section>

        {/* Legal Statement */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full mb-8"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Pernyataan Hukum</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {identityIntroText}
              </p>

            </motion.div>
          </div>
        </section>

        {/* Legal Identity */}
        <section className="py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Identitas Hukum Yayasan</h2>
              <p className="text-gray-600">Detail legalitas dan administrasi resmi lembaga</p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                { icon: Building2, label: "Nama Resmi", value: "Yayasan Bentala Kanza Talenta" },
                { icon: Landmark, label: "Bentuk Badan Hukum", value: "Yayasan" },
                { icon: ScrollText, label: "Akta Pendirian", value: "No. 08, Tanggal 18 Juli 2024" },
                { icon: Gavel, label: "Notaris", value: "Lufi Herawati, S.H., M.Kn." },
                { icon: ShieldCheck, label: "SK Kemenkumham", value: "AHU-0010899.AH.01.04 Tahun 2024" },
                { icon: FileText, label: "NPWP", value: "12.345.678.9-123.000" }, // Placeholder NPWP
                { icon: MapPin, label: "Domisili Hukum", value: "Dusun Cilempung, RT.01/RW.07, Pasirjaya, Cilamaya Kulon, Karawang, Jawa Barat 41384", fullWidth: true }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-stone-100 ${item.fullWidth ? 'md:col-span-2 lg:col-span-3' : ''}`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-orange-50 rounded-lg text-orange-600 shrink-0">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-stone-500 mb-1">{item.label}</p>
                      <p className="text-lg font-semibold text-gray-900 break-words">{item.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Scope of Activities */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Ruang Lingkup Kegiatan</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Yayasan berfokus pada kegiatan sosial, pendidikan, dan kemanusiaan yang diimplementasikan melalui empat unit utama.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Sekolah Syakila", icon: Building2, link: "/sekolah-syakila", desc: "Lembaga pendidikan formal dan non-formal berbasis fitrah." },
                { name: "Syakila Institute", icon: FileText, link: "/syakila-institute", desc: "Pusat kajian, literasi, dan pengembangan kurikulum." },
                { name: "Kanza Talenta Center", icon: Users, link: "/kanza-training-center", desc: "Pusat asesmen bakat dan pelatihan keterampilan." },
                { name: "Bentala Foundation", icon: ShieldCheck, link: "/bentala-foundation", desc: "Unit filantropi dan kepedulian sosial kemasyarakatan." }
              ].map((unit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={unit.link} className="block group h-full">
                    <div className="bg-stone-50 rounded-xl p-6 h-full border border-stone-100 hover:border-orange-200 hover:bg-orange-50/50 transition-all duration-300 flex flex-col items-center text-center">
                      <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-orange-600 group-hover:scale-110 transition-transform">
                        <unit.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-700">{unit.name}</h3>
                      <p className="text-sm text-gray-600">{unit.desc}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Organizational Structure */}
        <section className="py-20 bg-stone-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold mb-4">Struktur Organ Yayasan</h2>
              <p className="text-stone-400">Susunan pengurus yang bertanggung jawab atas tata kelola yayasan</p>
            </motion.div>

            <div className="space-y-8">
              {/* Pembina */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-stone-800/50 p-6 rounded-xl border border-stone-700 backdrop-blur-sm"
              >
                <div className="flex items-center mb-4 pb-4 border-b border-stone-700">
                  <UserCheck className="w-6 h-6 text-orange-500 mr-3" />
                  <h3 className="text-xl font-bold text-orange-100">Dewan Pembina</h3>
                </div>
                <ul className="space-y-2 text-stone-300 ml-9">
                  <li>• Dr. Akbar K. Setiawan, M.Hum.</li>
                  <li>• Drs. Ghozali Mukri Lc,. M.A</li>
                </ul>
              </motion.div>

              {/* Pengurus */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-stone-800/50 p-6 rounded-xl border border-stone-700 backdrop-blur-sm"
              >
                <div className="flex items-center mb-4 pb-4 border-b border-stone-700">
                  <Users className="w-6 h-6 text-amber-500 mr-3" />
                  <h3 className="text-xl font-bold text-amber-100">Pengurus Harian</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4 ml-9 text-stone-300">
                  <div>
                    <span className="block text-sm text-stone-500">Ketua</span>
                    <span className="font-medium">Budi Hadiastuti S.Pd.</span>
                  </div>
                  <div>
                    <span className="block text-sm text-stone-500">Sekretaris</span>
                    <span className="font-medium">[Nama Sekretaris]</span>
                  </div>
                  <div>
                    <span className="block text-sm text-stone-500">Bendahara</span>
                    <span className="font-medium">[Nama Bendahara]</span>
                  </div>
                </div>
              </motion.div>

              {/* Pengawas */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-stone-800/50 p-6 rounded-xl border border-stone-700 backdrop-blur-sm"
              >
                <div className="flex items-center mb-4 pb-4 border-b border-stone-700">
                  <Eye className="w-6 h-6 text-yellow-500 mr-3" />
                  <h3 className="text-xl font-bold text-yellow-100">Dewan Pengawas</h3>
                </div>
                <ul className="space-y-2 text-stone-300 ml-9">
                  <li>• [Nama Pengawas]</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Compliance & Accountability */}
        <section className="py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Kepatuhan & Akuntabilitas</h2>
              <p className="text-gray-600">Pilar komitmen kami dalam menjalankan amanah organisasi</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: CheckCircle, title: "Kepatuhan Hukum", desc: "Menjalankan operasional sesuai regulasi pemerintah dan undang-undang yayasan yang berlaku." },
                { icon: ShieldCheck, title: "Tata Kelola Baik", desc: "Menerapkan prinsip Good Corporate Governance dalam setiap pengambilan keputusan." },
                { icon: BarChart3, title: "Pelaporan Rutin", desc: "Menyusun laporan kegiatan dan keuangan secara berkala, akurat, dan dapat dipertanggungjawabkan." },
                { icon: Eye, title: "Transparansi Publik", desc: "Membuka akses informasi publik mengenai program dan pengelolaan dana kepada masyarakat." }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-stone-100 text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-600">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Legal Documents */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Dokumen Legal</h2>
              <p className="text-gray-600">Unduhan salinan dokumen legalitas dasar yayasan</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Salinan Akta Pendirian (Ringkasan)", type: "PDF Document", size: "1.2 MB" },
                { title: "SK Kemenkumham RI", type: "PDF Document", size: "850 KB" }
              ].map((doc, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="flex items-center justify-between p-6 bg-stone-50 rounded-xl border border-stone-200 shadow-sm"
                >
                  <div className="flex items-center space-x-4">
                    <FileText className="w-10 h-10 text-stone-400" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm md:text-base">{doc.title}</h4>
                      <p className="text-xs text-stone-500">{doc.type} • {doc.size}</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0 ml-4 border-orange-200 text-orange-700 hover:bg-orange-50 hover:text-orange-800"
                    onClick={() => handleDownload(doc.title)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Unduh
                  </Button>
                </motion.div>
              ))}
            </div>

            <p className="text-center text-xs text-stone-500 mt-8 italic">
              * Dokumen lengkap lainnya dapat diakses melalui permohonan resmi tertulis ke kantor sekretariat yayasan untuk keperluan verifikasi atau audit.
            </p>
          </div>
        </section>

        {/* Official Contact */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="p-8 md:p-12 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Kontak Resmi Sekretariat</h2>

                <div className="grid md:grid-cols-3 gap-8">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 text-orange-600">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Alamat Kantor</h4>
                    <p className="text-sm text-gray-600">
                      Dusun Cilempung, RT.01/RW.07, Pasirjaya, Cilamaya Kulon, Karawang, Jawa Barat 41384
                    </p>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 text-orange-600">
                      <Mail className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Email Resmi</h4>
                    <a href="mailto:admin@bentalakanza.org" className="text-sm text-orange-600 hover:text-orange-700 hover:underline">
                      admin@bentalakanza.org
                    </a>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 text-orange-600">
                      <Phone className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Administrasi</h4>
                    <a href="tel:+6281234567890" className="text-sm text-orange-600 hover:text-orange-700 hover:underline">
                      +62 812-3456-7890
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
};

export default LegalPage;
