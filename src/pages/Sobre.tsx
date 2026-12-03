import { Heart, House, MessageCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

const pillars = [
  {
    icon: Heart,
    title: 'Atenção humana e individualizada',
    description:
      'Cada acompanhamento respeita o ritmo, a história e as necessidades da pessoa, considerando também as rotinas e expectativas da família.',
  },
  {
    icon: House,
    title: 'Segurança e bem-estar em casa',
    description:
      'Apoiamos a mobilidade, a prevenção de quedas e o conforto no ambiente familiar, com atenção ao espaço e aos hábitos de cada lar.',
  },
  {
    icon: MessageCircle,
    title: 'Comunicação clara com a família',
    description:
      'Mantemos proximidade e comunicação regular sobre o acompanhamento, para que a família se sinta informada e mais tranquila.',
  },
];

export function Sobre() {
  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <section className="bg-[#050A18] px-5 pb-24 pt-32 text-center text-white sm:pb-32 sm:pt-40">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blue-300">Quem somos</p>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">Cuidado próximo, no conforto de casa</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Há 5 anos no mercado português, a Bons Cuidados presta cuidados ao domicílio a pessoas
            idosas, com respeito, segurança e atenção às rotinas reais de cada lar. Acreditamos que
            cuidar também é escutar, criar confiança e preservar a dignidade e a autonomia de cada pessoa.
          </p>
          <a
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
            href={getWhatsAppUrl('Olá! Gostaria de pedir uma avaliação de cuidados ao domicílio.')}
            rel="noopener noreferrer"
            target="_blank"
          >
            Falar connosco <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">O que orienta o nosso cuidado</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            O acompanhamento é pensado em conjunto com a pessoa e a família, com atenção ao que
            faz sentido na vida quotidiana de cada casa.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <Icon aria-hidden="true" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
