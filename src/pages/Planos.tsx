import { useEffect, useRef, useState } from 'react';
import { LeadForm } from '../components/LeadForm';
import { Check, Info, Sparkles, ShieldCheck, Clock, X } from 'lucide-react';

export function Planos() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const quoteDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = quoteDialogRef.current;
    if (!dialog) return;

    if (isQuoteOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isQuoteOpen && dialog.open) {
      dialog.close();
    }
  }, [isQuoteOpen]);

  const plans = [
    {
      name: 'Essencial',
      price: '25',
      unit: '€/hora',
      description: 'Apoio centrado na autonomia e nas tarefas domésticas do dia a dia.',
      features: ['Acompanhamento social', 'Apoio nas refeições', 'Controlo da medicação', 'Mínimo de 4 horas por sessão'],
      highlight: false
    },
    {
      name: 'Executivo',
      price: '30',
      unit: '€/hora',
      description: 'Acompanhamento especializado para pessoas idosas que necessitam de apoio na mobilidade.',
      features: ['Higiene e conforto', 'Apoio na mobilidade', 'Acompanhamento a consultas', 'Registos por turno'],
      highlight: true
    },
    {
      name: 'Acompanhamento 24 horas',
      price: 'Sob',
      unit: 'consulta',
      description: 'Apoio domiciliário permanente, assegurado por uma equipa organizada por turnos.',
      features: ['Acompanhamento permanente', 'Enfermagem quando necessária', 'Apoio em situações urgentes', 'Equipa multidisciplinar'],
      highlight: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      {/* Cabeçalho */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50/40 via-transparent to-transparent -z-10"></div>
        
        <div className="container mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full shadow-sm border border-gray-100 mb-8">
            <Sparkles size={14} className="text-blue-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Cuidar do bem-estar</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-none">
            Opções de <br/> <span className="italic font-serif font-light text-blue-600">acompanhamento.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-light">
            Conheça as opções disponíveis e escolha, com a nossa equipa, o acompanhamento mais adequado às necessidades da sua família.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Opções de acompanhamento */}
        <div className="grid lg:grid-cols-3 gap-10 max-w-7xl mx-auto mb-32">
          {plans.map((plan) => (
            <div 
              key={plan.name} 
              className={`group relative bg-white rounded-[3.5rem] transition-all duration-700 ${
                plan.highlight 
                ? 'shadow-[0_40px_80px_rgba(37,99,235,0.15)] border-2 border-blue-600 scale-105 z-10' 
                : 'shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100 hover:scale-[1.02]'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-8 py-2 rounded-full text-[10px] font-black tracking-[0.2em] flex items-center gap-2 shadow-xl">
                  RECOMENDADO
                </div>
              )}

              <div className="p-12">
                <div className="mb-10">
                  <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">{plan.name}</h3>
                  <p className="text-slate-500 text-sm font-light leading-relaxed h-12">
                    {plan.description}
                  </p>
                </div>
                
                <div className="mb-12 flex items-baseline gap-1">
                  <span className="text-6xl font-black text-slate-900 tracking-tighter">{plan.price}</span>
                  <span className="text-slate-400 font-bold text-xl">{plan.unit}</span>
                </div>

                <div className="space-y-6 mb-12">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">O que está incluído:</p>
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-4">
                      <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <Check className="text-blue-600 w-3 h-3" strokeWidth={4} />
                      </div>
                      <span className="text-slate-600 text-sm font-medium tracking-tight">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => {
                    setSelectedPlan(plan.name);
                    setIsQuoteOpen(true);
                  }}
                  className={`w-full py-6 rounded-[2rem] font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-xl ${
                    plan.highlight 
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200' 
                    : 'bg-slate-950 text-white hover:bg-slate-800'
                  }`}
                >
                  Selecionar o plano {plan.name}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pedido de orçamento */}
        <div 
          id="contato-planos" 
          className="max-w-6xl mx-auto bg-white rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-100 flex flex-col lg:flex-row"
        >
          <div className="bg-[#050A18] p-16 text-white lg:w-2/5 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-10 shadow-lg shadow-blue-500/20">
                <Info className="text-white" />
              </div>
              <h3 className="text-4xl font-black mb-6 leading-tight tracking-tighter">
                {selectedPlan ? `Plano ${selectedPlan} selecionado.` : 'Peça uma proposta adaptada às suas necessidades.'}
              </h3>
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                Cada família tem necessidades próprias. Fale com a nossa equipa para ajustar os detalhes do acompanhamento.
              </p>
            </div>
            
            <div className="mt-16 pt-10 border-t border-white/10 relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <ShieldCheck className="text-blue-500" size={20} />
                <span className="text-xs font-bold tracking-widest uppercase text-slate-300">Privacidade e discrição</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="text-blue-500" size={20} />
                <span className="text-xs font-bold tracking-widest uppercase text-slate-300">Resposta em 15 minutos</span>
              </div>
            </div>
          </div>
          
          <div className="p-6 sm:p-10 lg:w-3/5 lg:p-16 bg-white">
            <div className="mb-10">
                <h4 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Peça um orçamento</h4>
                <p className="text-slate-500 font-light italic">Sem compromisso e com discrição.</p>
            </div>
            <LeadForm />
          </div>
        </div>
      </div>

      <dialog
        ref={quoteDialogRef}
        aria-labelledby="quote-dialog-title"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-slate-950/70 p-0 backdrop:bg-transparent"
        onClose={() => setIsQuoteOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsQuoteOpen(false);
        }}
      >
        <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
          <div className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:rounded-[2rem] sm:p-8">
            <button
              type="button"
              aria-label="Fechar formulário"
              onClick={() => setIsQuoteOpen(false)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
            >
              <X size={20} />
            </button>
            <div className="mb-6 pr-10">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Pedido de orçamento
              </p>
              <h2 id="quote-dialog-title" className="text-2xl font-black tracking-tight text-slate-900">
                {selectedPlan ? `Plano ${selectedPlan}` : 'Fale connosco'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Preencha os seus dados e entraremos em contacto para conversar sobre as necessidades da sua família.
              </p>
            </div>
            <LeadForm selectedPlan={selectedPlan ?? undefined} />
          </div>
        </div>
      </dialog>
    </div>
  );
}