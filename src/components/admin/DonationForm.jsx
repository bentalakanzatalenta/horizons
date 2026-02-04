
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { dataService } from '@/lib/dataService';

const DonationForm = ({ isOpen, onClose, initialData = null, onSuccess }) => {
  const [formData, setFormData] = useState({
    donor_name: '',
    amount: '',
    method: 'Transfer Bank',
    type: 'Donasi Umum',
    date: new Date().toISOString().slice(0, 10),
    status: 'Pending'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        donor_name: '',
        amount: '',
        method: 'Transfer Bank',
        type: 'Donasi Umum',
        date: new Date().toISOString().slice(0, 10),
        status: 'Pending'
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (initialData && initialData.id) {
        await dataService.updateDonation(initialData.id, formData);
        toast({ title: "Sukses", description: "Data donasi berhasil diperbarui" });
      } else {
        await dataService.addDonation(formData);
        toast({ title: "Sukses", description: "Donasi baru berhasil ditambahkan" });
      }
      onSuccess();
      onClose();
      // Reset form if adding new
      if (!initialData) {
        setFormData({
            donor_name: '',
            amount: '',
            method: 'Transfer Bank',
            type: 'Donasi Umum',
            date: new Date().toISOString().slice(0, 10),
            status: 'Pending'
        });
      }
    } catch (error) {
      console.error(error);
      toast({ 
        variant: "destructive", 
        title: "Gagal", 
        description: error.message || "Terjadi kesalahan saat menyimpan data" 
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">{initialData ? 'Edit Donasi' : 'Tambah Donasi Baru'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Donatur</label>
            <input 
              type="text" name="donor_name" required 
              value={formData.donor_name} onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="Masukkan nama donatur"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah (Rp)</label>
              <input 
                type="number" name="amount" required min="0"
                value={formData.amount} onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-orange-500 outline-none"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
              <input 
                type="date" name="date" required 
                value={formData.date} onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Metode</label>
              <select 
                name="method" value={formData.method} onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-orange-500 outline-none"
              >
                <option value="Transfer Bank">Transfer Bank</option>
                <option value="QRIS">QRIS</option>
                <option value="Tunai">Tunai</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Donasi</label>
              <select 
                name="type" value={formData.type} onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-orange-500 outline-none"
              >
                <option value="Donasi Umum">Donasi Umum</option>
                <option value="Donasi Program">Donasi Program</option>
                <option value="Zakat">Zakat</option>
                <option value="Infaq">Infaq</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select 
              name="status" value={formData.status} onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-orange-500 outline-none"
            >
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>Batal</Button>
            <Button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white" disabled={isSubmitting}>
              {isSubmitting ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DonationForm;
