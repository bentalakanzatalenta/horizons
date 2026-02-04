
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, HeartHandshake as Handshake, Users, CreditCard, QrCode, Mail, Phone, Clock, MapPin, Send, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import { WHATSAPP_TEMPLATES } from '@/data/whatsappTemplates';

const ContactJoinPage = () => {
  const { toast } = useToast();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    donation_type: 'Donasi',
    amount: '',
    amount_description: '',
    payment_method: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [siteData, setSiteData] = useState({
    banks: [],
    qris: { image_url: '', instruction: '' },
    contact: { email: '', phone: '', address: '', operational_hours: '' }
  });

  // Fetch Site Settings
  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from('site_settings').select('*');
      if (data) {
        const newData = { ...siteData };
        data.forEach(item => {
          if (item.key === 'bank_accounts') newData.banks = item.value || [];
          if (item.key === 'qris_data') newData.qris = item.value || {};
          if (item.key === 'contact_info') newData.contact = item.value || {};
        });
        setSiteData(newData);
      }
    };
    fetchSettings();
  }, []);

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

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    if (name === 'amount') {
      const rawValue = value.replace(/\./g, '');
      if (!isNaN(rawValue)) {
        setFormState({
          ...formState,
          amount: rawValue
        });
      }
    } else {
      setFormState({ ...formState, [name]: value });
    }
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;
    return phoneRegex.test(phone.replace(/\s/g, '').replace(/-/g, ''));
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getDescriptionLabel = () => {
    switch (formState.donation_type) {
      case 'Volunteer': return 'Bidang Minat / Keahlian';
      case 'Partnership': return 'Jenis Kemitraan yang Diajukan';
      case 'Pertanyaan': return 'Pertanyaan Anda';
      case 'Donasi': return 'Pesan / Doa (Opsional)';
      default: return 'Pesan / Deskripsi';
    }
  };

  const getDescriptionPlaceholder = () => {
    switch (formState.donation_type) {
      case 'Volunteer': return 'Contoh: Pendidikan, Kesehatan, Desain Grafis...';
      case 'Partnership': return 'Contoh: CSR Perusahaan, Kerjasama Event...';
      default: return 'Tuliskan pesan Anda di sini...';
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!validatePhone(formState.phone)) {
      toast({
        variant: "destructive",
        title: "Nomor Telepon Tidak Valid",
        description: "Mohon masukkan nomor WhatsApp yang valid (contoh: 08123456789).",
      });
      return;
    }

    if (formState.donation_type === 'Donasi' && (!formState.amount || parseInt(formState.amount) <= 0)) {
      toast({
        variant: "destructive",
        title: "Nominal Donasi Diperlukan",
        description: "Mohon masukkan nominal donasi yang valid.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Save to Database - using donations table
      // Note: payment_method column must exist in DB
      const { error: dbError } = await supabase
        .from('donations')
        .insert({
          user_name: formState.name,
          user_email: formState.email,
          user_phone: formState.phone,
          donation_type: formState.donation_type,
          amount: formState.amount ? parseInt(formState.amount) : null,
          amount_description: formState.amount_description,
          payment_method: formState.payment_method || null,
          status: 'on progress'
        });

      if (dbError) throw dbError;

      // 2. Determine Template and Send WhatsApp
      let waMessage = '';
      if (formState.donation_type === 'Donasi') {
        waMessage = WHATSAPP_TEMPLATES.DONATION_USER({
          name: formState.name,
          amount: formState.amount,
          type: formState.donation_type,
          email: formState.email
        });
      } else if (formState.donation_type === 'Volunteer') {
        waMessage = WHATSAPP_TEMPLATES.VOLUNTEER_USER({
          name: formState.name,
          field: formState.amount_description,
          email: formState.email
        });
      } else if (formState.donation_type === 'Partnership') {
        waMessage = WHATSAPP_TEMPLATES.PARTNERSHIP_USER({
          name: formState.name,
          type: formState.amount_description,
          email: formState.email
        });
      } else {
        waMessage = WHATSAPP_TEMPLATES.CONTACT_USER({
          name: formState.name,
          email: formState.email,
          message: formState.amount_description
        });
      }

      // Add payment method info to WA message if donasi
      if (formState.donation_type === 'Donasi' && formState.payment_method) {
        let paymentDetail = formState.payment_method;

        // Find if it matches a bank to get account holder
        const selectedBank = siteData.banks.find(b =>
          `${b.bank_name} - ${b.account_number}` === formState.payment_method
        );

        if (selectedBank) {
          paymentDetail += ` (a.n ${selectedBank.account_holder})`;
        } else if (formState.payment_method === 'QRIS' && siteData.qris.instruction) {
          // Optional: Add QRIS instruction if needed, or just leave as is
        }

        waMessage += `\n\nMetode Pembayaran: ${paymentDetail}`;
      }

      await supabase.functions.invoke('send-whatsapp-message', {
        body: JSON.stringify({
          target: formState.phone,
          message: waMessage,
          countryCode: '62'
        })
      });

      toast({
        title: "Pesan Terkirim!",
        description: "Terima kasih. Silakan cek WhatsApp Anda untuk konfirmasi.",
      });

      // Reset Form
      setFormState({
        name: '',
        email: '',
        phone: '',
        donation_type: 'Donasi',
        amount: '',
        amount_description: '',
        payment_method: ''
      });

    } catch (error) {
      console.error('Submission error:', error);
      toast({
        variant: "destructive",
        title: "Gagal Mengirim",
        description: "Terjadi kesalahan sistem.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Kontak & Bergabung - Yayasan Bentala Kanza Talenta</title>
        <meta name="description" content="Bergabunglah dengan Yayasan Bentala Kanza Talenta melalui donasi, kemitraan, atau relawan." />
      </Helmet>

      <div className="min-h-screen bg-stone-50 font-sans">
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1637622124152-33adfabcc923" alt="Community Collaboration" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-800/80 to-orange-900/60 mix-blend-multiply"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">Kontak & <span className="text-orange-400">Bergabung</span></h1>
              <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-3xl mx-auto font-light leading-relaxed">Mari terhubung, berkolaborasi, dan bertumbuh bersama.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={() => scrollToSection('donation-section')} size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-6 rounded-full shadow-lg text-lg transition-all hover:scale-105"><Heart className="mr-2 h-5 w-5" />Donasi Sekarang</Button>
                <Button onClick={() => scrollToSection('contact-form')} variant="outline" size="lg" className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white/20 px-8 py-6 rounded-full text-lg transition-all"><Mail className="mr-2 h-5 w-5" />Hubungi Tim Kami</Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-white relative -mt-20 z-20 rounded-t-[3rem]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {[{ icon: Heart, title: "Donasi & Dukungan", desc: "Mendukung program pendidikan, sosial, dan kemanusiaan.", action: "Donasi Sekarang", target: "donation-section", color: "bg-orange-100 text-orange-600" },
              { icon: Handshake, title: "Kolaborasi & Kemitraan", desc: "Membangun sinergi strategis untuk institusi.", action: "Ajukan Kemitraan", target: "contact-form", color: "bg-amber-100 text-amber-600" },
              { icon: Users, title: "Relawan & Kontributor", desc: "Terlibat langsung dalam kegiatan lapangan.", action: "Gabung Relawan", target: "contact-form", color: "bg-stone-100 text-stone-600" }]
                .map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ y: -10, scale: 1.02 }} className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-stone-100 flex flex-col items-center text-center group">
                    <div className={`w-16 h-16 ${card.color} rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}><card.icon className="w-8 h-8" /></div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
                    <p className="text-gray-600 mb-8 flex-grow leading-relaxed">{card.desc}</p>
                    <Button variant="outline" className="w-full border-orange-200 text-orange-700 hover:bg-orange-50 hover:text-orange-800" onClick={() => scrollToSection(card.target)}>{card.action}<ArrowRight className="ml-2 w-4 h-4" /></Button>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>

        <section id="donation-section" className="py-20 bg-gradient-to-b from-orange-50 to-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-100">
              <div className="bg-orange-600 py-6 px-8 text-white"><h2 className="text-2xl md:text-3xl font-bold mb-2">Salurkan Kebaikan Anda</h2><p className="text-orange-100">Pilih metode donasi yang paling nyaman untuk Anda</p></div>
              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-start mb-10">

                  {/* Bank Transfer List */}
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 text-left">
                    <div className="flex items-center mb-4"><CreditCard className="w-6 h-6 text-orange-600 mr-3" /><h3 className="font-bold text-gray-900">Transfer Bank</h3></div>
                    <div className="space-y-4">
                      {siteData.banks.length > 0 ? siteData.banks.map((bank, idx) => (
                        <div key={idx} className="pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                          <p className="text-xs text-gray-500 uppercase tracking-wide">{bank.bank_name}</p>
                          <p className="text-xl font-mono font-bold text-gray-800 tracking-wider mb-1">{bank.account_number}</p>
                          <p className="text-sm text-gray-600">a.n {bank.account_holder}</p>
                        </div>
                      )) : (
                        <p className="text-sm text-gray-500">Belum ada data rekening.</p>
                      )}
                    </div>
                  </div>

                  {/* QRIS */}
                  <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 text-left flex flex-col items-center">
                    <div className="flex items-center mb-4 w-full"><QrCode className="w-6 h-6 text-orange-600 mr-3" /><h3 className="font-bold text-gray-900">Scan QRIS</h3></div>
                    <div className="bg-white p-4 rounded-lg shadow-sm mb-2 w-full flex justify-center">
                      <div className="w-48 h-48 bg-stone-100 border border-stone-200 flex items-center justify-center text-xs text-gray-400 text-center p-2 overflow-hidden">
                        {siteData.qris.image_url ? (
                          <img src={siteData.qris.image_url} alt="QRIS Code" className="w-full h-full object-contain" />
                        ) : (
                          <span>[QRIS CODE]</span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 text-center">{siteData.qris.instruction || 'Scan untuk donasi'}</p>
                  </div>
                </div>
                <div className="flex flex-col items-center space-y-4"><Button size="lg" onClick={() => scrollToSection('contact-form')} className="bg-orange-600 hover:bg-orange-700 text-white w-full md:w-auto px-12 py-6 text-lg rounded-full shadow-lg">Konfirmasi Donasi</Button></div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="contact-form" className="py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-stone-100">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Kirim Pesan</h2>
                  <p className="text-gray-600 mb-8">Silakan isi formulir di bawah ini untuk pertanyaan, tawaran kerjasama, atau konfirmasi donasi.</p>

                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label><input type="text" name="name" required value={formState.name} onChange={handleFormChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500" placeholder="Nama Anda" /></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">Email</label><input type="email" name="email" required value={formState.email} onChange={handleFormChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500" placeholder="email@contoh.com" /></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">No. WhatsApp</label><input type="tel" name="phone" required value={formState.phone} onChange={handleFormChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500" placeholder="0812xxxxxxx" /></div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Keperluan / Tipe</label>
                      <select name="donation_type" value={formState.donation_type} onChange={handleFormChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 bg-white">
                        <option value="Donasi">Donasi</option>
                        <option value="Partnership">Kemitraan & CSR</option>
                        <option value="Volunteer">Relawan</option>
                        <option value="Pertanyaan">Pertanyaan Umum</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                    {formState.donation_type === 'Donasi' && (
                      <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                        {/* Payment Method Selection */}
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Metode Pembayaran</label>
                          <select
                            name="payment_method"
                            value={formState.payment_method}
                            onChange={handleFormChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 bg-white"
                          >
                            <option value="">-- Pilih Metode --</option>
                            {siteData.banks.map((b, i) => (
                              <option key={i} value={`${b.bank_name} - ${b.account_number}`}>Transfer {b.bank_name}</option>
                            ))}
                            <option value="QRIS">QRIS</option>
                            <option value="Tunai / Lainnya">Tunai / Lainnya</option>
                          </select>
                        </div>

                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">Nominal Donasi (Rp)</label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-gray-500">Rp.</span>
                          <input
                            type="text"
                            name="amount"
                            value={formState.amount ? formatRupiah(formState.amount.toString()) : ''}
                            onChange={handleFormChange}
                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 font-medium text-gray-900"
                            placeholder="0"
                            required
                          />
                        </div>
                      </div>
                    )}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{getDescriptionLabel()}</label>
                      <textarea
                        name="amount_description"
                        required
                        rows={4}
                        value={formState.amount_description}
                        onChange={handleFormChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 resize-none"
                        placeholder={getDescriptionPlaceholder()}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-stone-800 hover:bg-stone-900 text-white py-6 text-lg rounded-xl" disabled={isSubmitting}>
                      {isSubmitting ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Mengirim...</> : <>Kirim Pesan <Send className="ml-2 w-4 h-4" /></>}
                    </Button>
                  </form>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
                <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-8 rounded-2xl shadow-lg text-white">
                  <h3 className="text-2xl font-bold mb-6">Informasi Kontak</h3>
                  <div className="space-y-6">
                    <a href={`mailto:${siteData.contact.email || 'info@bentalakanza.org'}`} className="flex items-start group"><div className="bg-white/20 p-3 rounded-lg mr-4 group-hover:bg-white/30 transition-colors"><Mail className="w-6 h-6" /></div><div><p className="text-orange-100 text-sm">Email Resmi</p><p className="font-semibold text-lg">{siteData.contact.email || 'info@bentalakanza.org'}</p></div></a>
                    <a href="#" className="flex items-start group"><div className="bg-white/20 p-3 rounded-lg mr-4 group-hover:bg-white/30 transition-colors"><Phone className="w-6 h-6" /></div><div><p className="text-orange-100 text-sm">WhatsApp Admin</p><p className="font-semibold text-lg">{siteData.contact.phone || '+62 812-3456-7890'}</p></div></a>
                    <div className="flex items-start"><div className="bg-white/20 p-3 rounded-lg mr-4"><Clock className="w-6 h-6" /></div><div><p className="text-orange-100 text-sm">Jam Operasional</p><p className="font-semibold">{siteData.contact.operational_hours || 'Senin - Jumat: 08.00 - 16.00 WIB'}</p><p className="text-sm opacity-90">Sabtu - Minggu: Tutup</p></div></div>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-md border border-stone-100"><div className="flex items-center mb-6"><MapPin className="w-6 h-6 text-orange-600 mr-3" /><h3 className="text-xl font-bold text-gray-900">Lokasi Kantor</h3></div><p className="text-gray-600 leading-relaxed mb-6">{(siteData.contact.address) || 'Dusun Cilempung, RT.01/RW.07, Pasirjaya, Cilamaya Kulon, Kabupaten Karawang, Jawa Barat 41384'}</p></div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactJoinPage;

