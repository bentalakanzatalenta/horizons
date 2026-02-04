
import React, { useState, useEffect } from 'react';
import { Search, Loader2, Edit, Bell, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { dataService } from '@/lib/dataService';
import ExportDonationsButton from './ExportDonationsButton';
import DonationRequestEditModal from './DonationRequestEditModal';
import { WHATSAPP_TEMPLATES } from '@/data/whatsappTemplates';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const DonationsSection = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [requestToDelete, setRequestToDelete] = useState(null);
  const { toast } = useToast();

  const handleDelete = async () => {
    if (!requestToDelete) return;

    try {
      await dataService.deleteDonationRequest(requestToDelete.id);
      toast({ title: "Berhasil", description: "Data donasi berhasil dihapus." });
      fetchRequests();
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Gagal menghapus data." });
    } finally {
      setRequestToDelete(null);
    }
  };

  const fetchRequests = async () => {
    console.log('DonationsSection: Fetching donations...');
    try {
      setIsLoading(true);
      const data = await dataService.getDonations();
      console.log('DonationsSection: Data received. Count:', data?.length);
      console.log('DonationsSection: Data payload:', data);
      setRequests(data);
    } catch (error) {
      console.error('DonationsSection: Fetch error:', error);
      toast({ variant: "destructive", title: "Error", description: "Gagal mengambil data donasi." });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    console.log('DonationsSection: Mounted.');
    fetchRequests();

    const channel = supabase
      .channel('donations_list_channel')
      .on('postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'donations',
          filter: 'donation_type=eq.Donasi'
        },
        (payload) => {
          console.log('DonationsSection: Real-time update received for Donasi:', payload);
          fetchRequests();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleOpenEdit = (request) => {
    setSelectedRequest(request);
    setIsEditModalOpen(true);
  };

  const handleSendReminder = async (request) => {
    try {
      const message = WHATSAPP_TEMPLATES.REMINDER(request);

      const { error } = await supabase.functions.invoke('send-whatsapp-message', {
        body: JSON.stringify({
          target: request.user_phone,
          message: message,
          countryCode: '62'
        })
      });

      if (error) throw error;

      const newHistory = [
        ...(request.message_history || []),
        { role: 'admin', message: message, timestamp: new Date().toISOString(), template: 'REMINDER', action: 'sent_reminder' }
      ];

      await supabase.from('donations').update({ message_history: newHistory }).eq('id', request.id);

      toast({ title: "Reminder Terkirim", description: `Pesan reminder berhasil dikirim ke ${request.user_name}` });
      fetchRequests();

    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Gagal", description: "Gagal mengirim reminder." });
    }
  };

  const filteredData = requests.filter(item => {
    const matchSearch =
      item.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.user_phone.includes(searchTerm) ||
      item.user_email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number);
  };

  const getStatusBadge = (status) => {
    let classes = 'bg-gray-100 text-gray-600';
    if (status === 'done' || status === 'completed') classes = 'bg-green-100 text-green-700 border border-green-200';
    else if (status === 'on progress' || status === 'pending') classes = 'bg-blue-100 text-blue-700 border border-blue-200';

    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize whitespace-nowrap ${classes}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  if (isLoading && requests.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    );
  }

  // Moved to top
  return (
    <div className="space-y-6 animate-in fade-in duration-500">

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex flex-col md:flex-row gap-4 w-full lg:w-auto flex-1">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari donatur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {['All', 'on progress', 'done'].map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize whitespace-nowrap ${statusFilter === status
                  ? 'bg-gray-800 text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
              >
                {status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
        <ExportDonationsButton data={filteredData} filename="data-donasi" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4">Kontak (Email/WA)</th>
                <th className="px-6 py-4">Nominal</th>
                <th className="px-6 py-4">Metode Pembayaran</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.user_name}</td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{item.user_phone}</div>
                      <div className="text-xs text-gray-500">{item.user_email}</div>
                    </td>
                    <td className="px-6 py-4 font-mono font-medium text-gray-900">
                      {item.amount ? formatRupiah(item.amount) : '-'}
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-xs">
                      {item.payment_method || '-'}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-xs whitespace-nowrap">
                      {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: '2-digit' })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleSendReminder(item)}
                          className="h-8 w-8 p-0 text-orange-500 hover:text-orange-600 hover:bg-orange-50"
                          title="Kirim Reminder"
                        >
                          <Bell className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleOpenEdit(item)}
                          className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          title="Edit Donasi"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setRequestToDelete(item)}
                          className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                          title="Hapus Donasi"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                    Tidak ada data yang sesuai filter
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DonationRequestEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        requestData={selectedRequest}
        onUpdate={fetchRequests}
      />

      <AlertDialog open={!!requestToDelete} onOpenChange={(open) => !open && setRequestToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Apakah Anda yakin?</AlertDialogTitle>
            <AlertDialogDescription>
              Tindakan ini tidak dapat dibatalkan. Data donasi dari <strong>{requestToDelete?.user_name}</strong> akan dihapus permanen dari database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DonationsSection;
