import React from 'react';
import { CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';

interface ComparisonTableProps {
  vehicleType?: 'carro' | 'moto';
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ vehicleType = 'carro' }) => {
  const isMoto = vehicleType === 'moto';
  const rows = [
    {
      feature: 'Chave Original com Garantia',
      rm: 'Sim, padrão original com teste na hora',
      concessionaria: 'Sim, porém sob encomenda'
    },
    {
      feature: 'Precisa chamar guincho?',
      rm: 'Não — unidade móvel vai até você',
      concessionaria: `Sim — precisa guinchar ${isMoto ? 'a moto' : 'o carro'} até lá`
    },
    {
      feature: 'Custo-benefício',
      rm: 'Muito mais econômico e transparente',
      concessionaria: 'Valores elevados + taxas extras'
    },
    {
      feature: 'Plantão 24h (Noites e Feriados)',
      rm: 'Atendimento 24h todos os dias',
      concessionaria: 'Apenas horário comercial'
    },
    {
      feature: 'Orçamento',
      rm: 'Direto pelo WhatsApp sem burocracia',
      concessionaria: 'Exige agendamento e análise presencial'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-transparent relative" aria-labelledby="comparison-heading">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest mb-4">
            <ShieldCheck className="w-4 h-4" /> Comparativo Direto
          </span>
          <h2 id="comparison-heading" className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-white tracking-tight">
            Por que escolher a <span className="text-brand-orange">Chaveiro Galvão</span> em vez da Concessionária?
          </h2>
          <p className="text-gray-300 text-base md:text-lg mt-3 max-w-2xl mx-auto">
            Mesma qualidade de chave original com garantia, sem gastar com guincho e sem ficar dias sem {isMoto ? 'sua moto' : 'seu veículo'}.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/60 backdrop-blur-sm shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-4 md:p-5 text-xs md:text-sm font-black uppercase tracking-wider text-gray-300">
                  Critério
                </th>
                <th className="p-4 md:p-5 text-xs md:text-sm font-black uppercase tracking-wider text-brand-orange bg-brand-orange/10 border-x border-brand-orange/20">
                  Chaveiro Galvão 24h
                </th>
                <th className="p-4 md:p-5 text-xs md:text-sm font-black uppercase tracking-wider text-gray-400">
                  Concessionária
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm md:text-base">
              {rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4 md:p-5 font-bold text-white">
                    {row.feature}
                  </td>
                  <td className="p-4 md:p-5 font-semibold text-emerald-300 bg-brand-orange/[0.04] border-x border-brand-orange/15">
                    <span className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{row.rm}</span>
                    </span>
                  </td>
                  <td className="p-4 md:p-5 text-gray-400">
                    <span className="flex items-start gap-2">
                      <XCircle className="w-5 h-5 text-red-400/70 flex-shrink-0 mt-0.5" />
                      <span>{row.concessionaria}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
