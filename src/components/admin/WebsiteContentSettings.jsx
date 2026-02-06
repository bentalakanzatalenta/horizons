
import React, { useState, useEffect } from 'react';
import { Save, Plus, Trash2, Loader2, Building, PenTool, Image as ImageIcon, MapPin, Phone, Mail, Clock, Home, Info, BookOpen, FileText, Scale, GraduationCap, Heart, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';

const WebsiteContentSettings = () => {
    const { toast } = useToast();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // State for all settings
    const [banks, setBanks] = useState([]);
    const [qris, setQris] = useState({ image_url: '', instruction: '' });
    const [contact, setContact] = useState({
        email: '',
        phone: '',
        whatsapp: '',
        operational_hours: ''
    });
    // New State for Home Page Content
    const [homeContent, setHomeContent] = useState({
        hero_title: '',
        hero_subtitle: '',
        hero_image: '',
        vision_text: ''
    });
    // New State for About Page Content
    const [aboutContent, setAboutContent] = useState({
        about_hero_desc: '',
        about_story_1: '',
        about_story_2: '',
        about_story_3: '',
        about_vision: ''
    });
    // New State for Programs Page Content
    const [programsContent, setProgramsContent] = useState({
        syakila_desc: '',
        syakila_img: '',
        bentala_desc: '',
        institute_desc: '',
        institute_img: '',
        kanza_desc: '',
        kanza_img: '',
        other_programs_desc: ''
    });

    // New State for Unit Pages
    const [sekolahSyakila, setSekolahSyakila] = useState({});
    const [syakilaInstitute, setSyakilaInstitute] = useState({});
    const [kanzaContent, setKanzaContent] = useState({});
    const [bentalaContent, setBentalaContent] = useState({});

    // New State for Report & Legal Pages
    const [annualReport, setAnnualReport] = useState({});
    const [financialReport, setFinancialReport] = useState({});
    const [legalContent, setLegalContent] = useState({});

    const fetchData = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase.from('site_settings').select('*');
            if (error) throw error;

            if (data) {
                data.forEach(item => {
                    if (item.key === 'bank_accounts') setBanks(item.value || []);
                    if (item.key === 'qris_data') setQris(item.value || { image_url: '', instruction: '' });
                    if (item.key === 'contact_info') setContact(item.value || {});
                    if (item.key === 'home_content') setHomeContent(item.value || {});
                    if (item.key === 'about_content') setAboutContent(item.value || {});
                    if (item.key === 'programs_content') setProgramsContent(item.value || {});

                    // Load new content
                    if (item.key === 'sekolah_syakila_content') setSekolahSyakila(item.value || {});
                    if (item.key === 'syakila_institute_content') setSyakilaInstitute(item.value || {});
                    if (item.key === 'kanza_content') setKanzaContent(item.value || {});
                    if (item.key === 'bentala_content') setBentalaContent(item.value || {});
                    if (item.key === 'annual_report_content') setAnnualReport(item.value || {});
                    if (item.key === 'financial_report_content') setFinancialReport(item.value || {});
                    if (item.key === 'legal_content') setLegalContent(item.value || {});
                });
            }
        } catch (error) {
            console.error('Error fetching settings:', error);
            toast({ variant: 'destructive', title: 'Error', description: 'Gagal memuat pengaturan.' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSave = async (key, value) => {
        setSaving(true);
        try {
            const { error } = await supabase
                .from('site_settings')
                .upsert({ key: key, value: value, updated_at: new Date().toISOString() }, { onConflict: 'key' });

            if (error) throw error;

            toast({ title: 'Tersimpan', description: 'Perubahan berhasil disimpan.' });
        } catch (error) {
            console.error('Error saving:', error);
            toast({ variant: 'destructive', title: 'Gagal', description: 'Gagal menyimpan perubahan.' });
        } finally {
            setSaving(false);
        }
    };

    // --- Bank Handlers ---
    const addBank = () => {
        setBanks([...banks, { bank_name: '', account_number: '', account_holder: '' }]);
    };

    const removeBank = (index) => {
        const newBanks = banks.filter((_, i) => i !== index);
        setBanks(newBanks);
    };

    const updateBank = (index, field, val) => {
        const newBanks = [...banks];
        newBanks[index] = { ...newBanks[index], [field]: val };
        setBanks(newBanks);
    };

    if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin text-orange-500" /></div>;

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-10">

            {/* 0. Halaman Beranda */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600"><Home className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Beranda</h2>
                            <p className="text-sm text-gray-500">Sesuaikan konten utama di halaman depan.</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('home_content', homeContent)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Utama (Hero Title)</label>
                        <input
                            value={homeContent.hero_title}
                            onChange={(e) => setHomeContent({ ...homeContent, hero_title: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            placeholder="Membersamai Anak Indonesia..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sub-Judul (Hero Description)</label>
                        <textarea
                            value={homeContent.hero_subtitle}
                            onChange={(e) => setHomeContent({ ...homeContent, hero_subtitle: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                            placeholder="Yayasan Bentala berupaya..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">URL Gambar Hero</label>
                        <input
                            value={homeContent.hero_image}
                            onChange={(e) => setHomeContent({ ...homeContent, hero_image: e.target.value })}
                            className="w-full p-2 border rounded-md text-sm"
                            placeholder="https://..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Teks Visi (Banner Oranye)</label>
                        <textarea
                            value={homeContent.vision_text}
                            onChange={(e) => setHomeContent({ ...homeContent, vision_text: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={2}
                            placeholder="🌱 VISI - Menumbuhkan generasi..."
                        />
                    </div>
                </div>
            </section>

            {/* 0.5 Halaman Tentang Kami */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg text-green-600"><Info className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Tentang Kami</h2>
                            <p className="text-sm text-gray-500">Sesuaikan konten teks di halaman tentang kami.</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('about_content', aboutContent)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Hero</label>
                        <textarea
                            value={aboutContent.about_hero_desc}
                            onChange={(e) => setAboutContent({ ...aboutContent, about_hero_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={2}
                            placeholder="Perjalanan kami dalam membangun..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kisah Kami (Paragraf 1)</label>
                        <textarea
                            value={aboutContent.about_story_1}
                            onChange={(e) => setAboutContent({ ...aboutContent, about_story_1: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={4}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kisah Kami (Paragraf 2)</label>
                        <textarea
                            value={aboutContent.about_story_2}
                            onChange={(e) => setAboutContent({ ...aboutContent, about_story_2: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={4}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kisah Kami (Paragraf 3)</label>
                        <textarea
                            value={aboutContent.about_story_3}
                            onChange={(e) => setAboutContent({ ...aboutContent, about_story_3: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={4}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Visi Kami (Lengkap)</label>
                        <textarea
                            value={aboutContent.about_vision}
                            onChange={(e) => setAboutContent({ ...aboutContent, about_vision: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                </div>
            </section>

            {/* 0.8 Halaman Program */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><BookOpen className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Program</h2>
                            <p className="text-sm text-gray-500">Sesuaikan deskripsi dan gambar program layanan.</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('programs_content', programsContent)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>

                <div className="space-y-6">
                    {/* Sekolah Syakila */}
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-3">Sekolah Syakila</h3>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Deskripsi Utama</label>
                                <textarea
                                    value={programsContent.syakila_desc}
                                    onChange={(e) => setProgramsContent({ ...programsContent, syakila_desc: e.target.value })}
                                    className="w-full p-2 border rounded-md text-sm"
                                    rows={3}
                                    placeholder="Sekolah Syakila adalah institusi pendidikan..."
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">URL Gambar</label>
                                <input
                                    value={programsContent.syakila_img}
                                    onChange={(e) => setProgramsContent({ ...programsContent, syakila_img: e.target.value })}
                                    className="w-full p-2 border rounded-md text-sm"
                                    placeholder="https://..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Bentala Foundation */}
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-3">Bentala Foundation</h3>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Deskripsi Utama</label>
                            <textarea
                                value={programsContent.bentala_desc}
                                onChange={(e) => setProgramsContent({ ...programsContent, bentala_desc: e.target.value })}
                                className="w-full p-2 border rounded-md text-sm"
                                rows={3}
                                placeholder="Program sponsorship anak..."
                            />
                        </div>
                    </div>

                    {/* Syakila Institute */}
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-3">Syakila Institute</h3>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Deskripsi Utama</label>
                                <textarea
                                    value={programsContent.institute_desc}
                                    onChange={(e) => setProgramsContent({ ...programsContent, institute_desc: e.target.value })}
                                    className="w-full p-2 border rounded-md text-sm"
                                    rows={3}
                                    placeholder="Lembaga pelatihan dan pengembangan..."
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">URL Gambar</label>
                                <input
                                    value={programsContent.institute_img}
                                    onChange={(e) => setProgramsContent({ ...programsContent, institute_img: e.target.value })}
                                    className="w-full p-2 border rounded-md text-sm"
                                    placeholder="https://..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Kanza Training Center */}
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-3">Kanza Training Center</h3>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Deskripsi Utama</label>
                                <textarea
                                    value={programsContent.kanza_desc}
                                    onChange={(e) => setProgramsContent({ ...programsContent, kanza_desc: e.target.value })}
                                    className="w-full p-2 border rounded-md text-sm"
                                    rows={3}
                                    placeholder="Pusat pelatihan terpadu..."
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">URL Gambar</label>
                                <input
                                    value={programsContent.kanza_img}
                                    onChange={(e) => setProgramsContent({ ...programsContent, kanza_img: e.target.value })}
                                    className="w-full p-2 border rounded-md text-sm"
                                    placeholder="https://..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Program Lainnya */}
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-3">Program Lainnya</h3>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Deskripsi Singkat (Subtitle)</label>
                            <textarea
                                value={programsContent.other_programs_desc}
                                onChange={(e) => setProgramsContent({ ...programsContent, other_programs_desc: e.target.value })}
                                className="w-full p-2 border rounded-md text-sm"
                                rows={2}
                                placeholder="Inisiatif tambahan untuk..."
                            />
                        </div>
                    </div>

                </div>
            </section>

            {/* Halaman Unit: Sekolah Syakila */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-100 rounded-lg text-orange-600"><GraduationCap className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Sekolah Syakila</h2>
                            <p className="text-sm text-gray-500">Konten untuk halaman Sekolah Syakila</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('sekolah_syakila_content', sekolahSyakila)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Hero (Ayat/Quote)</label>
                        <textarea
                            value={sekolahSyakila.hero_title || ''}
                            onChange={(e) => setSekolahSyakila({ ...sekolahSyakila, hero_title: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={2}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Hero</label>
                        <textarea
                            value={sekolahSyakila.hero_desc || ''}
                            onChange={(e) => setSekolahSyakila({ ...sekolahSyakila, hero_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Visi Sekolah</label>
                        <textarea
                            value={sekolahSyakila.vision_text || ''}
                            onChange={(e) => setSekolahSyakila({ ...sekolahSyakila, vision_text: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={2}
                        />
                    </div>
                </div>
            </section>

            {/* Halaman Unit: Syakila Institute */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><Building className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Syakila Institute</h2>
                            <p className="text-sm text-gray-500">Konten untuk halaman Syakila Institute</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('syakila_institute_content', syakilaInstitute)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Hero</label>
                        <input
                            value={syakilaInstitute.hero_title || ''}
                            onChange={(e) => setSyakilaInstitute({ ...syakilaInstitute, hero_title: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Hero</label>
                        <textarea
                            value={syakilaInstitute.hero_desc || ''}
                            onChange={(e) => setSyakilaInstitute({ ...syakilaInstitute, hero_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tentang Institute (Deskripsi)</label>
                        <textarea
                            value={syakilaInstitute.about_desc || ''}
                            onChange={(e) => setSyakilaInstitute({ ...syakilaInstitute, about_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={4}
                        />
                    </div>
                </div>
            </section>

            {/* Halaman Unit: Kanza Training Center */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-red-100 rounded-lg text-red-600"><Lightbulb className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Kanza Training Center</h2>
                            <p className="text-sm text-gray-500">Konten untuk halaman Kanza Training Center</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('kanza_content', kanzaContent)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Hero</label>
                        <input
                            value={kanzaContent.hero_title || ''}
                            onChange={(e) => setKanzaContent({ ...kanzaContent, hero_title: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Hero</label>
                        <textarea
                            value={kanzaContent.hero_desc || ''}
                            onChange={(e) => setKanzaContent({ ...kanzaContent, hero_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                </div>
            </section>

            {/* Halaman Unit: Bentala Foundation */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg text-green-600"><Heart className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Bentala Foundation</h2>
                            <p className="text-sm text-gray-500">Konten untuk halaman Bentala Foundation</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('bentala_content', bentalaContent)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Hero</label>
                        <input
                            value={bentalaContent.hero_title || ''}
                            onChange={(e) => setBentalaContent({ ...bentalaContent, hero_title: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Hero</label>
                        <textarea
                            value={bentalaContent.hero_desc || ''}
                            onChange={(e) => setBentalaContent({ ...bentalaContent, hero_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                </div>
            </section>

            {/* Halaman Annual Report */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg text-gray-600"><BookOpen className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Annual Report</h2>
                            <p className="text-sm text-gray-500">Konten untuk laporan tahunan</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('annual_report_content', annualReport)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Hero</label>
                        <input
                            value={annualReport.hero_title || ''}
                            onChange={(e) => setAnnualReport({ ...annualReport, hero_title: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Hero</label>
                        <textarea
                            value={annualReport.hero_desc || ''}
                            onChange={(e) => setAnnualReport({ ...annualReport, hero_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Teks Pengantar (Introduction)</label>
                        <textarea
                            value={annualReport.intro_text || ''}
                            onChange={(e) => setAnnualReport({ ...annualReport, intro_text: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={5}
                        />
                    </div>
                </div>
            </section>

            {/* Halaman Financial Report */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600"><FileText className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Financial Report</h2>
                            <p className="text-sm text-gray-500">Konten untuk laporan keuangan</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('financial_report_content', financialReport)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Hero</label>
                        <input
                            value={financialReport.hero_title || ''}
                            onChange={(e) => setFinancialReport({ ...financialReport, hero_title: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Hero</label>
                        <textarea
                            value={financialReport.hero_desc || ''}
                            onChange={(e) => setFinancialReport({ ...financialReport, hero_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                </div>
            </section>

            {/* Halaman Legal */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 rounded-lg text-slate-600"><Scale className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Halaman Legalitas</h2>
                            <p className="text-sm text-gray-500">Konten untuk halaman legal dan formal</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('legal_content', legalContent)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Hero</label>
                        <input
                            value={legalContent.hero_title || ''}
                            onChange={(e) => setLegalContent({ ...legalContent, hero_title: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Hero</label>
                        <textarea
                            value={legalContent.hero_desc || ''}
                            onChange={(e) => setLegalContent({ ...legalContent, hero_desc: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Pernyataan Hukum</label>
                        <textarea
                            value={legalContent.statement || ''}
                            onChange={(e) => setLegalContent({ ...legalContent, statement: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={4}
                        />
                    </div>
                </div>
            </section>

            {/* 1. Metode Pembayaran (Banks) */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-100 rounded-lg text-orange-600"><Building className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Rekening Bank</h2>
                            <p className="text-sm text-gray-500">Edit daftar rekening yang muncul di halaman donasi.</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('bank_accounts', banks)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>

                <div className="space-y-4">
                    {banks.map((bank, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100 relative group">
                            <div className="flex-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Nama Bank</label>
                                <input
                                    value={bank.bank_name}
                                    onChange={(e) => updateBank(index, 'bank_name', e.target.value)}
                                    className="w-full mt-1 p-2 border rounded-md text-sm"
                                    placeholder="Contoh: Bank Mandiri"
                                />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">No. Rekening</label>
                                <input
                                    value={bank.account_number}
                                    onChange={(e) => updateBank(index, 'account_number', e.target.value)}
                                    className="w-full mt-1 p-2 border rounded-md text-sm font-mono"
                                    placeholder="123-456-7890"
                                />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Atas Nama</label>
                                <input
                                    value={bank.account_holder}
                                    onChange={(e) => updateBank(index, 'account_holder', e.target.value)}
                                    className="w-full mt-1 p-2 border rounded-md text-sm"
                                    placeholder="Yayasan Bentala..."
                                />
                            </div>
                            <button
                                onClick={() => removeBank(index)}
                                className="absolute top-2 right-2 p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addBank} className="w-full border-dashed border-gray-300 text-gray-500 hover:text-orange-600 hover:border-orange-300">
                        <Plus className="w-4 h-4 mr-2" /> Tambah Rekening
                    </Button>
                </div>
            </section >

            {/* 2. QRIS Data */}
            < section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6" >
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><ImageIcon className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">QRIS</h2>
                            <p className="text-sm text-gray-500">Pengaturan kode QR untuk donasi.</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('qris_data', qris)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">URL Gambar QRIS</label>
                        <input
                            value={qris.image_url}
                            onChange={(e) => setQris({ ...qris, image_url: e.target.value })}
                            className="w-full p-2 border rounded-md text-sm"
                            placeholder="https://..."
                        />
                        <p className="text-xs text-gray-400 mt-1">*Masukkan direct link gambar QRIS Anda.</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Instruksi / Catatan</label>
                        <input
                            value={qris.instruction}
                            onChange={(e) => setQris({ ...qris, instruction: e.target.value })}
                            className="w-full p-2 border rounded-md text-sm"
                            placeholder="Contoh: Scan menggunakan GoPay, OVO, dll"
                        />
                    </div>
                </div>
            </section >

            {/* 3. Kontak & Alamat */}
            < section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6" >
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg text-green-600"><MapPin className="w-5 h-5" /></div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Kontak & Lokasi</h2>
                            <p className="text-sm text-gray-500">Informasi yang tampil di footer dan halaman kontak.</p>
                        </div>
                    </div>
                    <Button onClick={() => handleSave('contact_info', contact)} disabled={saving} size="sm">
                        <Save className="w-4 h-4 mr-2" /> Simpan
                    </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"><Mail className="w-4 h-4" /> Email Resmi</label>
                        <input
                            value={contact.email}
                            onChange={(e) => setContact({ ...contact, email: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"><Phone className="w-4 h-4" /> No. Telepon / WhatsApp</label>
                        <input
                            value={contact.phone}
                            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"><MapPin className="w-4 h-4" /> Alamat Kantor</label>
                        <textarea
                            value={contact.address}
                            onChange={(e) => setContact({ ...contact, address: e.target.value })}
                            className="w-full p-2 border rounded-md"
                            rows={3}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2"><Clock className="w-4 h-4" /> Jam Operasional</label>
                        <input
                            value={contact.operational_hours}
                            onChange={(e) => setContact({ ...contact, operational_hours: e.target.value })}
                            className="w-full p-2 border rounded-md"
                        />
                    </div>
                </div>

            </section >

        </div >
    );
};

export default WebsiteContentSettings;
