import React, { useState } from 'react';
import { Bell, BellOff, Check, X, Megaphone, Smartphone, Compass } from 'lucide-react';
import { Notification } from '../types';

interface NotificationsFeedProps {
  notifications: Notification[];
  onDismissNotification: (id: string) => void;
  onClearAll: () => void;
}

export default function NotificationsFeed({
  notifications,
  onDismissNotification,
  onClearAll
}: NotificationsFeedProps) {
  const [channels, setChannels] = useState({
    push: true,
    whatsapp: true,
    email: false
  });

  const toggleChannel = (channel: 'push' | 'whatsapp' | 'email') => {
    setChannels(prev => ({
      ...prev,
      [channel]: !prev[channel]
    }));
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
      
      {/* Central Notification display lists */}
      <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-5 space-y-4 shadow-sm animate-fadeIn">
        <div className="flex items-center justify-between pb-1 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-indigo-600" />
            <h3 className="text-slate-805 text-xs font-semibold uppercase tracking-wider font-mono">Avisos e Notificações de Saída</h3>
          </div>
          {notifications.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-[10px] font-semibold text-slate-400 hover:text-slate-700 font-mono transition-colors cursor-pointer"
            >
              Excluir todos
            </button>
          )}
        </div>

        <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <div 
                key={notif.id}
                className={`p-4 rounded-xl border flex justify-between items-start gap-3 transition-colors ${
                  notif.unread 
                    ? 'bg-indigo-50/50 border-indigo-200 shadow-sm' 
                    : 'bg-slate-50 border-slate-100'
                }`}
              >
                <div className="space-y-1.5 flex-1 text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    {notif.type === 'schedule_change' && (
                      <span className="text-[9px] uppercase font-bold text-amber-700 bg-amber-50 py-0.5 px-2 rounded border border-amber-100 font-mono">
                        Alteração de Horário
                      </span>
                    )}
                    {notif.type === 'seat_request' && (
                      <span className="text-[9px] uppercase font-bold text-indigo-705 bg-indigo-50 py-0.5 px-2 rounded border border-indigo-100 font-mono">
                        Solicitação Vaga
                      </span>
                    )}
                    {notif.type === 'expense_paid' && (
                      <span className="text-[9px] uppercase font-bold text-emerald-700 bg-emerald-50 py-0.5 px-2 rounded border border-emerald-100 font-mono">
                        PIX Confirmado
                      </span>
                    )}
                    {notif.type === 'general' && (
                      <span className="text-[9px] uppercase font-bold text-slate-600 bg-slate-100 py-0.5 px-2 rounded border border-slate-200 font-mono">
                        Informativo
                      </span>
                    )}
                    <span className="text-[10px] text-slate-400 font-mono font-medium">{notif.timestamp}</span>
                  </div>

                  <h4 className="text-slate-800 text-xs font-bold leading-tight">{notif.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-normal">{notif.text}</p>
                </div>

                <button
                  onClick={() => onDismissNotification(notif.id)}
                  title="Marcar lido"
                  className="p-1 rounded bg-white border border-slate-200 hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer shadow-sm"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-slate-50 border border-slate-150 border-dashed rounded-xl">
              <BellOff className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-700 text-xs font-semibold">Caixa de Entrada Vazia</p>
              <p className="text-slate-450 text-[10px] text-slate-400 max-w-[200px] mx-auto mt-1 leading-normal">
                Você não possui novos avisos de mudanças ou rateios aguardando.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Sync Channel controls widgets */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col justify-between shadow-sm animate-fadeIn">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-indigo-600" />
            <h3 className="text-slate-805 text-xs font-semibold uppercase tracking-wider font-mono">Canais de Sincronia</h3>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
            Conecte suas contas estudantis para que as desvios e atrasos de trajetos cheguem em tempo limite caso você não esteja com o aplicativo aberto.
          </p>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div className="space-y-1 text-left">
                <span className="text-xs font-bold text-slate-800 leading-none block">Alertas de Push no Celular</span>
                <span className="text-[10px] text-slate-400 leading-none">Notificação pop-up nativa</span>
              </div>
              <button
                type="button"
                onClick={() => toggleChannel('push')}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  channels.push ? 'bg-indigo-600' : 'bg-slate-200'
                }`}
              >
                <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  channels.push ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div className="space-y-1 text-left">
                <span className="text-xs font-bold text-slate-800 leading-none block font-sans">Integração WhatsApp</span>
                <span className="text-[10px] text-slate-400 leading-none">Disparos automáticos no grupo</span>
              </div>
              <button
                type="button"
                onClick={() => toggleChannel('whatsapp')}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  channels.whatsapp ? 'bg-indigo-600' : 'bg-slate-200'
                }`}
              >
                <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  channels.whatsapp ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div className="space-y-1 text-left">
                <span className="text-xs font-bold text-slate-800 leading-none block font-sans">E-mail Acadêmico</span>
                <span className="text-[10px] text-slate-400 leading-none">Resumos semanais detalhados</span>
              </div>
              <button
                type="button"
                onClick={() => toggleChannel('email')}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  channels.email ? 'bg-indigo-600' : 'bg-slate-200'
                }`}
              >
                <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  channels.email ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-amber-50 border border-amber-100 p-3 rounded-xl flex items-start gap-2 text-[10px] text-amber-800 font-medium leading-relaxed">
          <Megaphone className="w-3.5 h-3.5 shrink-0 text-amber-600" />
          <p className="text-left">
            Seu telefone permanecerá guardado em nossa base de acordo com as normas da LGPD, sendo utilizado única e exclusivamente para segurança do trajeto.
          </p>
        </div>
      </div>

    </div>
  );
}
