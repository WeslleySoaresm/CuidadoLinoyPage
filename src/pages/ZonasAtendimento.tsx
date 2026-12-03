import { ArrowRight, MapPin } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

const areas = [
  {
    name: 'Lisboa',
    places: [
      'Santa Maria Maior', 'Misericórdia', 'Santo António', 'São Vicente', 'Arroios',
      'Avenidas Novas', 'Areeiro', 'Alvalade', 'Campo de Ourique', 'Estrela', 'Alcântara',
      'Ajuda', 'Belém', 'Benfica', 'São Domingos de Benfica', 'Carnide', 'Lumiar', 'Olivais',
      'Marvila', 'Beato', 'Parque das Nações',
    ],
  },
  {
    name: 'Cascais e Carcavelos',
    places: [
      'Cascais', 'Carcavelos', 'Parede', 'Estoril', 'São João do Estoril',
      'São Pedro do Estoril', 'Monte Estoril', 'São Domingos de Rana', 'Alcabideche',
    ],
  },
  {
    name: 'Oeiras',
    places: [
      'Oeiras', 'São Julião da Barra', 'Paço de Arcos', 'Caxias', 'Algés',
      'Linda-a-Velha', 'Cruz Quebrada', 'Dafundo', 'Carnaxide', 'Queijas',
      'Porto Salvo', 'Barcarena',
    ],
  },
];

export function ZonasAtendimento() {
  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <section className="bg-[#050A18] px-5 pb-24 pt-32 text-center text-white sm:pb-32 sm:pt-40">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blue-300">Onde estamos</p>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">Zonas de atendimento ao domicílio</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            Prestamos cuidados ao domicílio em Lisboa, Cascais, Carcavelos e Oeiras.
            Consulte as localidades e fale connosco para confirmar a disponibilidade na sua zona.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {areas.map((area) => (
            <article key={area.name} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="flex items-center gap-3 text-2xl font-black text-slate-900">
                <MapPin aria-hidden="true" className="text-blue-700" size={23} />
                {area.name}
              </h2>
              <ul className="mt-6 grid grid-cols-1 gap-y-2 text-sm leading-relaxed text-slate-600 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {area.places.map((place) => <li key={place}>{place}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-blue-50 p-7 text-center sm:p-10">
          <h2 className="text-2xl font-bold text-slate-900">Não encontrou a sua localidade?</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-600">
            A cobertura pode variar conforme o tipo e o horário do acompanhamento. Contacte-nos
            para confirmar a disponibilidade e pedir uma avaliação.
          </p>
          <a
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
            href={getWhatsAppUrl('Olá! Gostaria de confirmar a disponibilidade de cuidados na minha zona.')}
            rel="noopener noreferrer"
            target="_blank"
          >
            Confirmar disponibilidade <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
