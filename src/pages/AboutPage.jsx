import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Eye, Sprout, UserCheck, Leaf, HeartHandshake } from 'lucide-react';
import { useSiteContent } from '@/hooks/useSiteContent';
const AboutPage = () => {
  const values = [{
    icon: Sprout,
    title: 'Berbasis Fitrah',
    description: 'Menjadikan fitrah manusia sebagai landasan utama dalam setiap program, menghargai tahapan tumbuh kembang alami, serta merawat potensi unik setiap individu agar berkembang optimal.'
  }, {
    icon: UserCheck,
    title: 'Utuh dan Berdaya',
    description: 'Membangun manusia seutuhnya yang sehat secara fisik dan mental, memiliki integritas spiritual, serta berdaya dengan keterampilan hidup untuk mandiri dan berkarya.'
  }, {
    icon: Leaf,
    title: 'Berkelanjutan',
    description: 'Berkomitmen pada prinsip keberlanjutan dalam setiap aspek pengelolaan, menjaga kelestarian lingkungan, dan memastikan program memberikan dampak positif jangka panjang antar generasi.'
  }, {
    icon: HeartHandshake,
    title: 'Berdampak dan Bermartabat',
    description: 'Mendedikasikan setiap upaya untuk memberikan dampak sosial yang luas dan nyata, dilakukan dengan cara-cara yang memuliakan harkat martabat manusia serta profesional.'
  }];

  const { getContent } = useSiteContent();
  const aboutContent = getContent('about_content', {});
  const heroDesc = aboutContent.about_hero_desc || "Perjalanan kami dalam membangun masa depan cerah untuk anak-anak Indonesia";
  const story1 = aboutContent.about_story_1 || "Yayasan Bentala Kanza Talenta berdiri dengan tujuan untuk berperan aktif dalam bidang pendidikan, dakwah, dan sosial sebagai ikhtiar membangun manusia yang berdaya dan peradaban yang berkelanjutan. Kami meyakini bahwa perubahan besar berawal dari proses pendidikan yang memanusiakan, dakwah yang mencerahkan, serta kepedulian sosial yang berkelanjutan.";
  const story2 = aboutContent.about_story_2 || "Dimulai dari sebuah kelas kecil dengan segelintir siswa, kini kami telah berkembang menjadi institusi pendidikan yang melayani puluhan siswa dan memiliki beberapa program.";
  const story3 = aboutContent.about_story_3 || "Melalui berbagai program pembelajaran, penguatan nilai, dan aksi sosial, kami berupaya mendampingi individu dan masyarakat agar tumbuh sesuai fitrahnya, memiliki ketahanan mental, serta mampu berperan aktif dalam kehidupan. Dengan semangat kolaborasi dan keberlanjutan, Yayasan Bentala Kanza Talenta terus melangkah untuk menghadirkan dampak nyata bagi generasi Indonesia.";
  const visionFull = aboutContent.about_vision || "Menjadi yayasan yang berperan aktif dalam pendidikan, dakwah, dan sosial untuk membangun manusia berdaya dan peradaban yang berkelanjutan.";
  return <>
    <Helmet>
      <title>Tentang Kami - Yayasan Bentala Kanza Talenta</title>
      <meta name="description" content="Pelajari lebih lanjut tentang Yayasan Bentala Kanza Talenta, visi, misi, dan nilai-nilai yang kami pegang dalam memberikan pendidikan berkualitas bagi anak-anak Indonesia." />
    </Helmet>

    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-orange-100 via-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }} className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-900 mb-6">
              Tentang Kami
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              {heroDesc}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.8
            }}>
              <img alt="Pendiri Yayasan Bentala Kanza Talenta bersama siswa" className="rounded-3xl shadow-2xl w-full h-[500px] object-cover" src="https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/untitled-design-1-aZL0g.png" />
            </motion.div>

            <motion.div initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.8
            }} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900">
                Kisah Kami
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">{story1}
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">{story2}</p>
              <p className="text-gray-700 leading-relaxed text-lg">{story3}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }} className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-orange-900 mb-6">Visi Kami</h2>
              <p className="text-gray-700 leading-relaxed text-lg">{visionFull}</p>
            </motion.div>

            <motion.div initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }} className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-orange-900 mb-6">Misi Kami</h2>
              <ul className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Mengembangkan pendidikan berbasis fitrah yang menghargai keunikan potensi, tahap perkembangan, dan kebutuhan psikologis setiap individu.</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Menghadirkan dakwah yang mencerahkan, membumi, dan relevan dengan kehidupan, melalui pendekatan edukatif, keteladanan, dan penguatan nilai-nilai kemanusiaan.</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Menjalankan program sosial dan kemanusiaan yang responsif, inklusif, dan berkelanjutan untuk memperkuat kepedulian dan ketahanan masyarakat.</span>

                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Mengintegrasikan prinsip pembangunan berkelanjutan (sustainable development) dalam setiap program sebagai komitmen terhadap keberlanjutan manusia, masyarakat, dan lingkungan.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Nilai-Nilai Kami
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Prinsip-prinsip yang menjadi landasan setiap langkah kami
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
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
              }} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-orange-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>;
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
            <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">Founder
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">Perintis Yayasan Bentala Kanza Talenta</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[{
              name: 'Budi Hadiastuti S.Pd.',
              role: 'Ketua Yayasan',
              image: 'https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/cfdc63d3d60ca26b1d4d5994247a6216.png'
            }, {
              name: 'Dr. Akbar K. Setiawan, M.Hum.',
              role: 'Pembina Yayasan',
              image: 'https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/52edccb24d1e25817d2e933bd88a1ca7.png'
            }, {
              name: 'Drs. Ghozali Mukri Lc,. M.A',
              role: 'Pembina Yayasan',
              image: 'https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/98311ed73c11139af0e7589795c20c17.png'
            }].map((member, index) => <motion.div key={index} initial={{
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
            }} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
              <img alt={member.name} className="w-full h-80 object-cover" src={member.image.startsWith('https://') ? member.image : "https://horizons-cdn.hostinger.com/afac8d79-9a42-4ad0-9162-193f0a4e344f/placeholder.png"} />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-orange-900 mb-2">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            </motion.div>)}
          </div>
        </div>
      </section>
    </div>
  </>;
};
export default AboutPage;