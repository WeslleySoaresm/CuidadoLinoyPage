import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const siteUrl = 'https://ocuidadoemcasa.com';

const pageMetadata: Record<string, { title: string; description: string; noindex?: boolean }> = {
  '/': {
    title: 'Apoio Domiciliário em Cascais e Lisboa | Cuidado em Casa',
    description:
      'Apoio domiciliário em Cascais e Lisboa, com acompanhamento personalizado, apoio a idosos e cuidados no conforto de casa. Peça informações à Cuidado em Casa.',
  },
  '/metodologia': {
    title: 'Metodologia de Cuidados Domiciliários | Cuidado em Casa',
    description:
      'Conheça a metodologia de acompanhamento domiciliário da Cuidado em Casa: avaliação das necessidades, plano personalizado e acompanhamento da família.',
  },
  '/planos': {
    title: 'Planos e Preços de Apoio Domiciliário | Cuidado em Casa',
    description:
      'Compare opções de apoio domiciliário e cuidados em casa. Solicite um orçamento personalizado para as necessidades da sua família.',
  },
  '/seja-cuidadora': {
    title: 'Trabalhe Conosco | Candidatura a Cuidadora em Portugal',
    description:
      'Conheça oportunidades para profissionais de cuidados domiciliários e envie uma pré-candidatura à equipa Cuidado em Casa.',
  },
  '/privacidade': {
    title: 'Política de Privacidade | Cuidado em Casa',
    description: 'Saiba como a Cuidado em Casa trata os dados enviados através do site.',
    noindex: true,
  },
  '/cookies': {
    title: 'Política de Cookies | Cuidado em Casa',
    description: 'Consulte informações sobre cookies e armazenamento local utilizados neste site.',
    noindex: true,
  },
  '/termos': {
    title: 'Termos de Utilização | Cuidado em Casa',
    description: 'Consulte os termos de utilização do site Cuidado em Casa.',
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
      title: 'Página não encontrada | Cuidado em Casa',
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
    setMeta('property', 'og:site_name', 'Cuidado em Casa');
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
      name: 'Cuidado em Casa',
      url: siteUrl,
      telephone: '+351 966 280 773',
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Cascais' },
        { '@type': 'AdministrativeArea', name: 'Lisboa' },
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
