import React, { useState } from 'react';
import { ShieldCheck, Star, ThumbsUp, Sparkles, MessageSquare, AlertTriangle, CheckCircle } from 'lucide-react';
import { Review, Student } from '../types';

interface ReviewSystemProps {
  currentUser: Student;
  reviews: Review[];
  students: Student[];
  onAddReview: (review: Review) => void;
}

export default function ReviewSystem({
  currentUser,
  reviews,
  students,
  onAddReview
}: ReviewSystemProps) {
  const [ratedUserId, setRatedUserId] = useState(students[0]?.id || 'mariana_santos');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Direção Segura']);
  const [showSuccess, setShowSuccess] = useState(false);

  // Safety complaint form state
  const [showDenunciationModal, setShowDenunciationModal] = useState(false);
  const [denunciationType, setDenunciationType] = useState('reckless_driving');
  const [denunciationText, setDenunciationText] = useState('');
  const [denunciationSuccess, setDenunciationSuccess] = useState(false);

  const safetyTags = [
    'Super Pontual', 'Direção Segura', 'Carro Limpo', 'Conversa Agradável', 
    'Boa Música', 'Comunicativo', 'Sempre Avisa', 'Gentil'
  ];

  const handleToggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleRatingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const targetStudent = students.find(s => s.id === ratedUserId) || currentUser;

    const newReview: Review = {
      id: `rev_${Date.now()}`,
      rideId: `ride_manual_${Date.now()}`,
      reviewerId: currentUser.id,
      reviewerName: currentUser.name,
      reviewerAvatar: currentUser.avatar,
      ratedUserId: targetStudent.id,
      rating,
      comment,
      tags: selectedTags,
      date: 'Hoje'
    };

    onAddReview(newReview);
    setShowSuccess(true);
    setComment('');
    setSelectedTags(['Direção Segura']);

    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  const handleDenunciationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!denunciationText.trim()) return;

    // Simulate sending safety report to Reitoria administration
    setDenunciationSuccess(true);
    setDenunciationText('');

    setTimeout(() => {
      setDenunciationSuccess(false);
      setShowDenunciationModal(false);
    }, 4000);
  };

  // Filter out current user from students to evaluate
  const otherStudents = students.filter(s => s.id !== currentUser.id);

  return (
    <div className="space-y-6 font-sans">
      
      {/* Selo de Segurança Banner */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50/40 border border-emerald-100 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm animate-fadeIn">
        <div className="space-y-1.5 max-w-xl text-left">
          <span className="flex items-center gap-1.5 text-xs text-emerald-700 font-bold uppercase tracking-wider font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Selo de Verificação Estudantil Ativo
          </span>
          <h3 className="text-slate-900 font-bold text-sm tracking-tight">Vigilância Comunitária e Verificação de Matrícula</h3>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Todos os integrantes do UniCaronas passam por autenticação de e-mail institucional (ufrj.br, uff.br, etc.) e verificação facial da carteira de estudante digital (DCE). O rateio de caronas não possui fins lucrativos.
          </p>
        </div>
        <button
          onClick={() => setShowDenunciationModal(true)}
          className="bg-rose-50 border border-rose-100 text-rose-700 hover:bg-rose-100 py-2 px-3.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 self-end sm:self-auto transition-all cursor-pointer shadow-sm"
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          Denunciar Conduta
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Submit Review Form */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col justify-between shadow-sm animate-fadeIn">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-indigo-600" />
              <h3 className="text-slate-805 text-xs font-semibold uppercase tracking-wider font-mono">Avaliar Colega de Carona</h3>
            </div>

            {showSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3 text-emerald-800 text-xs font-medium animate-fadeIn">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Muito obrigado! Sua avaliação ajuda a manter o ambiente universitário seguro.</span>
              </div>
            ) : (
              <form onSubmit={handleRatingSubmit} className="space-y-3 font-medium">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Quem você deseja avaliar?</label>
                  <select
                    value={ratedUserId}
                    onChange={(e) => setRatedUserId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all cursor-pointer"
                  >
                    {otherStudents.map(student => (
                      <option key={student.id} value={student.id}>{student.name} ({student.course})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Nota de Desempenho (1-5)</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        type="button"
                        key={num}
                        onClick={() => setRating(num)}
                        className="p-1 transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Star className={`w-6 h-6 ${num <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold">Selecione Destaques Positivos</label>
                  <div className="flex flex-wrap gap-1.5">
                    {safetyTags.map(tag => {
                      const active = selectedTags.includes(tag);
                      return (
                        <button
                          type="button"
                          key={tag}
                          onClick={() => handleToggleTag(tag)}
                          className={`py-1 px-2.5 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                            active 
                              ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm' 
                              : 'bg-slate-50 text-slate-505 border border-slate-200 hover:bg-slate-100/50'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold text-slate-450">Comentários (Experiência geral)</label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Descreva detalhes como pontualidade, simpatia, cuidados na estrada..."
                    rows={3}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow transition-all active:scale-[0.98] cursor-pointer"
                >
                  Enviar Avaliação de Confiança
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Existing Reviews List */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4 shadow-sm animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-105 pb-3">
            <h3 className="text-slate-805 font-bold text-sm tracking-tight flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-600" />
              Mural de Feedback da Comunidade
            </h3>
            <span className="text-[10px] font-mono text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-200/50 shadow-inner font-medium">
              {reviews.length} Depoimentos
            </span>
          </div>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-3.5 bg-slate-50/75 border border-slate-100 rounded-xl space-y-2.5 shadow-sm text-left animate-fadeIn">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2.5">
                    <img 
                      src={rev.reviewerAvatar} 
                      alt={rev.reviewerName} 
                      className="w-7 h-7 rounded-full object-cover border border-slate-200 bg-white"
                    />
                    <div>
                      <p className="text-slate-800 text-xs font-bold leading-none">{rev.reviewerName}</p>
                      <p className="text-[9px] text-slate-400 mt-1 font-medium">{rev.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 bg-amber-50 border border-amber-100 text-amber-700 py-0.5 px-1.5 rounded text-[10px] font-semibold shadow-sm">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                    {rev.rating}
                  </div>
                </div>

                <p className="text-slate-600 text-xs italic font-semibold leading-relaxed">
                  "{rev.comment}"
                </p>

                {/* Tags associated */}
                <div className="flex flex-wrap gap-1">
                  {rev.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="bg-white text-slate-500 text-[9px] font-medium py-0.5 px-2 rounded border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Safety Denunciation Modal Popup */}
      {showDenunciationModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 w-full max-w-md space-y-4 shadow-xl animate-scaleIn">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-rose-600 font-bold text-sm flex items-center gap-1.5 font-sans">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                Fazer Denúncia de Conduta
              </h3>
              <button 
                onClick={() => setShowDenunciationModal(false)}
                className="text-slate-400 hover:text-slate-605 transition-colors cursor-pointer text-sm leading-none"
              >
                ✕
              </button>
            </div>

            {denunciationSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3 text-emerald-800 text-xs font-semibold">
                <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-600" />
                <span>Denúncia protocolada com sucesso. O setor administrativo DCE revisará em até 24 horas.</span>
              </div>
            ) : (
              <form onSubmit={handleDenunciationSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold text-left">Tipo de Incidente</label>
                  <select
                    value={denunciationType}
                    onChange={(e) => setDenunciationType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all cursor-pointer font-sans"
                  >
                    <option value="reckless_driving">Direção Perigosa/Imprudente</option>
                    <option value="unnotified_absense">Falta Sem Aviso Recorrente</option>
                    <option value="improper_charge">Cobrança Lucrativa Excessiva</option>
                    <option value="offensive_chat">Mensagens Ofensivas no Chat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5 font-semibold text-left">Descrição do Fato</label>
                  <textarea
                    value={denunciationText}
                    onChange={(e) => setDenunciationText(e.target.value)}
                    placeholder="Favor detalhar data, horário e detalhes objetivos do incidente. Prints de chat de aula podem ser pedidos mais tarde."
                    rows={4}
                    className="w-full bg-rose-50/30 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowDenunciationModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-500 bg-transparent border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors shadow-sm cursor-pointer"
                  >
                    Protocolar Denúncia
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
