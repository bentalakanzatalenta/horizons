
import React, { useState, useEffect } from 'react';
import { X, Save, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';

const DonationRequestEditModal = ({ isOpen, onClose, requestData, onUpdate }) => {
  const [status, setStatus] = useState('');
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (requestData && isOpen) {
      setStatus(requestData.status || 'on progress');
      setNotes(requestData.notes || '');
    }
  }, [requestData, isOpen]);

  const handleSave = async () => {
    if (!requestData) return;
    setIsSaving(true);

    try {
      // 1. Prepare history entry
      const historyEntry = {
        action: 'status_change',
        old_status: requestData.status,
        new_status: status,
        notes: notes !== requestData.notes ? 'Notes updated' : null,
        timestamp: new Date().toISOString(),
        role: 'admin'
      };

      const currentHistory = requestData.message_history || [];
      const updatedHistory = [...currentHistory, historyEntry];

      // 2. Update Supabase
      const { error } = await supabase
        .from('donations')
        .update({
          status: status,
          notes: notes,
          message_history: updatedHistory,
          updated_at: new Date().toISOString()
        })
        .eq('id', requestData.id);

      if (error) throw error;

      toast({ title: "Berhasil", description: "Data berhasil diperbarui." });
      onUpdate();
      onClose();

    } catch (error) {
      console.error('Update error:', error);
      toast({
        variant: "destructive",
        title: "Gagal Menyimpan",
        description: "Terjadi kesalahan saat menyimpan perubahan.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const formatRupiah = (number) => {
    if (!number) return '-';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number);
  };

  const getStatusColor = (s) => {
    switch (s) {
      case 'done': return 'bg-green-100 text-green-800 border-green-200';
      case 'waiting_proof': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'on progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLabelForDescription = () => {
    switch (requestData?.donation_type) {
      case 'Volunteer': return 'Bidang / Keahlian';
      case 'Partnership': return 'Jenis Kemitraan';
      default: return 'Pesan / Keterangan';
    }
  };

  if (!isOpen || !requestData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Edit {requestData.donation_type}</h2>
            <p className="text-sm text-gray-500 mt-1">ID: {requestData.id.slice(0, 8)}...</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama</label>
              <p className="text-gray-900 font-medium">{requestData.user_name}</p>
            </div>

            {requestData.donation_type === 'Donasi' && (
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Nominal</label>
                <p className="text-green-600 font-bold text-lg">
                  {formatRupiah(requestData.amount)}
                </p>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Kontak</label>
              <p className="text-gray-900">{requestData.user_phone}</p>
              <p className="text-gray-500 text-sm">{requestData.user_email}</p>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tanggal Masuk</label>
              <p className="text-gray-900">{new Date(requestData.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>

            {requestData.donation_type === 'Donasi' && (
              <div className="col-span-2 bg-blue-50 p-3 rounded-lg border border-blue-100">
                <label className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Metode Pembayaran</label>
                <p className="text-blue-900 font-medium mt-1">{requestData.payment_method || 'Tidak dipilih'}</p>
              </div>
            )}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mb-6">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">{getLabelForDescription()}</label>
            <p className="text-gray-700 italic">"{requestData.amount_description || '-'}"</p>
          </div>

          {/* Edit Form */}
          <div className="space-y-4 border-t border-gray-100 pt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <div className="flex gap-2">
                {['on progress', 'done'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setStatus(opt)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium capitalize border transition-all ${status === opt
                      ? 'ring-2 ring-offset-1 ' + getStatusColor(opt).replace('bg-', 'bg-opacity-20 bg-').replace('border-', 'border-transparent ring-')
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                  >
                    {opt.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Catatan Admin</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Tambahkan catatan internal..."
              />
            </div>
          </div>

          {/* History Timeline */}
          {requestData.message_history && requestData.message_history.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-4">
                <History className="w-4 h-4" /> Riwayat Perubahan
              </h3>
              <div className="space-y-4 relative pl-4 border-l-2 border-gray-100 ml-2">
                {requestData.message_history.map((hist, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-gray-300 border-2 border-white"></div>
                    <div className="text-xs text-gray-500 mb-0.5">
                      {new Date(hist.timestamp).toLocaleString('id-ID')}
                    </div>
                    {hist.action === 'status_change' ? (
                      <p className="text-sm text-gray-800">
                        Status berubah: <span className="font-medium">{hist.old_status}</span> &rarr; <span className="font-medium text-blue-600">{hist.new_status}</span>
                      </p>
                    ) : (
                      <p className="text-sm text-gray-800">
                        {hist.role === 'admin' ? 'Admin mengirim pesan:' : 'System:'} <span className="italic text-gray-600">"{hist.message ? hist.message.slice(0, 50) + '...' : 'Activity'}"</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} disabled={isSaving}>
            Batal
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
          >
            {isSaving ? 'Menyimpan...' : (
              <>
                Simpan Perubahan <Save className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>

      </div>
    </div>
  );
};

export default DonationRequestEditModal;
