import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Info, ShieldCheck, Heart } from 'lucide-react';
import { Message, Ride, Student } from '../types';

interface ChatProps {
  currentUser: Student;
  activeRide: Ride | null;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

export default function Chat({
  currentUser,
  activeRide,
  messages,
  onSendMessage
}: ChatProps) {
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Filter messages specifically for the selected ride
  const activeMessages = messages.filter(m => m.rideId === activeRide?.id);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages]);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl flex flex-col h-[520px] overflow-hidden shadow-sm">
      
      {/* Chat header area */}
      <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-lg">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-slate-900 text-xs font-bold font-sans">Chat do Trajeto</h3>
            {activeRide ? (
              <p className="text-[10px] text-slate-500 mt-1">
                Ponto comum: <strong className="text-slate-700 font-semibold">{activeRide.originName.split(' (')[0]}</strong> → <strong className="text-indigo-600 font-bold">{activeRide.destinationName.split(' (')[0]}</strong>
              </p>
            ) : (
              <p className="text-[10px] text-slate-400 mt-0.5">Nenhum trajeto ativo selecionado</p>
            )}
          </div>
        </div>

        {activeRide && (
          <div className="flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full font-semibold">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            Criptografado
          </div>
        )}
      </div>

      {/* Main Messages viewport */}
      <div className="flex-1 p-4 overflow-y-auto bg-slate-50/20 space-y-4 flex flex-col">
        {activeRide ? (
          activeMessages.length > 0 ? (
            activeMessages.map((msg) => {
              const isMe = msg.senderId === currentUser.id;

              return (
                <div 
                  key={msg.id}
                  className={`flex flex-col max-w-[80%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}
                >
                  <div className="flex items-center gap-1.5 mb-1 text-[10px] text-slate-400 font-medium">
                    {!isMe && (
                      <>
                        <img 
                          src={msg.senderAvatar} 
                          alt={msg.senderName} 
                          className="w-4 h-4 rounded-full object-cover" 
                        />
                        <span className="font-semibold text-slate-600">{msg.senderName.split(' ')[0]}</span>
                      </>
                    )}
                    <span>{msg.timestamp}</span>
                  </div>

                  <div className={`p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                    isMe 
                      ? 'bg-indigo-600 text-white rounded-tr-none' 
                      : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="m-auto text-center space-y-2 py-10">
              <MessageSquare className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-slate-600 text-xs font-semibold">Mensagens do Trajeto</p>
              <p className="text-slate-400 text-[10px] max-w-[200px] mx-auto p-1 leading-normal">
                Nenhuma mensagem enviada ainda. Pergunte sobre o ponto exato de partida para se organizar!
              </p>
            </div>
          )
        ) : (
          <div className="m-auto text-center space-y-2 py-10">
            <MessageSquare className="w-8 h-8 text-slate-300 mx-auto" strokeDasharray="3 3" />
            <p className="text-slate-650 text-xs font-semibold text-slate-600">Selecione uma Carona</p>
            <p className="text-slate-400 text-[10px] max-w-[200px] mx-auto leading-normal">
              Selecione uma viagem recorrente no painel para abrir a sala de bate-papo e debater horários.
            </p>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Chat bottom input action box */}
      <div className="p-3 bg-white border-t border-slate-100 shrink-0">
        {activeRide ? (
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Digite sua mensagem para o canal..."
              className="flex-1 bg-slate-50 border border-slate-150 rounded-xl px-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-sans"
            />
            <button
              type="submit"
              className="p-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <div className="py-3 text-center text-[10px] text-slate-400 font-mono tracking-wider">
            SELECIONE UM CANAL ATIVO PARA PARTICIPAR DO CHAT
          </div>
        )}

        {/* Dynamic chat helper hints */}
        {activeRide && (
          <div className="mt-2.5 flex items-center justify-between text-[9px] text-slate-400 font-medium px-1">
            <span className="flex items-center gap-1">
              <Info className="w-3 h-3 text-indigo-500" />
              Evite trocar contatos pessoais fora do UniCaronas.
            </span>
            <span className="flex items-center gap-0.5">
              Feito com <Heart className="w-2.5 h-2.5 text-rose-500 fill-rose-500" /> pela Comunidade Acadêmica.
            </span>
          </div>
        )}
      </div>

    </div>
  );
}
