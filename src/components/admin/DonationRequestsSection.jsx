
import React, { useState, useEffect } from 'react';
import { Search, Loader2, Edit, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { dataService } from '@/lib/dataService';
import ExportDonationsButton from './ExportDonationsButton';
import DonationRequestEditModal from './DonationRequestEditModal';
import { WHATSAPP_TEMPLATES } from '@/data/whatsappTemplates';

// This component handles "General Inquiries" (Lainnya, Pertanyaan)
const DonationRequestsSection = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { toast } = useToast();

  const fetchRequests = async () => {
    console.log('DonationRequestsSection: Fetching requests started...');
    try {
      setIsLoading(true);
      const data = await dataService.getGeneralRequests();
      console.log('DonationRequestsSection: Data received. Count:', data?.length);
      console.log('DonationRequestsSection: Data payload:', data);
      setRequests(data);
    } catch (error) {
      console.error('DonationRequestsSection: Fetch error:', error);
      toast({ variant: "destructive", title: "Error", description: "Gagal mengambil data permintaan umum." });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    console.log('DonationRequestsSection: Component mounted. Checking auth...');
    dataService.isAuthenticated().then(isAuth => {
      console.log('DonationRequestsSection: User authenticated?', isAuth);
      if (isAuth) fetchRequests();
    });

    const channel = supabase
      .channel('general_requests_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'donations' }, (payload) => {
        console.log('DonationRequestsSection: Real-time update received:', payload);
        fetchRequests();
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const handleOpenEdit = (request) => {
    setSelectedRequest(request);
    setIsEditModalOpen(true);
  };

  const handleSendReminder = async (request) => {
    try {
      const message = WHATSAPP_TEMPLATES.REMINDER(request);
      const { error } = await supabase.functions.invoke('send-whatsapp-message', {
        body: JSON.stringify({ target: request.user_phone, message: message, countryCode: '62' })
      });

      if (error) throw error;

      const newHistory = [...(request.message_history || []), { role: 'admin', message: message, timestamp: new Date().toISOString(), template: 'REMINDER', action: 'sent_reminder' }];
      await supabase.from('donations').update({ message_history: newHistory }).eq('id', request.id);

      toast({ title: "Reminder Terkirim", description: `Pesan reminder berhasil dikirim ke ${request.user_name}` });
      fetchRequests();

    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Gagal", description: "Gagal mengirim reminder." });
    }
  };

  const filteredData = requests.filter(item => {
    const matchSearch = item.user_name.toLowerCase().includes(searchTerm.toLowerCase()) || item.user_phone.includes(searchTerm);
    const matchStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const getStatusBadge = (status) => {
    let classes = 'bg-gray-100 text-gray-600';
    if (status === 'done') classes = 'bg-green-100 text-green-700 border border-green-200';
    else if (status === 'on progress') classes = 'bg-blue-100 text-blue-700 border border-blue-200';
    return <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize whitespace-nowrap ${classes}`}>{status.replace('_', ' ')}</span>;
  };

  if (isLoading && requests.length === 0) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 animate-spin text-orange-500" /></div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex flex-col md:flex-row gap-4 w-full lg:w-auto flex-1">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input type="text" placeholder="Cari..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
          <div className="flex gap-2">
            {['All', 'on progress', 'done'].map(status => (
              <button key={status} onClick={() => setStatusFilter(status)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${statusFilter === status ? 'bg-gray-800 text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>{status.replace('_', ' ')}</button>
            ))}
          </div>
        </div>
        <ExportDonationsButton data={filteredData} filename="data-inbox" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4">Kontak (Email/WA)</th>
                <th className="px-6 py-4">Tipe</th>
                <th className="px-6 py-4">Pesan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{item.user_name}</td>
                  <td className="px-6 py-4"><div className="text-gray-900">{item.user_phone}</div><div className="text-xs text-gray-500">{item.user_email}</div></td>
                  <td className="px-6 py-4 text-xs uppercase font-semibold text-gray-500">{item.donation_type}</td>
                  <td className="px-6 py-4 text-gray-700 truncate max-w-xs">{item.amount_description || '-'}</td>
                  <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                  <td className="px-6 py-4 text-gray-500 text-xs whitespace-nowrap">{new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: '2-digit' })}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="ghost" onClick={() => handleSendReminder(item)} className="h-8 w-8 p-0 text-orange-500 hover:text-orange-600" title="Reminder"><Bell className="h-4 w-4" /></Button>
                      <Button size="sm" variant="ghost" onClick={() => handleOpenEdit(item)} className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700" title="Edit"><Edit className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <DonationRequestEditModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} requestData={selectedRequest} onUpdate={fetchRequests} />
    </div>
  );
};

export default DonationRequestsSection;
