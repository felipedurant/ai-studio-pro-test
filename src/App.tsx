import React, { useState, useEffect } from 'react';
import { 
  Map, Compass, MessageSquare, CreditCard, ShieldCheck, Bell, 
  Car, Users, Sparkles, Heart, Menu, X, Info
} from 'lucide-react';

import { 
  CAMPUSES, Student, Ride, Message, Notification, Review 
} from './types';

import { 
  CURRENT_USER, MOCK_STUDENTS, MOCK_RIDES, INITIAL_MESSAGES, 
  INITIAL_NOTIFICATIONS, INITIAL_REVIEWS 
} from './data';

import MapComponent from './components/Map';
import DashboardComponent from './components/Dashboard';
import ChatComponent from './components/Chat';
import ExpenseTrackerComponent from './components/ExpenseTracker';
import ReviewSystemComponent from './components/ReviewSystem';
import NotificationsFeedComponent from './components/NotificationsFeed';

export default function App() {
  const [activeTab, setActiveTab] = useState<'map' | 'dashboard' | 'chat' | 'expenses' | 'reviews' | 'notifications'>('map');
  const [rides, setRides] = useState<Ride[]>(MOCK_RIDES);
  const [students, setStudents] = useState<Student[]>([CURRENT_USER, ...MOCK_STUDENTS]);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [activeRideId, setActiveRideId] = useState<string>('ride_felipe_1');

  // Find currently active matched ride configuration
  const activeRide = rides.find(r => r.id === activeRideId) || rides[0] || null;

  // Sync simulation status changes with local rides state
  const handleSimulationStatusChange = (status: 'scheduled' | 'active' | 'completed') => {
    setRides(prev => prev.map(ride => {
      if (ride.id === activeRideId) {
        return { 
          ...ride, 
          status,
          currentPathIndex: status === 'completed' ? ride.routePath.length - 1 : ride.currentPathIndex
        };
      }
      return ride;
    }));

    if (status === 'completed' && activeRide) {
      // Trigger completion notification
      const completeNotif: Notification = {
        id: `notif_${Date.now()}`,
        type: 'general',
        title: 'Trajeto Concluído!',
        text: `A carona com ${activeRide.driverName} chegou ao destino "${activeRide.destinationName}". Lembre-se de deixar uma avaliação de segurança!`,
        timestamp: 'Agora mesmo',
        unread: true,
        rideId: activeRide.id
      };
      setNotifications(prev => [completeNotif, ...prev]);
    }
  };

  // Add new recurrent ride OFFERED by user
  const handleAddRide = (newRide: Ride) => {
    setRides(prev => [newRide, ...prev]);
    setActiveRideId(newRide.id);
    setActiveTab('map'); // Switch to map to view the new route line

    const createNotif: Notification = {
      id: `notif_${Date.now()}`,
      type: 'general',
      title: 'Nova Rota Criada',
      text: `Você disponibilizou assentos na rota de ${newRide.originName.split(' (')[0]} para ${newRide.destinationName.split(' (')[0]} às ${newRide.time}.`,
      timestamp: 'Agora mesmo',
      unread: true
    };
    setNotifications(prev => [createNotif, ...prev]);
  };

  // Chat message sending flow + simulated delayed reply
  const handleSendMessage = (text: string) => {
    if (!activeRide) return;

    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      rideId: activeRide.id,
      senderId: CURRENT_USER.id,
      senderName: CURRENT_USER.name,
      senderAvatar: CURRENT_USER.avatar,
      text,
      timestamp: 'Agora mesmo'
    };

    setMessages(prev => [...prev, newMsg]);

    // Simulated student interactive response logic after 3 seconds
    const possibleReplies = [
      "Beleza Felipe! Já estou me preparando e descendo pro ponto.",
      "Fechado! Estarei esperando na guarita secundária em 5 min.",
      "Pode deixar, sem atrasos por mim. Já fiz o Pix das despesas!",
      "Legal! O trânsito na rampa principal tá rápido hoje.",
      "Obrigado pelo aviso! Estarei de casaco vermelho em frente à biblioteca."
    ];

    const randomReply = possibleReplies[Math.floor(Math.random() * possibleReplies.length)];
    const alternateReponder = activeRide.passengers.find(p => p.studentId !== CURRENT_USER.id) || MOCK_STUDENTS[0];

    setTimeout(() => {
      const simMsg: Message = {
        id: `msg_sim_${Date.now()}`,
        rideId: activeRide.id,
        senderId: alternateReponder.studentId,
        senderName: alternateReponder.name,
        senderAvatar: alternateReponder.avatar,
        text: randomReply,
        timestamp: 'Agora mesmo'
      };
      setMessages(prev => [...prev, simMsg]);
    }, 3000);
  };

  // Approve or decline a passenger seat request
  const handleUpdateRideApproval = (rideId: string, studentId: string, action: 'approve' | 'reject') => {
    setRides(prev => prev.map(ride => {
      if (ride.id === rideId) {
        const updatedPassengers = ride.passengers.map(p => {
          if (p.studentId === studentId) {
            return { ...p, status: action === 'approve' ? 'approved' as const : 'rejected' as const };
          }
          return p;
        });

        const changeCount = action === 'approve' ? -1 : 0;

        return {
          ...ride,
          passengers: updatedPassengers,
          availableSeats: Math.max(0, ride.availableSeats + changeCount)
        };
      }
      return ride;
    }));

    const targetStudent = students.find(s => s.id === studentId);
    if (!targetStudent) return;

    const notif: Notification = {
      id: `notif_${Date.now()}`,
      type: 'general',
      title: action === 'approve' ? 'Solicitação Aprovada!' : 'Solicitação Rejeitada',
      text: action === 'approve' 
        ? `Você aprovou a vaga para ${targetStudent.name} em sua carona recorrente.` 
        : `Você recusou a participação de ${targetStudent.name} no trajeto.`,
      timestamp: 'Agora mesmo',
      unread: true
    };
    setNotifications(prev => [notif, ...prev]);
  };

  // Submit new review + recalculate user rating mathematically for high fidelity
  const handleAddReview = (newReview: Review) => {
    setReviews(prev => [newReview, ...prev]);

    // Update target student average score mathematically
    setStudents(prev => prev.map(student => {
      if (student.id === newReview.ratedUserId) {
        const count = student.reviewsCount;
        const currentSum = student.rating * count;
        const nextAverage = (currentSum + newReview.rating) / (count + 1);

        return {
          ...student,
          rating: Number(nextAverage.toFixed(1)),
          reviewsCount: count + 1
        };
      }
      return student;
    }));

    // Update rating indicators inside the rides references if matched driver
    setRides(prev => prev.map(ride => {
      if (ride.driverId === newReview.ratedUserId) {
        const driverObj = students.find(s => s.id === newReview.ratedUserId);
        if (driverObj) {
          const nextCount = driverObj.reviewsCount + 1;
          const currentSum = driverObj.rating * driverObj.reviewsCount;
          const nextAverage = (currentSum + newReview.rating) / nextCount;
          return { ...ride, driverRating: Number(nextAverage.toFixed(1)) };
        }
      }
      return ride;
    }));
  };

  // Confirm Pix transfer receive and update Pocket ledgers
  const handleConfirmPayment = (amount: number, senderName: string) => {
    const paymentNotif: Notification = {
      id: `notif_${Date.now()}`,
      type: 'expense_paid',
      title: 'PIX Recebido!',
      text: `Você confirmou o recebimento de R$ ${amount.toFixed(2)} enviado por ${senderName}.`,
      timestamp: 'Agora mesmo',
      unread: true
    };
    setNotifications(prev => [paymentNotif, ...prev]);
  };

  const handleDismissNotification = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadAlerts = notifications.filter(n => n.unread).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-indigo-600 selection:text-white">
      
      {/* Top Main Toolbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center shrink-0 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-100">
            <Compass className="w-4.5 h-4.5 animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-1.5 leading-none">
              Carona Acadêmica
              <span className="text-[9px] font-bold py-0.5 px-1.5 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 uppercase tracking-widest font-mono select-none">
                UniSinc
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 mt-1 font-mono leading-none">Comunidade Universitária Segura</p>
          </div>
        </div>

        {/* Felipe credential preview */}
        <div className="flex items-center gap-5">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] text-slate-400 font-medium">Conta de Estudante Ativa</span>
            <span className="text-[10.5px] text-indigo-600 font-mono font-medium">{CURRENT_USER.verifiedEmail}</span>
          </div>

          {/* Quick notification bubble */}
          <button 
            onClick={() => setActiveTab('notifications')}
            className="relative p-2 rounded-xl bg-white border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4 text-slate-500" />
            {unreadAlerts > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                {unreadAlerts}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Grid: Sidebar Navigator + Central Screen Panel */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* LEFT NAV BAR CONTROL */}
        <aside className="md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block px-1 select-none">MENU NAVEGAÇÃO</span>
            
            <nav className="space-y-1.5 flex flex-row md:flex-col overflow-x-auto md:overflow-visible pb-3 md:pb-0 gap-2 md:gap-0 font-medium">
              
              <button
                onClick={() => setActiveTab('map')}
                className={`w-full shrink-0 md:shrink flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-semibold tracking-tight transition-all text-left border ${
                  activeTab === 'map' 
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 border-transparent hover:bg-slate-100'
                }`}
              >
                <Compass className={`w-4 h-4 ${activeTab === 'map' ? 'text-indigo-600' : ''}`} />
                Rastreamento e GPS
              </button>

              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full shrink-0 md:shrink flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-semibold tracking-tight transition-all text-left border ${
                  activeTab === 'dashboard' 
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 border-transparent hover:bg-slate-100'
                }`}
              >
                <Car className={`w-4 h-4 ${activeTab === 'dashboard' ? 'text-indigo-600' : ''}`} />
                Painel de Controle
              </button>

              <button
                onClick={() => setActiveTab('chat')}
                className={`w-full shrink-0 md:shrink flex items-center justify-between py-3 px-4 rounded-xl text-xs font-semibold tracking-tight transition-all text-left border ${
                  activeTab === 'chat' 
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 border-transparent hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <MessageSquare className={`w-4 h-4 ${activeTab === 'chat' ? 'text-indigo-600' : ''}`} />
                  Chat Interno
                </span>
                <span className="bg-white font-mono text-[9px] text-slate-500 px-1.5 py-0.5 rounded font-bold border border-slate-100">
                  {rides.length} canais
                </span>
              </button>

              <button
                onClick={() => setActiveTab('expenses')}
                className={`w-full shrink-0 md:shrink flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-semibold tracking-tight transition-all text-left border ${
                  activeTab === 'expenses'
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-100 shadow-sm'
                    : 'text-slate-505 hover:text-slate-800 border-transparent hover:bg-slate-100'
                }`}
              >
                <CreditCard className={`w-4 h-4 ${activeTab === 'expenses' ? 'text-indigo-600' : ''}`} />
                Compartilhar Despesas
              </button>

              <button
                onClick={() => setActiveTab('reviews')}
                className={`w-full shrink-0 md:shrink flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-semibold tracking-tight transition-all text-left border ${
                  activeTab === 'reviews'
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 border-transparent hover:bg-slate-100'
                }`}
              >
                <ShieldCheck className={`w-4 h-4 ${activeTab === 'reviews' ? 'text-indigo-600' : ''}`} />
                Comunidade Segura
              </button>

              <button
                onClick={() => setActiveTab('notifications')}
                className={`relative w-full shrink-0 md:shrink flex items-center gap-3 py-3 px-4 rounded-xl text-xs font-semibold tracking-tight transition-all text-left border ${
                  activeTab === 'notifications'
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 border-transparent hover:bg-slate-100'
                }`}
              >
                <Bell className={`w-4 h-4 ${activeTab === 'notifications' ? 'text-indigo-600' : ''}`} />
                Alteração de Horários
                {unreadAlerts > 0 && (
                  <span className="absolute right-4 bg-indigo-600 text-white font-mono text-[8.5px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                    {unreadAlerts}
                  </span>
                )}
              </button>

            </nav>
          </div>

          {/* Quick Active Route detail card */}
          {activeRide && (
            <div className="hidden md:block p-4 mt-6 bg-white border border-slate-100 rounded-2xl space-y-3.5 shadow-sm">
              <div className="flex justify-between items-center text-[10px] font-mono text-indigo-600 uppercase font-semibold">
                <span>COMUTE ROTA SELECIONADA</span>
                <span className="text-slate-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Pronto
                </span>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs text-slate-800 font-bold leading-none truncate">{activeRide.driverName}</p>
                <p className="text-[10px] text-slate-400 font-mono">Saída comum às {activeRide.time}</p>
              </div>

              <div className="text-[11px] space-y-1.5 border-t border-slate-100 pt-3 text-slate-500">
                <div className="flex items-center gap-1.5 justify-between">
                  <span>Preço individual:</span>
                  <span className="text-emerald-600 font-mono font-semibold font-bold">R$ {activeRide.pricePerPassenger.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-1.5 justify-between">
                  <span>Assentos livres:</span>
                  <span className="text-indigo-600 font-mono font-semibold">{activeRide.availableSeats}</span>
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* ACTIVE SCREEN RENDERER */}
        <main className="md:col-span-3 space-y-6">
          {activeTab === 'map' && (
            <MapComponent 
              activeRide={activeRide}
              onSimulationStatusChange={handleSimulationStatusChange}
            />
          )}

          {activeTab === 'dashboard' && (
            <DashboardComponent
              currentUser={CURRENT_USER}
              rides={rides}
              onSelectRide={(r) => {
                setActiveRideId(r.id);
                // Also toggle selected item state helper line
              }}
              selectedRideId={activeRideId}
              onAddRide={handleAddRide}
              onUpdateRideApproval={handleUpdateRideApproval}
            />
          )}

          {activeTab === 'chat' && (
            <ChatComponent
              currentUser={CURRENT_USER}
              activeRide={activeRide}
              messages={messages}
              onSendMessage={handleSendMessage}
            />
          )}

          {activeTab === 'expenses' && (
            <ExpenseTrackerComponent
              currentUser={CURRENT_USER}
              rides={rides}
              onConfirmPayment={handleConfirmPayment}
            />
          )}

          {activeTab === 'reviews' && (
            <ReviewSystemComponent
              currentUser={CURRENT_USER}
              reviews={reviews}
              students={students}
              onAddReview={handleAddReview}
            />
          )}

          {activeTab === 'notifications' && (
            <NotificationsFeedComponent
              notifications={notifications}
              onDismissNotification={handleDismissNotification}
              onClearAll={handleClearAllNotifications}
            />
          )}
        </main>

      </div>

      {/* Footer copyright */}
      <footer className="bg-white border-t border-slate-100 py-6 px-6 text-center text-slate-500 text-[10px] shrink-0 font-mono leading-relaxed mt-10">
        <p>© 2026 UniSinc Caronas Universitárias. Projetado para integração e segurança acadêmica de estudantes.</p>
        <p className="text-slate-400 mt-1 font-sans">Desenvolvido em conformidade sanitária e de trânsito. Nenhuma transação com fins comerciais é operada.</p>
      </footer>

    </div>
  );
}
