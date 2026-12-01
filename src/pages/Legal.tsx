import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

const pendingNotice = (
  <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
    <strong>Documento preliminar:</strong> há informações assinaladas para confirmação. Valide o
    conteúdo com a pessoa responsável pela proteção de dados ou assessoria jurídica antes de o
    considerar uma versão final.
  </div>
);

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
      <nav aria-label="Documentos legais" className="mb-8 flex flex-wrap gap-4 text-sm">
        <Link className="text-blue-700 underline" to="/privacidade">Privacidade</Link>
        <Link className="text-blue-700 underline" to="/cookies">Cookies</Link>
        <Link className="text-blue-700 underline" to="/termos">Termos</Link>
      </nav>
      <h1 className="mb-8 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
      {pendingNotice}
      <div className="space-y-8 text-base leading-7 text-slate-700">{children}</div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout title="Política de Privacidade">
      <p>Última atualização: 1 de dezembro de 2026.</p>
      <Section title="Responsável pelo tratamento">
        <p>
          O responsável é <strong>Cuidado em casa </strong>, com sede em <strong>Cascais - Portugal</strong>.
          Contacto para questões de privacidade: <strong>cuidadoralinjoy@gmail.com</strong>.
          Os contactos publicados atualmente no site não são consistentes e precisam de validação.
        </p>
      </Section>
      <Section title="Dados tratados e finalidades">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Nos pedidos de orçamento: nome, telefone, cidade, necessidade de cuidados selecionada
            e urgência indicada, para responder ao pedido e preparar o contacto comercial.
          </li>
          <li>
            Na pré-candidatura: a página apresenta campos para nome, contacto, experiência e
            especialização, mas o código atual não transmite esses valores ao formulário externo.
            A ligação abre o destino configurado em <code>VITE_FORMS_LINK</code>; confirme o
            fornecedor e configure o envio antes de recolher candidaturas.
          </li>
          <li>
            Preferência do aviso de cookies: uma indicação simples, guardada no armazenamento local
            do navegador para não voltar a mostrar o aviso.
          </li>
        </ul>
        <p>
          Evite enviar diagnósticos ou outros detalhes clínicos pelo formulário de orçamento. A
          opção de necessidade é indicativa e não substitui uma avaliação de saúde.
        </p>
      </Section>
      <Section title="Destinatários e transferências">
        <p>
          Os pedidos de orçamento são enviados através do EmailJS, configurado no projeto. É
          necessário confirmar a conta destinatária, os subcontratantes, as condições de
          tratamento e se ocorre transferência de dados para fora do Espaço Económico Europeu.
          A pré-candidatura poderá envolver o fornecedor do link externo, ainda por confirmar.
        </p>
      </Section>
      <Section title="Conservação e fundamento">
        <p>
          <strong>[PREENCHER: prazos de conservação por tipo de pedido e critérios de eliminação.]</strong>
          O fundamento jurídico aplicável também deve ser confirmado para cada finalidade, por
          exemplo, diligências pré-contratuais solicitadas pela pessoa ou outra base legal adequada.
        </p>
      </Section>
      <Section title="Direitos">
        <p>
          Nos termos da legislação de proteção de dados aplicável, pode solicitar acesso,
          retificação, apagamento, limitação ou oposição ao tratamento e, quando aplicável,
          portabilidade, através do contacto de privacidade indicado acima. Pode ainda apresentar
          reclamação à Comissão Nacional de Proteção de Dados (CNPD). Confirme o procedimento e os
          limites aplicáveis com assessoria jurídica.
        </p>
      </Section>
      <Section title="Segurança e alterações">
        <p>
          São necessárias medidas técnicas e organizativas adequadas para proteger os dados. Esta
          página deve ser atualizada quando mudarem os formulários, fornecedores, finalidades ou
          prazos de conservação.
        </p>
      </Section>
    </LegalLayout>
  );
}

export function CookiesPage() {
  return (
    <LegalLayout title="Política de Cookies">
      <p>Última atualização: 1 de dezembro de 2026.</p>
      <Section title="O que o site utiliza atualmente">
        <p>
          Na análise do código da aplicação não foram encontrados scripts de analytics, publicidade
          ou pixels de rastreamento. O aviso deste site guarda a opção “Entendi” no armazenamento
          local do navegador (<code>localStorage</code>), para memorizar que o aviso foi visto.
          Este armazenamento não é um cookie.
        </p>
        <p>
          A verificação foi feita no código disponível e não substitui uma inspeção do site
          publicado, dos cabeçalhos do alojamento ou dos serviços externos. EmailJS e os destinos
          externos de WhatsApp ou candidatura devem ser verificados separadamente.
        </p>
      </Section>
      <Section title="Como gerir">
        <p>
          Pode limpar os dados do site nas definições do navegador. Use “Preferências de cookies”
          no rodapé para voltar a abrir este aviso. Se forem adicionados cookies não essenciais no
          futuro, a aplicação deverá pedir consentimento antes de os ativar e permitir a recusa
          com a mesma facilidade.
        </p>
      </Section>
      <Section title="Serviços de terceiros">
        <p>
          Ao seguir uma ligação para EmailJS, WhatsApp ou para o formulário externo de candidatura,
          passa a utilizar um serviço de terceiros sujeito às próprias políticas e tecnologias.
          Confirme os fornecedores e as respetivas ligações antes da publicação desta política.
        </p>
      </Section>
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout title="Termos de Utilização">
      <p>Última atualização: 1 de dezembro de 2026.</p>
      <Section title="Identificação">
        <p>
          O site é operado por <strong>Cuidado em casa, 308513819, Cascais - Portugal</strong>. A identificação empresarial apresentada no rodapé deve ser
          confirmada antes da publicação.
        </p>
      </Section>
      <Section title="Utilização do site">
        <p>
          As informações são disponibilizadas para apresentar os serviços e permitir pedidos de
          contacto ou candidatura. O envio de um formulário não constitui, por si só, a celebração
          de um contrato nem garante disponibilidade, preço ou aceitação de candidatura. Qualquer
          serviço será sujeito a confirmação e às condições contratuais aplicáveis.
        </p>
      </Section>
      <Section title="Informação de saúde e urgências">
        <p>
          O conteúdo do site é informativo e não substitui aconselhamento, diagnóstico ou
          tratamento por profissionais de saúde. Em situação de emergência, contacte os serviços
          de emergência locais; não utilize os formulários do site para pedir assistência urgente.
        </p>
      </Section>
      <Section title="Ligações externas e propriedade intelectual">
        <p>
          O site pode encaminhar para serviços de terceiros, cujos conteúdos, disponibilidade e
          políticas são da responsabilidade dos respetivos operadores. Os direitos sobre os
          conteúdos do site pertencem aos respetivos titulares e a sua utilização depende de
          autorização quando exigida.
        </p>
      </Section>
      <Section title="Lei aplicável">
        <p>
          <strong>Estes termos devem ser revistos para refletir a entidade jurídica e os serviços efetivamente prestados pela Cuidado em Casa.</strong>
           A presente utilização do website rege-se pela lei aplicável em Portugal, sendo competente, para a resolução de quaisquer litígios emergentes, o foro da comarca da sede da entidade, sem prejuízo das regras legais imperativas de defesa do consumidor.
        </p>
      </Section>
    </LegalLayout>
  );
}
