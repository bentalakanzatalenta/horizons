
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

// Components
import FinancialSummaryCards from '@/components/FinancialSummaryCards';
import FinancialCharts from '@/components/FinancialCharts';
import FundSourcesSection from '@/components/FundSourcesSection';
import FundUsageSection from '@/components/FundUsageSection';
import FinancialArchiveSection from '@/components/FinancialArchiveSection';
import PDFPreviewSection from '@/components/PDFPreviewSection';

// Data
import {
  financialSummary,
  fundAllocationData,
  fundSourcesData,
  fundUsageData,
  fundSourcesDetailed,
  archiveReports
} from '@/data/financialData';

import { useSiteContent } from '@/hooks/useSiteContent';

const FinancialReportPage = () => {
  const { toast } = useToast();
  const { getContent } = useSiteContent();
  const financialReport = getContent('financial_report_content', {});

  const heroTitleText = financialReport.hero_title;
  const heroDescText = financialReport.hero_desc || "Setiap rupiah yang Anda titipkan adalah amanah yang kami jaga. Kami berkomitmen menyajikan laporan keuangan yang transparan, akuntabel, dan mudah diakses publik.";

  const handleDownload = () => {
    toast({
      title: "Mengunduh Laporan",
      description: "Laporan Keuangan 2025 sedang diunduh.",
    });
  };

  const scrollToPreview = () => {
    document.getElementById('pdf-preview').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Laporan Keuangan - Transparansi & Akuntabilitas Yayasan Bentala</title>
        <meta name="description" content="Laporan keuangan tahunan Yayasan Bentala Kanza Talenta. Bentuk komitmen kami terhadap transparansi, akuntabilitas, dan amanah donatur." />
      </Helmet>

      <div className="min-h-screen bg-stone-50 font-sans">

        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1593630363221-fd977445c8e7"
              alt="Financial Analysis"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-800/80 to-orange-900/50 mix-blend-multiply"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-white font-medium text-sm">Audited Financial Report 2025</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {heroTitleText ? heroTitleText : (
                  <>
                    Transparansi adalah <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-amber-200">
                      Wujud Amanah Kami
                    </span>
                  </>
                )}
              </h1>

              <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light max-w-2xl">
                {heroDescText}
              </p>


              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={scrollToPreview}
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-6 rounded-full shadow-lg text-lg"
                >
                  <FileText className="mr-2 h-5 w-5" />
                  Preview Laporan
                </Button>
                <Button
                  onClick={handleDownload}
                  variant="outline"
                  size="lg"
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-6 rounded-full text-lg"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Unduh PDF
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Commitment Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Komitmen Transparansi</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Yayasan Bentala Kanza Talenta menerapkan standar akuntansi PSAK 45 (Pelaporan Keuangan Organisasi Nirlaba) untuk memastikan setiap transaksi tercatat dengan rapi. Laporan keuangan kami diaudit secara berkala oleh akuntan publik independen.
            </p>
          </div>
        </section>

        {/* Financial Summary Cards */}
        <section className="py-16 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FinancialSummaryCards data={financialSummary} />
          </div>
        </section>

        {/* Visual Charts Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Visualisasi Data Keuangan</h2>
              <p className="text-gray-600">Gambaran menyeluruh tentang arus kas dan alokasi dana yayasan</p>
            </div>
            <FinancialCharts allocationData={fundAllocationData} sourcesData={fundSourcesData} />
          </div>
        </section>

        {/* Fund Sources Section */}
        <section className="py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Dari Mana Dana Berasal?</h2>
              <p className="text-gray-600 max-w-2xl">Kami mengelola dana dari berbagai sumber sah untuk keberlangsungan program.</p>
            </div>
            <FundSourcesSection sources={fundSourcesDetailed} />
          </div>
        </section>

        {/* Fund Usage Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Rincian Penggunaan Dana</h2>
                <p className="text-gray-600">Alokasi dana difokuskan pada dampak program dan keberlanjutan organisasi.</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Periode: 1 Januari - 31 Desember 2025</p>
              </div>
            </div>
            <FundUsageSection usageData={fundUsageData} />
          </div>
        </section>

        {/* PDF Preview Section */}
        <section id="pdf-preview" className="py-20 bg-stone-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Pratinjau Dokumen</h2>
              <p className="text-stone-400">Anda dapat melihat ringkasan sebelum mengunduh dokumen lengkap.</p>
            </div>
            <PDFPreviewSection />
          </div>
        </section>

        {/* Archive Section */}
        <section className="py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Arsip Laporan</h2>
              <p className="text-gray-600">Dokumentasi laporan keuangan tahun-tahun sebelumnya.</p>
            </div>
            <FinancialArchiveSection archives={archiveReports} />
          </div>
        </section>

        {/* Disclaimer & Footer CTA */}
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 mb-10 flex items-start gap-4 text-left">
              <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-orange-800 mb-1">Catatan Penting</h4>
                <p className="text-sm text-orange-800/80">
                  Laporan ini disajikan berdasarkan standar akuntansi yang berlaku di Indonesia. Angka yang tertera telah diaudit oleh Kantor Akuntan Publik (KAP) terdaftar. Untuk pertanyaan lebih lanjut mengenai laporan keuangan, silakan hubungi tim keuangan kami.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Punya Pertanyaan Seputar Laporan Ini?</h2>
            <Button size="lg" className="bg-stone-800 hover:bg-stone-900 text-white rounded-full px-8">
              Hubungi Tim Keuangan
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </section>

      </div>
    </>
  );
};

export default FinancialReportPage;
