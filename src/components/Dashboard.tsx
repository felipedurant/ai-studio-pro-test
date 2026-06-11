import React, { useState } from 'react';
import { 
  Car, Users, Calendar, Clock, Plus, ArrowRight, Check, X, Search, 
  MapPin, DollarSign, Filter, Sparkles, CheckCircle2, ShieldAlert
} from 'lucide-react';
import { Campus, Ride, Student, CAMPUSES } from '../types';

interface DashboardProps {
  currentUser: Student;
  rides: Ride[];
  onSelectRide: (ride: Ride) => void;
  selectedRideId?: string;
  onAddRide: (newRide: Ride) => void;
  onUpdateRideApproval: (rideId: string, studentId: string, action: 'approve' | 'reject') => void;
}

export default function Dashboard({
  currentUser,
  rides,
  onSelectRide,
  selectedRideId,
  onAddRide,
  onUpdateRideApproval
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'passenger' | 'driver'>('passenger');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCampus, setFilterCampus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New ride form inputs
  const [origin, setOrigin] = useState(CAMPUSES[0].name);
  const [destination, setDestination] = useState(CAMPUSES[1].name);
  const [time, setTime] = useState('08:00');
  const [price, setPrice] = useState(7.50);
  const [seats, setSeats] = useState(3);
  const [selectedDays, setSelectedDays] = useState<string[]>(['Seg', 'Qua', 'Sex']);
  const [description, setDescription] = useState('');

  const daysOptions = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'];

  const handleToggleDay = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const calculateSuggestedPrice = () => {
    // Basic dynamic pricing generator based on visual distances
    if (origin.includes('Alojamento') || destination.includes('Alojamento')) return 8.50;
    if (origin.includes('Saúde') || destination.includes('Saúde')) return 10.00;
    return 6.00;
  };

  const handleOriginChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setOrigin(val);
    // Suggest price automatically based on route combinations
    setPrice(val.includes('Alojamento') ? 8.50 : 6.00);
  };

  const handleCreateRide = (e: React.FormEvent) => {
    e.preventDefault();
    const newRide: Ride = {
      id: `ride_${Date.now()}`,
      driverId: currentUser.id,
      driverName: currentUser.name,
      driverAvatar: currentUser.avatar,
      driverRating: currentUser.rating,
      originName: origin,
      destinationName: destination,
      time,
      days: selectedDays.length > 0 ? selectedDays : ['Seg'],
      availableSeats: seats,
      totalSeats: seats + 1,
      pricePerPassenger: price,
      status: 'scheduled',
      recurrent: true,
      passengers: [],
      routePath: [
        { x: 30, y: 70 },
        { x: 45, y: 55 },
        { x: 60, y: 40 }
      ], // Simplified path
      currentPathIndex: 0,
      description: description || `Carona recorrente para faculdade. Saída em dias de aula às ${time}.`
    };

    onAddRide(newRide);
    setShowAddModal(false);
    // Reset form
    setDescription('');
  };

  // Filter rides based on search query or selected campus options
  const filteredRides = rides.filter(ride => {
    const matchesSearch = 
      ride.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ride.originName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ride.destinationName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCampus = filterCampus === 'all' || 
      ride.originName.includes(filterCampus) || 
      ride.destinationName.includes(filterCampus);

    return matchesSearch && matchesCampus;
  });

  const myOfferedRides = rides.filter(r => r.driverId === currentUser.id);
  const myJoinedRides = rides.filter(r => 
    r.driverId !== currentUser.id && 
    r.passengers.some(p => p.studentId === currentUser.id)
  );

  return (
    <div className="space-y-6">
      
      {/* Header Profile Switcher */}
      <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center bg-gradient-to-r from-white to-slate-50 gap-4 shadow-sm animate-fadeIn">
        
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500"
            />
            {currentUser.isVerified && (
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white flex items-center justify-center">
                ✓
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-slate-900 font-bold text-sm leading-tight">{currentUser.name}</h2>
              <span className="text-[10px] text-slate-505 px-1.5 py-0.5 bg-slate-100 border border-slate-200/50 rounded font-semibold font-mono">
                Semestre {currentUser.semester}º
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{currentUser.course}</p>
          </div>
        </div>

        {/* Tab Selection Switch */}
        <div className="flex bg-slate-105 p-1 rounded-xl border border-slate-200/50 w-full sm:w-auto font-medium">
          <button
            onClick={() => setActiveTab('passenger')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'passenger' 
                ? 'bg-white text-indigo-700 shadow-sm border border-slate-205/50 font-bold' 
                : 'text-slate-500 hover:text-slate-805'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Pegar Carona
          </button>
          <button
            onClick={() => setActiveTab('driver')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'driver' 
                ? 'bg-white text-indigo-700 shadow-sm border border-slate-205/50 font-bold' 
                : 'text-slate-500 hover:text-slate-805'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            Oferecer Carona
          </button>
        </div>
      </div>

      {/* Driver View Panel */}
      {activeTab === 'driver' && (
        <div className="space-y-6">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-medium">
            <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 uppercase block">Minhas Viagens Recorrentes</span>
              <span className="text-xl font-bold text-slate-800 font-mono mt-0.5 block">{myOfferedRides.length} Ativas</span>
            </div>
            <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 uppercase block">Meu Veículo</span>
              <span className="text-xs font-semibold text-slate-700 mt-1 block font-sans">
                {currentUser.vehicle?.model} • <strong className="text-slate-500 font-mono font-normal">{currentUser.vehicle?.plate}</strong>
              </span>
            </div>
            <div className="bg-none flex items-center justify-end">
              <button
                onClick={() => setShowAddModal(true)}
                className="w-full bg-indigo-600 text-white font-semibold text-xs py-3 px-4 rounded-xl shadow-sm hover:bg-indigo-700 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Criar Viagem Recorrente
              </button>
            </div>
          </div>

          {/* Pending Passenger Seating Request Panel */}
          {myOfferedRides.some(r => r.passengers.some(p => p.status === 'pending')) && (
            <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-4 space-y-3 shadow-sm animate-fadeIn">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h3 className="text-indigo-900 text-xs font-semibold uppercase tracking-wider">Aprovação de Passageiros</h3>
              </div>
              <div className="space-y-3">
                {myOfferedRides.map(ride => 
                  ride.passengers.filter(p => p.status === 'pending').map(passenger => (
                    <div 
                      key={`${ride.id}_${passenger.studentId}`}
                      className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-slate-200/60 p-3.5 rounded-xl gap-3 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={passenger.avatar} 
                          alt={passenger.name} 
                          className="w-9 h-9 rounded-full object-cover ring-2 ring-slate-100"
                        />
                        <div>
                          <p className="text-slate-800 text-xs font-bold leading-none">{passenger.name}</p>
                          <p className="text-[10px] text-slate-400 mt-1">{passenger.course}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">Destino comum: <strong className="text-indigo-600 font-sans font-medium">{ride.destinationName}</strong></p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 w-full sm:w-auto self-end sm:self-auto">
                        <button
                          onClick={() => onUpdateRideApproval(ride.id, passenger.studentId, 'reject')}
                          className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3 py-1.5 text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Recusar
                        </button>
                        <button
                          onClick={() => onUpdateRideApproval(ride.id, passenger.studentId, 'approve')}
                          className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3.5 py-1.5 text-[11px] font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-all shadow-sm cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Aprovar Vaga
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Recurrent Offered Rides Lists */}
          <div className="space-y-3.5 animate-fadeIn">
            <h3 className="text-slate-400 text-xs font-mono uppercase tracking-wider">Minhas Linhas de Carona Oferecidas</h3>
            
            {myOfferedRides.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myOfferedRides.map(ride => {
                  const isSelected = selectedRideId === ride.id;
                  const approvedCount = ride.passengers.filter(p => p.status === 'approved').length;

                  return (
                    <div
                      key={ride.id}
                      onClick={() => onSelectRide(ride)}
                      className={`cursor-pointer p-4 rounded-xl border transition-all text-left flex flex-col justify-between shadow-sm ${
                        isSelected 
                          ? 'bg-white border-indigo-600 ring-1 ring-indigo-600 shadow-md' 
                          : 'bg-white border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-mono text-indigo-700 font-semibold uppercase bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                            Linha {ride.days.join(', ')}
                          </span>
                          <span className="text-xs font-mono font-semibold text-slate-705 flex items-center gap-1 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded">
                            <Clock className="w-3 h-3 text-amber-500" />
                            {ride.time}
                          </span>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 text-slate-700 text-xs font-semibold leading-relaxed">
                            <span className="w-2 rounded-full h-2 bg-amber-500 shrink-0" />
                            {ride.originName.split(' (')[0]}
                          </div>
                          <div className="pl-1 py-0.5 select-none font-medium">
                            <div className="w-[1.5px] h-3 bg-slate-200 ml-1" />
                          </div>
                          <div className="flex items-center gap-2 text-slate-700 text-xs font-semibold leading-relaxed">
                            <span className="w-2 rounded-full h-2 bg-indigo-600 shrink-0" />
                            {ride.destinationName.split(' (')[0]}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-500 font-semibold">
                        <span className="flex items-center gap-1 font-mono">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          {approvedCount}/{ride.totalSeats - 1} Vagas Preenchidas
                        </span>
                        <span className="text-emerald-600 font-bold font-mono">
                          R$ {ride.pricePerPassenger.toFixed(2)} / carona
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 text-center bg-white border border-slate-100 rounded-xl space-y-2 shadow-sm">
                <Car className="w-8 h-8 text-slate-250 mx-auto" />
                <p className="text-slate-605 text-xs font-semibold">Nenhuma carona sendo oferecida no momento</p>
                <p className="text-slate-400 text-[10px] max-w-[280px] mx-auto leading-relaxed">
                  Você pode usar o botão "Criar Viagem Recorrente" para registrar seus horários comuns e disponibilizar assentos aos seus colegas de curso.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Passenger View Panel */}
      {activeTab === 'passenger' && (
        <div className="space-y-6">
          
          {/* Active Comute Status Bar */}
          {myJoinedRides.length > 0 && (
            <div className="bg-white border border-slate-105 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-sm animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 text-indigo-705 rounded-xl border border-indigo-100">
                  <Calendar className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-slate-800 text-xs font-bold leading-none">Você possui carona agendada</h4>
                  <p className="text-[10px] text-slate-400 mt-1.5">
                    Com <strong className="text-slate-600 font-semibold">{myJoinedRides[0].driverName}</strong> saindo às {myJoinedRides[0].time}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onSelectRide(myJoinedRides[0])}
                className="text-[11px] font-semibold text-indigo-700 hover:text-indigo-800 flex items-center gap-1 border border-indigo-100 bg-indigo-50 hover:bg-indigo-100 py-1.5 px-3 rounded-lg cursor-pointer"
              >
                Ver no Rastreamento
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Filter & Search Bar */}
          <div className="bg-white border border-slate-100 rounded-2xl p-4 space-y-3 shadow-sm animate-fadeIn">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Buscar por nome de motorista, origem ou faculdade..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-150 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-sans"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 pt-3">
              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1 mr-2">
                <Filter className="w-3.5 h-3.5" />
                Filtrar Campus:
              </span>
              <button
                onClick={() => setFilterCampus('all')}
                className={`py-1 px-2.5 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                  filterCampus === 'all' 
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm font-semibold' 
                    : 'text-slate-500 hover:text-slate-800 border border-transparent hover:bg-slate-100/50'
                }`}
              >
                Todos os Trajetos
              </button>
              {CAMPUSES.map(c => (
                <button
                  key={c.id}
                  onClick={() => setFilterCampus(c.name.split(' (')[0])}
                  className={`py-1 px-2.5 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                    filterCampus === c.name.split(' (')[0]
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm font-semibold'
                      : 'text-slate-500 hover:text-slate-800 border border-transparent hover:bg-slate-100/50'
                  }`}
                >
                  {c.name.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Commutes listings */}
          <div className="space-y-3.5 animate-fadeIn">
            <h3 className="text-slate-400 text-xs font-mono uppercase tracking-wider font-semibold">Caronas Próximas Encontradas</h3>
            
            {filteredRides.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredRides.map(ride => {
                  const isSelected = selectedRideId === ride.id;
                  const myStatus = ride.passengers.find(p => p.studentId === currentUser.id)?.status;
                  const hasSeats = ride.availableSeats > 0;

                  return (
                    <div
                      key={ride.id}
                      onClick={() => onSelectRide(ride)}
                      className={`cursor-pointer p-4 rounded-xl border transition-all text-left flex flex-col justify-between shadow-sm hover:shadow-md ${
                        isSelected 
                          ? 'bg-white border-indigo-600 ring-1 ring-indigo-600 shadow-md' 
                          : 'bg-white border-slate-100 hover:border-slate-250'
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2">
                            <img 
                              src={ride.driverAvatar} 
                              alt={ride.driverName} 
                              className="w-8 h-8 rounded-full object-cover border border-slate-205 bg-white shadow-sm"
                            />
                            <div>
                              <h4 className="text-slate-800 text-xs font-bold leading-none">{ride.driverName}</h4>
                              <p className="text-[9px] text-slate-400 mt-1">⭐ {ride.driverRating.toFixed(1)} • {ride.days.join(', ')}</p>
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-end gap-1">
                            {myStatus === 'approved' && (
                              <span className="text-[9px] font-semibold font-sans text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 shadow-sm">
                                Confirmada
                              </span>
                            )}
                            {myStatus === 'pending' && (
                              <span className="text-[9px] font-semibold font-sans text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 shadow-sm">
                                Aguardando Aprovação
                              </span>
                            )}
                            {!myStatus && (
                              <span className="text-xs font-mono font-semibold text-slate-705 flex items-center gap-1 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded shadow-sm font-semibold">
                                <Clock className="w-3 h-3 text-amber-500" />
                                {ride.time}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Node timeline representation */}
                        <div>
                          <div className="flex items-center gap-2 text-slate-700 text-xs font-semibold leading-relaxed">
                            <span className="w-2 rounded-full h-2 bg-amber-500 shrink-0" />
                            {ride.originName.split(' (')[0]}
                          </div>
                          <div className="pl-1 py-0.5 select-none font-medium">
                            <div className="w-[1.5px] h-3.5 bg-slate-200 ml-1" />
                          </div>
                          <div className="flex items-center gap-2 text-slate-705 text-xs font-semibold leading-relaxed">
                            <span className="w-2 rounded-full h-2 bg-indigo-600 shrink-0" />
                            {ride.destinationName.split(' (')[0]}
                          </div>
                        </div>
                      </div>

                      {/* Footer costs Info */}
                      <div className="mt-4 pt-3.5 border-t border-slate-100 flex justify-between items-center text-[11px] font-medium text-slate-500">
                        <span className={`font-mono ${hasSeats ? 'text-slate-505' : 'text-red-500'}`}>
                          {hasSeats ? `${ride.availableSeats} assentos vagos` : 'Esgotada'}
                        </span>
                        <span className="text-emerald-600 font-bold font-mono text-sm leading-none">
                          R$ {ride.pricePerPassenger.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 text-center bg-white border border-slate-105 rounded-xl space-y-2 shadow-sm">
                <Search className="w-8 h-8 text-slate-250 mx-auto" />
                <p className="text-slate-600 text-xs font-semibold">Nenhuma carona encontrada para a busca</p>
                <p className="text-slate-400 text-[10px] max-w-[280px] mx-auto leading-relaxed">
                  Tente ajustar os filtros de campus ou a palavra-chave digitada na busca.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recurrent Setup Modal popup */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 w-full max-w-lg space-y-4 shadow-xl animate-scaleIn">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-slate-900 font-bold text-sm flex items-center gap-2">
                <Plus className="w-4 h-4 text-indigo-500" />
                Oferecer Rota de Carona Recorrente
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer text-sm leading-none font-sans"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateRide} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Ponto de Partida</label>
                  <select
                    value={origin}
                    onChange={handleOriginChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-805 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all cursor-pointer font-sans"
                  >
                    {CAMPUSES.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Destino Acadêmico</label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-805 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all cursor-pointer font-sans"
                  >
                    {CAMPUSES.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Horário de Saída</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-805 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Vagas de Passageiros</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={seats}
                    onChange={(e) => setSeats(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-805 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Divisão Sugerida (R$)</label>
                  <input
                    type="number"
                    step="0.50"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-4 text-xs text-slate-805 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Dias de Carona Recorrente</label>
                <div className="flex flex-wrap gap-2">
                  {daysOptions.map(day => {
                    const active = selectedDays.includes(day);
                    return (
                      <button
                        type="button"
                        key={day}
                        onClick={() => handleToggleDay(day)}
                        className={`py-1.5 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                          active 
                            ? 'bg-indigo-600 text-white shadow-sm' 
                            : 'bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Notas / Detalhes de Embarque</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ex: Saída pontual próximo à biblioteca central. Não tolero atrasos de mais de 5min."
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-850 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-sans"
                />
              </div>

              <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-start gap-2 text-[10px] text-emerald-850">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-600" />
                <p>
                  O valor de contribuição sugerido é de <strong>R$ {calculateSuggestedPrice().toFixed(2)}</strong> baseado na rota configurada. Isso evita caráter profissional (atividade regulada por órgãos de transporte público).
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 bg-transparent border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow cursor-pointer"
                >
                  Salvar Carona Recorrente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
