
import React, { useState, useEffect } from 'react';
import { X, Send, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import { WHATSAPP_TEMPLATES } from '@/data/whatsappTemplates';

const WhatsAppMessageModal = ({ isOpen, onClose, requestData, onUpdate }) => {
  const [message, setMessage] = useState('');
  const [templateType, setTemplateType] = useState('CUSTOM');
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (requestData && isOpen) {
      // Default to Request Proof template if status is pending
      const defaultTemplate = requestData.status === 'pending' ? 'REQUEST_PROOF' : 'CUSTOM';
      setTemplateType(defaultTemplate);
      setMessage(WHATSAPP_TEMPLATES[defaultTemplate](requestData));
    }
  }, [requestData, isOpen]);

  const handleTemplateChange = (type) => {
    setTemplateType(type);
    if (WHATSAPP_TEMPLATES[type]) {
      setMessage(WHATSAPP_TEMPLATES[type](requestData));
    }
  };

  const handleSend = async () => {
    if (!message.trim()) return;
    setIsSending(true);

    try {
      // 1. Call Edge Function
      const { data: funcData, error: funcError } = await supabase.functions.invoke('send-whatsapp-message', {
        body: JSON.stringify({
          phone: requestData.user_phone,
          message: message,
          type: templateType
        })
      });

      if (funcError) throw funcError;

      // 2. Update Request History and Status
      const newMessageRecord = {
        role: 'admin',
        message: message,
        timestamp: new Date().toISOString(),
        template: templateType
      };

      const updatedHistory = [...(requestData.message_history || []), newMessageRecord];

      let newStatus = requestData.status;
      if (templateType === 'REQUEST_PROOF') newStatus = 'waiting_proof';
      if (templateType === 'THANK_YOU') newStatus = 'completed';

      const { error: dbError } = await supabase
        .from('donations')
        .update({
          message_history: updatedHistory,
          status: newStatus,
          updated_at: new Date().toISOString()
        })
        .eq('id', requestData.id);

      if (dbError) throw dbError;

      toast({
        title: "Pesan Terkirim",
        description: "Pesan WhatsApp berhasil dikirim ke donatur.",
      });

      if (onUpdate) onUpdate();
      onClose();

    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        variant: "destructive",
        title: "Gagal Mengirim",
        description: error.message || "Terjadi kesalahan saat mengirim pesan.",
      });
    } finally {
      setIsSending(false);
    }
  };

  if (!isOpen || !requestData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-green-600" />
              Kirim WhatsApp
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Kepada: {requestData.user_name} ({requestData.user_phone})
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">

          {/* Templates */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Template</label>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={templateType === 'REQUEST_PROOF' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleTemplateChange('REQUEST_PROOF')}
                className={templateType === 'REQUEST_PROOF' ? 'bg-orange-600 hover:bg-orange-700' : ''}
              >
                Minta Bukti
              </Button>
              <Button
                variant={templateType === 'THANK_YOU' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleTemplateChange('THANK_YOU')}
                className={templateType === 'THANK_YOU' ? 'bg-green-600 hover:bg-green-700' : ''}
              >
                Terima Kasih
              </Button>
              <Button
                variant={templateType === 'CUSTOM' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleTemplateChange('CUSTOM')}
              >
                Custom
              </Button>
            </div>
          </div>

          {/* Message Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={8}
              className="w-full rounded-lg border border-gray-300 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 font-mono bg-gray-50"
              placeholder="Tulis pesan WhatsApp..."
            />
          </div>

          {/* History */}
          {requestData.message_history && requestData.message_history.length > 0 && (
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Riwayat Pesan</h3>
              <div className="space-y-4 max-h-40 overflow-y-auto pr-2">
                {requestData.message_history.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.role === 'admin' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[80%] rounded-lg p-3 text-sm ${msg.role === 'admin' ? 'bg-green-50 text-green-900 border border-green-100' : 'bg-gray-100 text-gray-800'}`}>
                      <p className="whitespace-pre-wrap">{msg.message}</p>
                      <span className="text-xs opacity-60 mt-1 block">
                        {new Date(msg.timestamp).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} disabled={isSending}>
            Batal
          </Button>
          <Button
            onClick={handleSend}
            disabled={isSending || !message.trim()}
            className="bg-green-600 hover:bg-green-700 text-white gap-2"
          >
            {isSending ? 'Mengirim...' : (
              <>
                Kirim Pesan <Send className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>

      </div>
    </div>
  );
};

export default WhatsAppMessageModal;
