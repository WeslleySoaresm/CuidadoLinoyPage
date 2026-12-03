import { ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

const services = [
  {
    name: 'Cuidados ao Domicílio',
    description:
      'Atendimento personalizado em casa, adaptado às necessidades de cada pessoa ou família. Combinamos horários flexíveis, acompanhamento próximo e apoio no dia a dia, com atenção ao bem-estar e comunicação regular com os familiares.',
  },
  {
    name: 'Acompanhamento de Idosos',
    description:
      'Apoio diário ou pontual em casa, centrado na segurança, companhia, prevenção de quedas e manutenção das rotinas quotidianas. O agendamento é ajustado à disponibilidade e às necessidades de cada família.',
  },
  {
    name: 'Apoio Domiciliário',
    description:
      'Apoio prático e contínuo no domicílio para facilitar as tarefas do dia a dia e promover a autonomia e o conforto em casa. O acompanhamento é organizado previamente; contacte-nos para pedir um orçamento.',
  },
  {
    name: 'Cuidados Pós-Operatórios',
    description:
      'Acompanhamento em casa após uma alta hospitalar ou cirurgia, com foco no conforto, repouso, mobilidade ligeira e cumprimento das orientações indicadas pelos profissionais de saúde. Serviço sujeito a avaliação prévia.',
  },
  {
    name: 'Higiene e Conforto ao Domicílio',
    description:
      'Apoio na higiene pessoal, ao vestir, no conforto na cama e na organização do espaço imediato, sempre com respeito pela privacidade e dignidade e ao ritmo de cada pessoa.',
  },
];

export function Servicos() {
  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <section className="bg-[#050A18] px-5 pb-24 pt-32 text-center text-white sm:pb-32 sm:pt-40">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blue-300">Os nossos serviços</p>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">Cuidados ao domicílio para cada rotina</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Conheça as principais formas de acompanhamento disponíveis. A proposta e os horários
            são definidos consigo, tendo em conta as necessidades da pessoa e da família.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-5 px-5 py-16 sm:px-8 sm:py-24">
        {services.map((service, index) => (
          <article key={service.name} className="flex gap-5 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <span aria-hidden="true" className="pt-1 text-sm font-bold text-blue-700">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{service.name}</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{service.description}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-blue-700">Apoio durante a noite</p>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Vigilância e Assistência Noturna
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              O nosso serviço noturno ao domicílio assegura acompanhamento, supervisão e tranquilidade
              durante a noite a pessoas idosas e às suas famílias, através de planos adaptados aos
              padrões de sono e às necessidades de cada pessoa.
            </p>
          </div>

          <p className="mx-auto mb-8 max-w-4xl text-center leading-relaxed text-slate-600">
            A empresa Bons Cuidados distingue a vigilância noturna da assistência noturna, para que
            cada família possa escolher o apoio adequado — quer a pessoa durma de forma mais seguida,
            quer acorde várias vezes, esteja agitada durante a noite ou permaneça acordada por períodos prolongados.
          </p>

          <h3 className="mb-5 text-center text-xl font-bold text-slate-900 sm:text-2xl">
            Como funciona o acompanhamento noturno
          </h3>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
              <h4 className="text-lg font-bold text-slate-900">Assistência noturna</h4>
              <p className="mt-3 leading-relaxed text-slate-600">
                Presença ativa durante toda a noite, sem períodos de sono do cuidador, para pessoas
                que dormem mal, acordam repetidamente, permanecem acordadas ou precisam de apoio
                frequente. Pode incluir idas à casa de banho, ajuda a levantar-se, mudanças de posição
                na cama e companhia.
              </p>
            </article>
            <article className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
              <h4 className="text-lg font-bold text-slate-900">Vigilância noturna</h4>
              <p className="mt-3 leading-relaxed text-slate-600">
                Supervisão atenta durante a noite para pessoas que tendem a dormir de forma mais
                estável. O cuidador dispõe de um espaço para descansar e responde quando é chamado
                ou quando a pessoa precisa de apoio.
              </p>
            </article>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            <li className="rounded-2xl bg-white p-5 leading-relaxed text-slate-600">
              <strong className="text-slate-900">Segurança e prevenção de quedas:</strong>{' '}
              atenção ao ambiente noturno para reduzir riscos de quedas, desorientação e outros incidentes.
            </li>
            <li className="rounded-2xl bg-white p-5 leading-relaxed text-slate-600">
              <strong className="text-slate-900">Resposta a imprevistos:</strong>{' '}
              atuação organizada perante situações inesperadas, incluindo o contacto com a família
              ou com os serviços adequados, quando necessário.
            </li>
            <li className="rounded-2xl bg-white p-5 leading-relaxed text-slate-600 sm:col-span-2">
              <strong className="text-slate-900">Conforto e serenidade:</strong>{' '}
              acompanhamento respeitoso para promover um ambiente calmo e seguro durante a noite.
            </li>
          </ul>

          <p className="mx-auto mt-8 max-w-4xl text-center leading-relaxed text-slate-600">
            Prestamos apoio noturno ao domicílio em <strong>Lisboa</strong>, <strong>Cascais</strong>
            {' '}(incluindo Carcavelos, Parede, Estoril e São Domingos de Rana) e <strong>Oeiras</strong>
            {' '}(incluindo Algés, Linda-a-Velha, Paço de Arcos, Caxias, Carnaxide, Queijas e Porto Salvo).
            É feita uma avaliação prévia para definir o formato mais adequado.
          </p>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="pt-5 text-center">
          <p className="mx-auto mb-5 max-w-2xl leading-relaxed text-slate-600">
            Fale connosco para avaliarmos as necessidades noturnas do seu familiar e pedir uma proposta.
          </p>
          <a
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
            href={getWhatsAppUrl('Olá! Gostaria de avaliar as necessidades de acompanhamento noturno de um familiar e pedir uma proposta.')}
            rel="noopener noreferrer"
            target="_blank"
          >
            Pedir uma avaliação noturna <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
