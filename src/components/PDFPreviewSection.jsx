
import React from 'react';
import { Download, FileCheck, Maximize2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PDFPreviewSection = () => {
  return (
    <div className="bg-stone-900 rounded-2xl overflow-hidden shadow-2xl border border-stone-700">
      {/* Viewer Header */}
      <div className="bg-stone-800 px-4 py-3 flex items-center justify-between border-b border-stone-700">
        <div className="flex items-center space-x-2 text-stone-300">
          <FileCheck className="w-5 h-5 text-orange-500" />
          <span className="font-medium text-sm">Laporan_Keuangan_2025_Audited.pdf</span>
          <span className="text-xs bg-stone-700 px-2 py-0.5 rounded text-stone-400">3.2 MB</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" className="text-stone-400 hover:text-white hover:bg-stone-700">
            <Maximize2 className="w-4 h-4" />
          </Button>
          <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white">
            <Download className="w-4 h-4 mr-2" />
            Unduh
          </Button>
        </div>
      </div>

      {/* Mock PDF Content Area */}
      <div className="relative bg-stone-800/50 p-8 h-[600px] overflow-y-auto flex flex-col items-center gap-6 custom-scrollbar">
        {/* Page 1 Mock */}
        <div className="w-full max-w-2xl bg-white aspect-[1/1.414] shadow-xl rounded-sm p-8 sm:p-12 relative group">
          <div className="absolute inset-0 bg-transparent group-hover:bg-blue-500/5 transition-colors pointer-events-none"></div>
          {/* Header Mock */}
          <div className="flex justify-between items-center mb-12 border-b-2 border-orange-500 pb-4">
            <div className="w-32 h-8 bg-gray-200 rounded"></div>
            <div className="text-right">
              <div className="w-24 h-4 bg-gray-800 rounded mb-1 ml-auto"></div>
              <div className="w-32 h-3 bg-gray-400 rounded ml-auto"></div>
            </div>
          </div>
          
          {/* Content Mock */}
          <div className="space-y-6">
            <div className="w-3/4 h-8 bg-gray-800 rounded mb-8"></div>
            <div className="space-y-3">
              <div className="w-full h-3 bg-gray-200 rounded"></div>
              <div className="w-full h-3 bg-gray-200 rounded"></div>
              <div className="w-5/6 h-3 bg-gray-200 rounded"></div>
            </div>
            
            {/* Table Mock */}
            <div className="mt-12 border border-gray-200 rounded-lg overflow-hidden">
               <div className="h-10 bg-gray-100 border-b border-gray-200"></div>
               <div className="h-10 border-b border-gray-100"></div>
               <div className="h-10 border-b border-gray-100"></div>
               <div className="h-10 border-b border-gray-100"></div>
               <div className="h-10 bg-orange-50"></div>
            </div>
            
            {/* Signature Mock */}
            <div className="mt-20 flex justify-end">
               <div className="text-center">
                 <div className="w-32 h-16 mb-2 border-b border-gray-300"></div>
                 <div className="w-24 h-3 bg-gray-600 rounded mx-auto"></div>
               </div>
            </div>
          </div>
        </div>

        {/* Page 2 Mock (Partial) */}
        <div className="w-full max-w-2xl bg-white aspect-[1/1.414] shadow-xl rounded-sm p-8 sm:p-12 opacity-50">
           <div className="w-1/2 h-6 bg-gray-300 rounded mb-8"></div>
           <div className="grid grid-cols-2 gap-4">
             <div className="h-32 bg-gray-100 rounded"></div>
             <div className="h-32 bg-gray-100 rounded"></div>
           </div>
        </div>

        {/* Sticky Download Overlay (Bottom) */}
        <div className="sticky bottom-4 z-10">
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white shadow-xl rounded-full px-8">
            <Download className="w-5 h-5 mr-2" />
            Unduh Laporan Lengkap (PDF)
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PDFPreviewSection;
