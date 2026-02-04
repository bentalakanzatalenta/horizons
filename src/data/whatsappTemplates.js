
const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
};

export const WHATSAPP_TEMPLATES = {
  ADMIN_NOTIFICATION: (data) => `*Baru: Permintaan Donasi/Kolaborasi*
  
Halo Admin, ada permintaan baru masuk dari website:

*Nama:* ${data.user_name}
*Email:* ${data.user_email}
*No. HP:* ${data.user_phone}
*Tipe:* ${data.donation_type}
*Nominal:* ${data.amount ? formatRupiah(data.amount) : '-'}
*Keterangan:* ${data.amount_description}

Mohon segera dicek di Dashboard Admin.`,

  REQUEST_PROOF: (data) => `Halo Kak ${data.user_name},

Terima kasih atas niat baiknya untuk berdonasi/berkolaborasi dengan Yayasan Bentala Kanza Talenta.

${data.amount ? `Nominal Donasi: ${formatRupiah(data.amount)}` : ''}

Untuk memproses donasi tipe *${data.donation_type}*, mohon kirimkan bukti transfer atau dokumen pendukung melalui pesan WhatsApp ini.

Terima kasih,
Admin Yayasan Bentala`,

  THANK_YOU: (data) => `Halo Kak ${data.user_name},

Alhamdulillah, donasi/kontribusi Anda telah kami terima dan verifikasi.

${data.amount ? `Nominal: ${formatRupiah(data.amount)}` : ''}

Kami ucapkan terima kasih yang sebesar-besarnya. Semoga menjadi amal jariyah yang tak terputus pahalanya.

Salam,
Yayasan Bentala Kanza Talenta`,

  CONTACT_USER: (data) => `Halo ${data.name}, terima kasih telah menghubungi kami.

Data Anda:
Atas Nama: ${data.name}
Email: ${data.email}
Pesan: ${data.message}

Silakan balas pesan ini untuk konfirmasi.`,

  DONATION_USER: (data) => `Halo ${data.name}, terima kasih telah mengisi form donasi.

Data Anda:
Atas Nama: ${data.name}
Nominal: ${data.amount ? formatRupiah(data.amount) : '-'}
Email: ${data.email}

Silakan balas pesan ini untuk konfirmasi dan kirimkan bukti transfer.`,

  VOLUNTEER_USER: (data) => `Halo ${data.name}, terima kasih telah mendaftar sebagai relawan.

Data Anda:
Atas Nama: ${data.name}
Bidang/Keterangan: ${data.field}
Email: ${data.email}

Silakan balas pesan ini untuk konfirmasi.`,

  PARTNERSHIP_USER: (data) => `Halo ${data.name}, terima kasih telah mengajukan kemitraan.

Data Anda:
Atas Nama: ${data.name}
Jenis: ${data.type}
Email: ${data.email}

Silakan balas pesan ini untuk konfirmasi.`,

  REMINDER: (data) => `Halo Kak ${data.user_name},

Kami ingin mengingatkan kembali mengenai rencana donasi/kolaborasi Anda.

${data.amount ? `Nominal: ${formatRupiah(data.amount)}` : ''}
Tipe: ${data.donation_type}

Apakah ada yang bisa kami bantu untuk proses selanjutnya?

Salam,
Yayasan Bentala Kanza Talenta`,

  CUSTOM: (data) => `Halo Kak ${data.user_name},

[Tulis pesan Anda di sini]

Salam,
Yayasan Bentala Kanza Talenta`
};
