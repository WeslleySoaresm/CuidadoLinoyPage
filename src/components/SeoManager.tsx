import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const siteUrl = 'https://ocuidadoemcasa.com';

const pageMetadata: Record<string, { title: string; description: string; noindex?: boolean }> = {
  '/': {
    title: 'Cuidados ao Domicílio em Lisboa, Cascais e Oeiras | Bons Cuidados',
    description:
      'Cuidados ao domicílio para idosos em Lisboa, Cascais, Carcavelos e Oeiras. Acompanhamento próximo, respeito pelas rotinas e apoio à família.',
  },
  '/quem-somos': {
    title: 'Quem Somos | Cuidados ao Domicílio com Proximidade',
    description:
      'Conheça a empresa Bons Cuidados: acompanhamento de idosos ao domicílio com atenção individualizada, segurança e comunicação próxima com a família.',
  },
  '/servicos': {
    title: 'Serviços de Apoio Domiciliário a Idosos | Bons Cuidados',
    description:
      'Cuidados ao domicílio, acompanhamento de idosos, apoio noturno, vigilância e assistência noturna, cuidados pós-operatórios e higiene em Lisboa, Cascais e Oeiras.',
  },
  '/zonas-de-atendimento': {
    title: 'Zonas de Atendimento em Lisboa, Cascais e Oeiras',
    description:
      'Consulte as zonas de cuidados ao domicílio em Lisboa, Cascais, Carcavelos e Oeiras e confirme a disponibilidade na sua localidade.',
  },
  '/metodologia': {
    title: 'Metodologia de Cuidados Domiciliários | Bons Cuidados',
    description:
      'Conheça a metodologia de acompanhamento domiciliário da empresa Bons Cuidados: avaliação das necessidades, plano personalizado e acompanhamento da família.',
  },
  '/planos': {
    title: 'Planos e Preços de Apoio Domiciliário | Bons Cuidados',
    description:
      'Conheça as opções de apoio domiciliário e cuidados em casa. Peça um orçamento adaptado às necessidades da sua família.',
  },
  '/seja-cuidadora': {
    title: 'Trabalhe Connosco | Candidatura a Cuidadora em Portugal',
    description:
      'Conheça oportunidades para profissionais de cuidados domiciliários e envie a sua pré-candidatura à equipa Bons Cuidados.',
  },
  '/privacidade': {
    title: 'Política de Privacidade | Bons Cuidados',
    description: 'Saiba como a empresa Bons Cuidados trata os dados enviados através do site.',
    noindex: true,
  },
  '/cookies': {
    title: 'Política de Cookies | Bons Cuidados',
    description: 'Consulte informações sobre cookies e armazenamento local utilizados neste site.',
    noindex: true,
  },
  '/termos': {
    title: 'Termos de Utilização | Bons Cuidados',
    description: 'Consulte os termos de utilização do site da empresa Bons Cuidados.',
    noindex: true,
  },
};

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] ?? {
      title: 'Página não encontrada | Bons Cuidados',
      description: 'A página solicitada não foi encontrada.',
    };
    const isKnownPage = Object.hasOwn(pageMetadata, pathname);
    const canonicalUrl = new URL(pathname, siteUrl).href;
    const imageUrl = new URL('/img/cuidadoshome.jpg', siteUrl).href;

    document.documentElement.lang = 'pt-PT';
    document.title = metadata.title;
    setMeta('name', 'description', metadata.description);
    setMeta(
      'name',
      'robots',
      isKnownPage && !('noindex' in metadata) ? 'index, follow, max-image-preview:large' : 'noindex, follow'
    );
    setMeta('property', 'og:locale', 'pt_PT');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', 'Bons Cuidados');
    setMeta('property', 'og:title', metadata.title);
    setMeta('property', 'og:description', metadata.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', imageUrl);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', metadata.title);
    setMeta('name', 'twitter:description', metadata.description);
    setMeta('name', 'twitter:image', imageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Bons Cuidados',
      url: siteUrl,
      telephone: '+351 966 280 773',
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Cascais' },
        { '@type': 'AdministrativeArea', name: 'Lisboa' },
        { '@type': 'AdministrativeArea', name: 'Oeiras' },
      ],
    };
    let structuredDataScript = document.getElementById('organization-structured-data');
    if (!structuredDataScript) {
      structuredDataScript = document.createElement('script');
      structuredDataScript.id = 'organization-structured-data';
      structuredDataScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(structuredDataScript);
    }
    structuredDataScript.textContent = JSON.stringify(structuredData);
  }, [pathname]);

  return null;
}
