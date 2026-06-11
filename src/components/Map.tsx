import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Compass, AlertCircle, Play, Square, FastForward, CheckCircle, Info, Users, CreditCard } from 'lucide-react';
import { CAMPUSES, Campus, Ride } from '../types';

interface MapProps {
  activeRide: Ride | null;
  onSimulationStatusChange?: (status: 'scheduled' | 'active' | 'completed') => void;
}

export default function Map({ activeRide, onSimulationStatusChange }: MapProps) {
  const [simulationActive, setSimulationActive] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [simulatedSpeed, setSimulatedSpeed] = useState(0);
  const [etaMinutes, setEtaMinutes] = useState(0);
  const [selectedCampus, setSelectedCampus] = useState<Campus | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  // Reset simulation when active ride changes
  useEffect(() => {
    setSimulationActive(false);
    setCurrentIndex(0);
    setSimulatedSpeed(0);
    if (activeRide) {
      setEtaMinutes(activeRide.routePath.length * 4);
      setLogs([`Carona para "${activeRide.destinationName}" agendada para ${activeRide.time}. Pronto para iniciar.`]);
    } else {
      setEtaMinutes(0);
      setLogs(['Nenhuma rota ativa selecionada no painel.']);
    }
  }, [activeRide]);

  // Telemetry loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (simulationActive && activeRide) {
      const pathLength = activeRide.routePath.length;

      if (currentIndex < pathLength - 1) {
        timer = setTimeout(() => {
          const nextIndex = currentIndex + 1;
          setCurrentIndex(nextIndex);
          
          // Randomize speed a bit for realism (40 - 65 km/h)
          const newSpeed = Math.floor(Math.random() * 25) + 40;
          setSimulatedSpeed(newSpeed);

          // Standard decrementing ETA
          const remainingPath = pathLength - 1 - nextIndex;
          const newEta = remainingPath * 4 + Math.max(1, Math.floor(Math.random() * 3));
          setEtaMinutes(newEta);

          // Logs trigger based on state
          const passengerNames = activeRide.passengers
            .filter(p => p.status === 'approved')
            .map(p => p.name);

          let logMessage = '';
          if (nextIndex === 1) {
            logMessage = `🚗 Partida iniciada de "${activeRide.originName}". Velocidade de cruzeiro atingida.`;
          } else if (nextIndex === Math.floor(pathLength / 2)) {
            logMessage = `📍 Passando pelo ponto de controle intermediário. Sem ocorrências de trânsito.`;
            if (passengerNames.length > 0) {
              logMessage += ` Passageiros embarcados: ${passengerNames.join(', ')}.`;
            }
          } else if (nextIndex === pathLength - 1) {
            logMessage = `🏁 Carona Concluída com sucesso! Chegamos ao destino "${activeRide.destinationName}".`;
            setSimulationActive(false);
            setSimulatedSpeed(0);
            setEtaMinutes(0);
            if (onSimulationStatusChange) {
              onSimulationStatusChange('completed');
            }
          } else {
            logMessage = `🛣️ Transitando na Avenida Universitária. ETA estimado: ${newEta} minutos.`;
          }
          setLogs(prev => [logMessage, ...prev].slice(0, 5));

        }, 4000); // Step every 4 seconds
      } else {
        setSimulationActive(false);
        setSimulatedSpeed(0);
        setEtaMinutes(0);
      }
    }
    return () => clearTimeout(timer);
  }, [simulationActive, currentIndex, activeRide, onSimulationStatusChange]);

  const handleStartSimulation = () => {
    if (!activeRide) return;
    if (activeRide.status === 'completed') {
      setCurrentIndex(0);
    }
    setSimulationActive(true);
    if (onSimulationStatusChange && activeRide.status !== 'active') {
      onSimulationStatusChange('active');
    }
    setLogs(prev => ['🚦 Iniciando rastreamento de trajeto em tempo real...', ...prev]);
  };

  const handleStopSimulation = () => {
    setSimulationActive(false);
    setSimulatedSpeed(0);
    setLogs(prev => ['⏹️ Rastreamento em tempo real pausado pelo usuário.', ...prev]);
  };

  const currentCoords = activeRide 
    ? activeRide.routePath[currentIndex] 
    : { x: 50, y: 50 }; // Default middle of screen

  return (
    <div id="section-map" className="relative grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Interactive Map Visualizer */}
      <div className="lg:col-span-2 relative bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-md min-h-[420px] sm:min-h-[500px] flex flex-col justify-between animate-fadeIn">
        {/* Header telemetry / grid lines Overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }} />

        {/* Map Header details */}
        <div className="relative z-10 bg-white/80 backdrop-blur-sm border-b border-slate-100 p-4 flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">Interface GPS Acadêmica</span>
          </div>
          {activeRide && (
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="text-slate-400">Origem: <strong className="text-amber-600 font-normal">{activeRide.originName.substring(0, 18)}...</strong></span>
              <span className="text-slate-400">Destino: <strong className="text-indigo-600 font-normal">{activeRide.destinationName.substring(0, 18)}...</strong></span>
            </div>
          )}
        </div>

        {/* Vector SVG Map Container */}
        <div className="relative flex-1 w-full h-[320px] bg-slate-50 flex items-center justify-center p-4">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            
            {/* Styled roads network layout behind */}
            {/* Road 1 */}
            <line x1="15" y1="18" x2="48" y2="68" stroke="#cbd5e1" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="1 3" />
            <line x1="48" y1="68" x2="18" y2="72" stroke="#cbd5e1" strokeWidth="1.2" strokeLinecap="round" />
            
            {/* Road 2 */}
            <path d="M 15 18 Q 28 29, 42 35" fill="none" stroke="#e2e8f0" strokeWidth="1.2" />

            {/* Road 3 */}
            <line x1="42" y1="35" x2="48" y2="68" stroke="#cbd5e1" strokeWidth="1.2" />
            <path d="M 48 68 Q 62 83, 74 82" fill="none" stroke="#e2e8f0" strokeWidth="1.2" />

            {/* Road 4 */}
            <path d="M 80 22 Q 62 46, 48 68" fill="none" stroke="#e2e8f0" strokeWidth="1.2" />

            {/* Road 5 */}
            <line x1="74" y1="82" x2="80" y2="22" stroke="#cbd5e1" strokeWidth="1.0" strokeDasharray="2 2" />

            {/* Interactive Grid lines */}
            <circle cx="50" cy="50" r="45" fill="none" stroke="#000000" strokeOpacity="0.02" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="#000000" strokeOpacity="0.02" strokeWidth="0.5" />

            {/* ACTIVE ROUTE LINE HIGHLIGHT */}
            {activeRide && (
              <polyline
                points={activeRide.routePath.map(p => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-40"
              />
            )}

            {/* Completed route line indicator */}
            {activeRide && currentIndex > 0 && (
              <polyline
                points={activeRide.routePath.slice(0, currentIndex + 1).map(p => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>

          {/* Render University Campus Nodes as Pins */}
          {CAMPUSES.map((campus) => {
            const isOrigin = activeRide?.originName.includes(campus.name.split(' (')[0]);
            const isDest = activeRide?.destinationName.includes(campus.name.split(' (')[0]);
            const isTargeted = selectedCampus?.id === campus.id;

            return (
              <button
                key={campus.id}
                onClick={() => setSelectedCampus(campus)}
                style={{ left: `${campus.x}%`, top: `${campus.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-20 transition-all focus:outline-none"
              >
                {/* Visual Pin Aura */}
                <div 
                  style={{ borderColor: campus.color }}
                  className={`absolute -inset-3 rounded-full border opacity-0 group-hover:opacity-40 transition-opacity duration-300 animate-ping ${
                    isOrigin ? 'opacity-50 border-amber-500' : ''
                  } ${isDest ? 'opacity-50 border-indigo-500' : ''}`}
                />
                
                {/* Pin Dot container */}
                <div className={`p-1.5 rounded-full shadow-md transition-transform duration-200 group-hover:scale-125 ${
                  isOrigin ? 'bg-amber-500 text-black ring-4 ring-amber-500/20' :
                  isDest ? 'bg-indigo-600 text-white ring-4 ring-indigo-500/20' :
                  'bg-white text-slate-700 border border-slate-200'
                }`}>
                  <MapPin className="w-3.5 h-3.5" style={{ color: (isOrigin || isDest) ? undefined : campus.color }} />
                </div>

                {/* Micro tooltip name popup */}
                <span className="absolute left-1/2 bottom-5 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30 font-medium font-sans">
                  {campus.name.split(' (')[0]}
                </span>
              </button>
            );
          })}

          {/* REAL TIME VEHICLE MARKER */}
          <AnimatePresence>
            {activeRide && (
              <motion.div
                style={{ left: `${currentCoords.x}%`, top: `${currentCoords.y}%` }}
                animate={{ x: '-50%', y: '-50%' }}
                transition={{ duration: 0.8 }}
                className="absolute z-30 transform cursor-pointer"
              >
                <div className="relative">
                  {/* Glowing background ring */}
                  <div className={`absolute -inset-3 rounded-full opacity-60 animate-ping ${
                    simulationActive ? 'bg-emerald-500/20' : 'bg-indigo-500/20'
                  }`} />
                  
                  {/* Car Box representing GPS tracker */}
                  <div className={`p-1.5 rounded-xl text-white shadow-md flex items-center justify-center border-2 ${
                    simulationActive 
                      ? 'bg-emerald-500 border-white' 
                      : 'bg-indigo-600 border-white'
                  }`}>
                    <Navigation className={`w-3.5 h-3.5 transform transition-transform ${
                      simulationActive ? 'rotate-[45deg]' : 'rotate-0'
                    }`} />
                  </div>

                  {/* Bubble showing current Speed / Driver Name */}
                  <div className="absolute left-1/2 -top-10 -translate-x-1/2 bg-white border border-slate-150 py-0.5 px-2 rounded-md shadow flex items-center gap-1.5 whitespace-nowrap text-[10px] text-slate-800">
                    <span className="font-semibold text-indigo-600">{activeRide.driverName.split(' ')[0]}</span>
                    <span className="text-slate-350">|</span>
                    <span className="font-mono text-emerald-600">{simulationActive ? `${simulatedSpeed} km/h` : 'Pausado'}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Selected Campus Information Drawer */}
        {selectedCampus && (
          <div className="m-3 p-3 bg-white border border-slate-200 rounded-xl relative z-20 text-xs text-slate-700 shadow-lg animate-fadeIn transition-all">
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedCampus.color }} />
                {selectedCampus.name}
              </span>
              <button 
                onClick={() => setSelectedCampus(null)}
                className="text-slate-400 hover:text-slate-600 font-mono text-sm leading-none"
              >
                ✕
              </button>
            </div>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              Coordenadas: X: {selectedCampus.x}%, Y: {selectedCampus.y}%. {
                selectedCampus.id === 'estacao_metro' 
                  ? 'Ponto de conexão principal com trens suburbanos e ônibus intermunicipais.'
                  : selectedCampus.id === 'moradia_estudantil'
                    ? 'Alojamento comunitário gratuito. Elevado volume de partidas no período matutino.'
                    : 'Instalação universitária oficial com fluxo recorrente de caronas matinais e noturnas.'
              }
            </p>
          </div>
        )}

        {/* Telemetry dashboard footer */}
        <div className="bg-white border-t border-slate-100 p-4 relative z-10 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-6">
            <div>
              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono">STATUS DO GPS</span>
              <span className={`text-xs font-semibold ${
                simulationActive ? 'text-emerald-600' : activeRide ? 'text-indigo-600' : 'text-slate-400'
              }`}>
                {simulationActive ? '• Em Rota' : activeRide ? '• Pronto' : 'Aguardando Rota'}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono">ESTIMATIVA (ETA)</span>
              <span className="text-xs font-semibold text-slate-800 font-mono">
                {etaMinutes > 0 ? `${etaMinutes} min` : '0 min'}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono">VELOCIDADE</span>
              <span className="text-xs font-semibold text-slate-800 font-mono">
                {simulatedSpeed} km/h
              </span>
            </div>
          </div>

          {/* Simulate actions buttons */}
          <div className="flex items-center gap-2">
            {!simulationActive ? (
              <button
                disabled={!activeRide}
                onClick={handleStartSimulation}
                className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-505 text-white shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Rastrear Agora
              </button>
            ) : (
              <button
                onClick={handleStopSimulation}
                className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-100 hover:bg-red-100 transition-all font-mono"
              >
                <Square className="w-3 h-3 fill-current text-red-700" />
                Pausar GPS
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Ride Summary & Live Feed Log */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-800 font-bold text-sm tracking-tight flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-500" />
              Telemetria e Rastreamento
            </h3>
            <span className="text-[10px] font-mono text-slate-400 uppercase bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
              Logs de Comunidade
            </span>
          </div>

          {activeRide ? (
            <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
              <div className="flex items-center gap-3">
                <img 
                  src={activeRide.driverAvatar} 
                  alt={activeRide.driverName} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-205 bg-white"
                />
                <div>
                  <h4 className="text-slate-800 text-xs font-bold">{activeRide.driverName}</h4>
                  <p className="text-[10px] text-slate-405 font-mono">Motorista • Nota ⭐ {activeRide.driverRating.toFixed(1)}</p>
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-200/60 pt-2 text-[11px] text-slate-600">
                <div className="flex justify-between">
                  <span>Rota ativa:</span>
                  <span className="text-slate-800 font-medium">Diária ({activeRide.days.join(', ')})</span>
                </div>
                <div className="flex justify-between">
                  <span>Partida comum:</span>
                  <span className="text-amber-600 font-medium">{activeRide.time}</span>
                </div>
                <div className="flex justify-between">
                  <span>Preço unitário / carona:</span>
                  <span className="text-emerald-700 font-semibold font-mono">R$ {activeRide.pricePerPassenger.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center bg-white p-2 rounded-lg mt-1 border border-slate-100/80">
                  <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
                    <Users className="w-3 h-3 text-indigo-500" />
                    Pas. Confirmados ({activeRide.passengers.filter(p => p.status === 'approved').length}):
                  </span>
                  <div className="flex -space-x-1.5 overflow-hidden">
                    {activeRide.passengers.filter(p => p.status === 'approved').map((p, i) => (
                      <img
                        key={p.studentId}
                        src={p.avatar}
                        alt={p.name}
                        title={p.name}
                        className="w-4.5 h-4.5 rounded-full ring-2 ring-white object-cover"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-slate-50 border border-slate-150 border-dashed rounded-xl flex flex-col items-center text-center py-8">
              <AlertCircle className="w-7 h-7 text-slate-400 mb-2" />
              <p className="text-slate-700 text-xs font-semibold">Sem Carona Selecionada</p>
              <p className="text-slate-400 text-[10px] max-w-[200px] mt-1">
                Selecione uma viagem recorrente no painel ao lado para pintar a rota e simular o GPS.
              </p>
            </div>
          )}

          {/* Simulated Activity Feed */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wide">Registro de Eventos do Trajeto</span>
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 h-[150px] overflow-y-auto font-mono text-[10px] space-y-2">
              {logs.map((log, idx) => (
                <div 
                  key={idx} 
                  className={`pb-1.5 border-b border-slate-100/60 last:border-0 ${
                    idx === 0 ? 'text-slate-800 font-semibold' : 'text-slate-400'
                  }`}
                >
                  <span className="text-slate-350 mr-1.5">[{new Date().toLocaleTimeString(undefined, {hour12: false, hour: '2-digit', minute:'2-digit'})}]</span>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Safety Note */}
        <div className="mt-4 p-3 bg-indigo-50 border border-indigo-100 rounded-xl flex items-start gap-2.5">
          <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <p className="text-[10px] text-indigo-700 leading-relaxed">
            <strong>Selo Comunidade Segura:</strong> Esse trajeto utiliza apenas coordenadas conhecidas do campus universitário. O sinal de telemetria é compartilhado automaticamente com contatos de emergência cadastrados.
          </p>
        </div>
      </div>

    </div>
  );
}
