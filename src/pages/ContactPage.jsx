
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Heart, DollarSign, Users, BookOpen, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import { WHATSAPP_TEMPLATES } from '@/data/whatsappTemplates';

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    donation_type: 'Donasi',
    amount: '',
    amount_description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatRupiah = (value) => {
    if (!value) return '';
    const numberString = value.replace(/[^,\d]/g, '').toString();
    const split = numberString.split(',');
    let sisa = split[0].length % 3;
    let rupiah = split[0].substr(0, sisa);
    const ribuan = split[0].substr(sisa).match(/\d{3}/gi);

    if (ribuan) {
      const separator = sisa ? '.' : '';
      rupiah += separator + ribuan.join('.');
    }

    return split[1] !== undefined ? rupiah + ',' + split[1] : rupiah;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'amount') {
      const rawValue = value.replace(/\./g, '');
      if (!isNaN(rawValue)) {
        setFormData({
          ...formData,
          amount: rawValue
        });
      }
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;
    return phoneRegex.test(phone.replace(/\s/g, '').replace(/-/g, ''));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validatePhone(formData.phone)) {
      toast({
        variant: "destructive",
        title: "Nomor Telepon Tidak Valid",
        description: "Mohon masukkan nomor WhatsApp yang valid (contoh: 08123456789).",
      });
      return;
    }

    if (formData.donation_type === 'Donasi' && (!formData.amount || parseInt(formData.amount) <= 0)) {
      toast({
        variant: "destructive",
        title: "Nominal Donasi Diperlukan",
        description: "Mohon masukkan nominal donasi yang valid.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Save to Database - Explicitly using donations table
      const { error: dbError } = await supabase
        .from('donations')
        .insert({
          user_name: formData.name,
          user_email: formData.email,
          user_phone: formData.phone,
          donation_type: formData.donation_type, // 'Donasi' or whatever selected
          amount: formData.amount ? parseInt(formData.amount) : null,
          amount_description: formData.amount_description,
          status: 'on progress'
        });

      if (dbError) throw dbError;

      // 2. Send WhatsApp Notification
      const userMessage = WHATSAPP_TEMPLATES.DONATION_USER({
        name: formData.name,
        amount: formData.amount,
        type: formData.donation_type,
        email: formData.email
      });

      const { error: edgeError } = await supabase.functions.invoke('send-whatsapp-message', {
        body: JSON.stringify({
          target: formData.phone,
          message: userMessage,
          countryCode: '62'
        })
      });

      if (edgeError) {
        console.error('Failed to send WhatsApp notification', edgeError);
      }

      toast({
        title: "Pesan Terkirim!",
        description: "Permintaan Anda telah kami terima. Silakan cek WhatsApp Anda untuk konfirmasi.",
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        donation_type: 'Donasi',
        amount: '',
        amount_description: ''
      });

    } catch (error) {
      console.error('Submission error:', error);
      toast({
        variant: "destructive",
        title: "Gagal Mengirim",
        description: "Terjadi kesalahan sistem. Silakan coba lagi atau hubungi kami langsung via WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const waysToDonate = [
    { icon: Heart, title: 'Sponsor Anak', description: 'Dukung pendidikan seorang anak secara berkelanjutan', amount: 'Mulai dari Rp 500.000/bulan' },
    { icon: DollarSign, title: 'Donasi Umum', description: 'Berkontribusi untuk keseluruhan program yayasan', amount: 'Nominal bebas' },
    { icon: BookOpen, title: 'Donasi Fasilitas', description: 'Bantuan berupa buku, alat tulis, dan perlengkapan sekolah', amount: 'Barang atau dana' },
    { icon: Users, title: 'Menjadi Relawan', description: 'Berbagi waktu dan keahlian untuk program kami', amount: 'Waktu dan komitmen' }
  ];

  return (
    <>
      <Helmet>
        <title>Kontak & Bergabung - Yayasan Bentala Kanza Talenta</title>
        <meta name="description" content="Hubungi Yayasan Bentala Kanza Talenta atau bergabung sebagai donatur dan relawan." />
      </Helmet>

      <div className="min-h-screen">
        <section className="relative py-20 bg-gradient-to-br from-orange-100 via-amber-50 to-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-900 mb-6">Mari Bergabung Bersama Kami</h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">Setiap kontribusi Anda membuat perbedaan nyata dalam kehidupan anak-anak Indonesia</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">Cara Berkontribusi</h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">Berbagai cara untuk Anda turut serta dalam misi kami</p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {waysToDonate.map((way, index) => {
                const Icon = way.icon;
                return (
                  <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 group">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-orange-900 mb-3">{way.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{way.description}</p>
                    <div className="text-orange-600 font-semibold text-sm">{way.amount}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
                  <h2 className="text-3xl font-bold text-orange-900 mb-6">Hubungi Kami</h2>
                  <p className="text-gray-700 mb-8">Isi formulir ini untuk mengajukan donasi, kemitraan, atau menjadi relawan.</p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" placeholder="Nama Anda" required />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" placeholder="email@contoh.com" required />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">No. WhatsApp</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500" placeholder="0812xxxxxxx" required />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tipe Kontribusi</label>
                      <select name="donation_type" value={formData.donation_type} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 bg-white">
                        <option value="Donasi">Donasi</option>
                        <option value="Partnership">Partnership / Kemitraan</option>
                        <option value="Volunteer">Relawan</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                    {formData.donation_type === 'Donasi' && (
                      <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">Nominal Donasi (Rp)</label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-gray-500">Rp.</span>
                          <input
                            type="text"
                            name="amount"
                            value={formData.amount ? formatRupiah(formData.amount.toString()) : ''}
                            onChange={handleChange}
                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 font-medium text-gray-900"
                            placeholder="0"
                            required
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor="amount_description" className="block text-sm font-medium text-gray-700 mb-2">Deskripsi / Pesan</label>
                      <textarea name="amount_description" value={formData.amount_description} onChange={handleChange} rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 resize-none" placeholder="Jelaskan detail donasi atau pesan Anda..." required />
                    </div>

                    <Button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-lg" size="lg">
                      {isSubmitting ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Mengirim...</> : <>Kirim Pesan <Send className="ml-2 h-5 w-5" /></>}
                    </Button>
                  </form>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8">
                <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
                  <h2 className="text-3xl font-bold text-orange-900 mb-8">Informasi Kontak</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4"><div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0"><MapPin className="w-6 h-6 text-white" /></div><div><div className="font-semibold text-orange-900 mb-1">Alamat</div><p className="text-gray-600 leading-relaxed">Dusun Cilempung, RT.01/RW.07<br />Pasirjaya, Cilamaya Kulon<br />Karawang, Jawa Barat 41384</p></div></div>
                    <div className="flex items-start space-x-4"><div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0"><Phone className="w-6 h-6 text-white" /></div><div><div className="font-semibold text-orange-900 mb-1">Telepon</div><p className="text-gray-600">+62 812-3456-7890</p><p className="text-gray-600">WhatsApp Available</p></div></div>
                    <div className="flex items-start space-x-4"><div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0"><Mail className="w-6 h-6 text-white" /></div><div><div className="font-semibold text-orange-900 mb-1">Email</div><p className="text-gray-600">info@bentalakanza.org</p></div></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactPage;
