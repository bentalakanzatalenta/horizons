
import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const FinancialArchiveSection = ({ archives }) => {
  const { toast } = useToast();

  const handleAction = (action, year) => {
    toast({
      title: `${action} Laporan ${year}`,
      description: "Fitur ini akan segera tersedia. File sedang disiapkan.",
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {archives.map((report, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl shadow-md hover:shadow-xl border border-stone-200 overflow-hidden group"
        >
          <div className="bg-stone-100 p-6 flex justify-center items-center group-hover:bg-orange-50 transition-colors">
            <FileText className="w-16 h-16 text-stone-400 group-hover:text-orange-500 transition-colors" />
          </div>
          
          <div className="p-5">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-xl text-gray-900">{report.year}</h3>
              <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded">Audited</span>
            </div>
            <p className="text-sm text-gray-500 mb-4">Rilis: {report.date} • {report.size}</p>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => handleAction('Preview', report.year)}
              >
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </Button>
              <Button 
                size="sm" 
                className="flex-1 bg-orange-600 hover:bg-orange-700"
                onClick={() => handleAction('Download', report.year)}
              >
                <Download className="w-4 h-4 mr-1" />
                Unduh
              </Button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FinancialArchiveSection;
