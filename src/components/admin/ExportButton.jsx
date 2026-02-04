
import React from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ExportButton = ({ data, filename = 'export-data' }) => {
  const { toast } = useToast();

  const convertToCSV = (objArray) => {
    const array = typeof objArray !== 'object' ? JSON.parse(objArray) : objArray;
    if (array.length === 0) return '';
    
    let str = '';
    // Header
    const headers = Object.keys(array[0]).join(',');
    str += headers + '\r\n';

    // Rows
    for (let i = 0; i < array.length; i++) {
      let line = '';
      for (const index in array[i]) {
        if (line !== '') line += ',';
        
        // Handle strings with commas
        let cell = array[i][index];
        if (typeof cell === 'string' && cell.includes(',')) {
          cell = `"${cell}"`;
        }
        line += cell;
      }
      str += line + '\r\n';
    }
    return str;
  };

  const handleExport = () => {
    try {
      if (!data || data.length === 0) {
        toast({
          title: "Tidak ada data",
          description: "Tidak ada data untuk diekspor saat ini.",
          variant: "destructive"
        });
        return;
      }

      const csvData = convertToCSV(data);
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      
      link.setAttribute('href', url);
      link.setAttribute('download', `${filename}-${new Date().toISOString().slice(0, 10)}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Ekspor Berhasil",
        description: `Data berhasil diunduh sebagai ${filename}.csv`,
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Ekspor Gagal",
        description: "Terjadi kesalahan saat mengunduh data.",
        variant: "destructive"
      });
    }
  };

  return (
    <Button variant="outline" size="sm" onClick={handleExport} className="flex items-center gap-2 border-orange-200 text-orange-800 hover:bg-orange-50">
      <Download className="h-4 w-4" />
      Export CSV
    </Button>
  );
};

export default ExportButton;
