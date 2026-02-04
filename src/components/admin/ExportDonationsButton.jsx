
import React from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ExportDonationsButton = ({ data, filename = 'donation-requests' }) => {
  const convertToCSV = (arr) => {
    if (!arr || !arr.length) return '';
    
    // Define headers matching requested columns + system columns
    const headers = [
      'user_name',
      'user_email',
      'user_phone',
      'donation_type',
      'amount',
      'status',
      'created_at',
      'notes',
      'amount_description'
    ];
    
    // Header Row
    const headerRow = headers.join(',');

    // Data Rows
    const rows = arr.map(row => {
      return headers.map(fieldName => {
        let val = row[fieldName] ? row[fieldName].toString() : '';
        
        // Specific formatting
        if (fieldName === 'created_at') {
          val = new Date(row[fieldName]).toLocaleString('id-ID');
        }
        
        // Escape quotes
        val = val.replace(/"/g, '""');
        
        // Wrap in quotes
        return `"${val}"`;
      }).join(',');
    });

    return [headerRow, ...rows].join('\n');
  };

  const handleExport = () => {
    const csvContent = convertToCSV(data);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button 
      variant="outline" 
      onClick={handleExport}
      className="flex items-center gap-2 border-gray-200 text-gray-700 hover:bg-gray-50"
    >
      <Download className="h-4 w-4" />
      Export CSV
    </Button>
  );
};

export default ExportDonationsButton;
