import React, { useState } from 'react';
import { CreditCard, Fuel, Users, Clipboard, CheckCircle, HelpCircle, DollarSign } from 'lucide-react';
import { Student, Ride } from '../types';

interface ExpenseTrackerProps {
  currentUser: Student;
  rides: Ride[];
  onConfirmPayment: (amount: number, senderName: string) => void;
}

export default function ExpenseTracker({
  currentUser,
  rides,
  onConfirmPayment
}: ExpenseTrackerProps) {
  // Fuel Calculator States
  const [distance, setDistance] = useState(15);
  const [efficiency, setEfficiency] = useState(11);
  const [fuelPrice, setFuelPrice] = useState(5.89);
  const [tolls, setTolls] = useState(0);
  const [ridersCount, setRidersCount] = useState(3);

  // Copy success feedback state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Mock pending transfers list state
  const [pendingTransfers, setPendingTransfers] = useState([
    { id: 'tx_1', senderName: 'Beatriz Costa', amount: 34.00, status: 'pending', rideName: 'Saída Alojamento (Seg-Sex)' },
    { id: 'tx_2', senderName: 'Lucas Oliveira', amount: 12.00, status: 'pending', rideName: 'Campus Saúde -> Metrô' },
    { id: 'tx_3', senderName: 'Thiago Mendes', amount: 8.50, status: 'pending', rideName: 'Alojamento -> Maracanã' }
  ]);

  const totalFuelCost = (distance / efficiency) * fuelPrice;
  const grandTotal = totalFuelCost + tolls;
  const splitCost = grandTotal / Math.max(1, ridersCount);

  const handleCopyPix = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleApproveTransfer = (id: string, amount: number, sender: string) => {
    setPendingTransfers(prev => prev.filter(tx => tx.id !== id));
    onConfirmPayment(amount, sender);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans">
      
      {/* Fuel Consumption Cost Calculator */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col justify-between shadow-sm animate-fadeIn">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Fuel className="w-4 h-4 text-indigo-600" />
            <h3 className="text-slate-805 text-xs font-semibold uppercase tracking-wider font-mono">Calculadora de Custo Justo</h3>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Calcule o custo exato do combustível e pedágios do seu deslocamento diário para realizar um rateio ético e amigável.
          </p>

          <form className="space-y-3 pt-2 text-xs font-medium">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1.5 font-semibold text-slate-400">Distância Trajeto (KM)</label>
                <input
                  type="number"
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1.5 font-semibold text-slate-400">Média Combustível (KM/L)</label>
                <input
                  type="number"
                  step="0.5"
                  value={efficiency}
                  onChange={(e) => setEfficiency(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1">
                <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1.5 font-semibold text-slate-400">Preço Gasolina</label>
                <input
                  type="number"
                  step="0.01"
                  value={fuelPrice}
                  onChange={(e) => setFuelPrice(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2 px-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1.5 font-semibold text-slate-400">Pedágios (R$)</label>
                <input
                  type="number"
                  value={tolls}
                  onChange={(e) => setTolls(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2 px-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1.5 font-semibold text-slate-400">Integrantes</label>
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={ridersCount}
                  onChange={(e) => setRidersCount(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2 px-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-sans"
                />
              </div>
            </div>
          </form>
        </div>

        {/* Display calculation output results */}
        <div className="mt-5 bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-3 shadow-inner">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-[9px] font-mono text-slate-400 uppercase">Custo Total da Viagem</span>
              <p className="text-lg font-bold text-slate-800 font-mono mt-0.5">R$ {grandTotal.toFixed(2)}</p>
            </div>
            <div>
              <span className="text-[9px] font-mono text-indigo-600 font-semibold uppercase">Rateio por Estudante</span>
              <p className="text-lg font-bold text-emerald-600 font-mono mt-0.5">R$ {splitCost.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="border-t border-slate-200/50 pt-2.5 text-[10px] text-slate-400 flex items-center justify-between font-medium">
            <span>Preço Gasolina: R$ {fuelPrice.toFixed(2)}</span>
            <span>Gasto: {(distance / efficiency).toFixed(2)} L de combustível</span>
          </div>
        </div>
      </div>

      {/* Ledger lists and copyable Pix coordinates info */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-sm animate-fadeIn">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-805 font-bold text-sm tracking-tight flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-indigo-600" />
              Livro Caixa Pix & Rateios
            </h3>
            <span className="text-[10px] font-mono text-slate-500 bg-slate-50 px-2.5 py-0.5 rounded border border-slate-200 shadow-inner">
              {pendingTransfers.length} Pendentes
            </span>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Selecione uma transação abaixo para atestar pagamento da carona acadêmica. Uma cópia da chave Pix do remetente pode ser feita imediatamente para transferência segura.
          </p>

          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 animate-fadeIn">
            {pendingTransfers.length > 0 ? (
              pendingTransfers.map((tx) => (
                <div key={tx.id} className="p-3 bg-slate-50/70 border border-slate-100 rounded-xl flex items-center justify-between gap-2.5 shadow-sm">
                  <div className="space-y-1">
                    <p className="text-slate-800 text-xs font-bold leading-none">{tx.senderName}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{tx.rideName}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-600 font-bold font-mono text-xs">
                      R$ {tx.amount.toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleApproveTransfer(tx.id, tx.amount, tx.senderName)}
                      className="p-1 px-2.5 bg-emerald-50 border border-emerald-100 text-emerald-700 hover:bg-emerald-100 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Liberar
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 bg-slate-50 border border-slate-150 border-dashed rounded-xl">
                <CheckCircle className="w-7 h-7 text-emerald-500 mx-auto mb-1.5" />
                <p className="text-slate-700 text-xs font-semibold">Tudo Liquidado!</p>
                <p className="text-slate-450 text-[10px] text-slate-400 mt-1">Não há rateios escolares pendentes de conciliação.</p>
              </div>
            )}
          </div>
        </div>

        {/* User's own Pix credentials key */}
        <div className="bg-slate-50 border border-slate-150 rounded-xl p-3.5 flex flex-col justify-between sm:flex-row items-center gap-3 shadow-inner">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[9px] font-mono text-slate-400 uppercase font-semibold">Minha Chave Pix padrão</span>
            <p className="text-xs font-semibold text-slate-700 font-mono tracking-wide">{currentUser.pixKey}</p>
          </div>
          <button
            onClick={() => handleCopyPix(currentUser.pixKey || '')}
            className={`cursor-pointer w-full sm:w-auto px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm ${
              copiedKey 
                ? 'bg-emerald-600 text-white shadow-emerald-100' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            <Clipboard className="w-3.5 h-3.5" />
            {copiedKey ? 'Chave Copiada!' : 'Copiar Chave'}
          </button>
        </div>
      </div>

    </div>
  );
}
