export function StructuredData() {
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://jservicejesolo.com/#organization', // Sostituisci con il tuo dominio
    name: 'JService S.R.L.',
    legalName: 'JService S.R.L.',
    image: 'https://jservicejesolo.com/logo.png',
    url: 'https://jservicejesolo.com', // Sostituisci con il tuo dominio
    telephone: '+39393668673',
    email: 'jservicesrljesolo@gmail.com',
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Via Levantina, 57',
      addressLocality: 'Jesolo',
      postalCode: '30016',
      addressRegion: 'VE',
      addressCountry: 'IT',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '45.5333', // Coordinate approssimative di Jesolo
      longitude: '12.6333',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    areaServed: [
      {
        '@type': 'City',
        name: 'Jesolo',
      },
      {
        '@type': 'City',
        name: 'Cavallino-Treporti',
      },
      {
        '@type': 'City',
        name: 'Eraclea',
      },
      {
        '@type': 'City',
        name: 'San Donà di Piave',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servizi di Pulizia',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pulizia di Cambio',
            description: 'Servizio di pulizia per cambio ospite/inquilino',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pulizia di Fondo',
            description: 'Intervento straordinario e approfondito di pulizia',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Ripasso e Controllo',
            description: 'Intervento leggero di verifica generale',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pulizie Straordinarie',
            description: 'Servizi personalizzati per esigenze specifiche',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Kit Biancheria',
            description: 'Fornitura kit lenzuola e asciugamani per appartamenti',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Lavaggi Esterni con Idropulitrice',
            description: 'Lavaggio di tende, pavimenti e piscine',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pulizia con Monospazzola',
            description: 'Pulizia di pavimenti, moquette e tappeti',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sanificazioni',
            description: 'Sanificazione manuale e con ozono/perossido',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Piccole Manutenzioni',
            description: 'Riparazioni di persiane, piccoli interventi idraulici ed elettrici',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Portierato Diurno',
            description: 'Portierato per residence e condomini',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Tinteggiatura e Cartongesso',
            description: 'Lavori di tinteggiatura interna e cartongesso',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Lavaggio Pannelli Fotovoltaici',
            description: 'Lavaggio con acqua deionizzata',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Lavaggi Esterni con Piattaforma Aerea',
            description: 'Lavaggi esterni in quota',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Giardinaggio',
            description: 'Realizzazione giardini, manutenzione del verde, sfalcio e potature',
          },
        },
      ],
    },
    sameAs: [
      // Aggiungi i link ai social media quando disponibili
      // 'https://www.facebook.com/jservice',
      // 'https://www.instagram.com/jservice',
    ],
  };

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'JService S.R.L.',
    legalName: 'JService S.R.L.',
    url: 'https://jservicejesolo.com', // Sostituisci con il tuo dominio
    logo: 'https://jservicejesolo.com/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+39393668673',
      contactType: 'customer service',
      areaServed: 'IT',
      availableLanguage: ['Italian'],
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Via Levantina, 57',
      addressLocality: 'Jesolo',
      postalCode: '30016',
      addressRegion: 'VE',
      addressCountry: 'IT',
    },
    taxID: 'IT04914180270',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
    </>
  );
}
