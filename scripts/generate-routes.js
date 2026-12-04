import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[generate-routes] dist/index.html not found! Skipping route generation.');
  process.exit(0);
}

const SITE_URL = 'https://chaveirogalvao.vercel.app';
const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

const ROUTE_META = {
  'automotivo': {
    title: 'Chaveiro Automotivo 24 Horas em São Paulo Capital | Chaveiro Galvão',
    description: 'Chaveiro automotivo 24h em São Paulo Capital. Chaves originais com garantia, abertura de veículos sem danos, chaves codificadas, canivete, presencial e reparo de ignição.',
    serviceName: 'Chaveiro Automotivo 24 Horas',
    breadcrumbName: 'Chaveiro Automotivo',
    faqs: [
      {
        q: 'Perdi todas as chaves do carro, preciso chamar guincho?',
        a: 'Não precisa de guincho. Nossa unidade móvel vai até o local onde o veículo está estacionado em São Paulo Capital para confeccionar uma nova chave original com garantia.'
      },
      {
        q: 'As chaves automotivas feitas são originais e têm garantia?',
        a: 'Sim. Trabalhamos com chaves originais com garantia e realizamos o teste completo de partida, travas e alarme na sua frente antes de finalizar o serviço.'
      },
      {
        q: 'Vocês atendem carros nacionais e importados?',
        a: 'Sim, atendemos todas as principais marcas nacionais e importadas, incluindo Volkswagen, Chevrolet, Fiat, Ford, Hyundai, Honda, Toyota, Jeep, Renault, Nissan, BMW, Mercedes e Audi.'
      },
      {
        q: 'O atendimento automotivo funciona 24 horas?',
        a: 'Sim, atendemos em regime de plantão 24 horas por dia, 7 dias por semana, incluindo madrugadas, sábados, domingos e feriados.'
      }
    ]
  },
  'abertura-de-veiculos': {
    title: 'Abertura de Veículos sem Danos 24 Horas em São Paulo | Chaveiro Galvão',
    description: 'Trancou a chave dentro do carro? Abertura técnica de veículos 24h em São Paulo Capital sem riscos na pintura, sem forçar portas e sem danos às borrachas.',
    serviceName: 'Abertura Técnica de Veículos sem Danos',
    breadcrumbName: 'Abertura de Veículos',
    faqs: [
      {
        q: 'A abertura do carro risca a pintura ou estraga a borracha da porta?',
        a: 'Não. Utilizamos ferramentas técnicas de precisão desenvolvidas para abrir o veículo sem forçar a coluna da porta, preservando 100% a pintura, os vidros e a vedação.'
      },
      {
        q: 'Vocês abrem porta-malas trancado com a chave dentro?',
        a: 'Sim. Realizamos a abertura técnica tanto da cabine quanto do porta-malas para carros nacionais, SUVs, picapes e importados.'
      },
      {
        q: 'Atendem carros importados com trava dupla de segurança?',
        a: 'Sim. Contamos com ferramental especializado para sistemas de trava dupla presentes em marcas como BMW, Mercedes-Benz, Audi, Volvo, Jeep e Land Rover.'
      },
      {
        q: 'Quais formas de pagamento são aceitas na abertura de emergência?',
        a: 'Aceitamos Pix, cartão de crédito, cartão de débito e dinheiro diretamente com o técnico no local.'
      }
    ]
  },
  'chaves-codificadas': {
    title: 'Chave Codificada Automotiva Original em São Paulo Capital | Chaveiro Galvão',
    description: 'Cópia e confecção de chave codificada original com garantia em São Paulo Capital. Atendimento móvel 24h para perda total ou chave reserva de todas as marcas.',
    serviceName: 'Cópia e Confecção de Chaves Codificadas',
    breadcrumbName: 'Chaves Codificadas',
    faqs: [
      {
        q: 'Qual a diferença entre fazer a chave codificada na concessionária e com o Chaveiro Galvão?',
        a: 'Com o Chaveiro Galvão você recebe chave original com garantia e teste na hora, sem precisar pagar guincho para levar o carro até a concessionária e com custo-benefício muito melhor.'
      },
      {
        q: 'É possível fazer chave codificada se eu perdi a única chave do carro?',
        a: 'Sim. Mesmo em casos de perda total sem chave reserva, confeccionamos a nova chave codificada e descadastramos a chave perdida por segurança.'
      },
      {
        q: 'A chave codificada funciona no alarme e nas travas elétricas?',
        a: 'Sim. Configuramos o transponder de partida e o telecomando das travas e alarme, testando todas as funções junto com você.'
      },
      {
        q: 'Vocês atendem quais marcas de chaves codificadas?',
        a: 'Atendemos Volkswagen, Chevrolet, Fiat, Ford, Hyundai, Honda, Toyota, Jeep, Nissan, Renault, Peugeot, Citroën, Kia, Mitsubishi e linha premium importada.'
      }
    ]
  },
  'chave-canivete': {
    title: 'Chave Canivete Original com Telecomando em São Paulo | Chaveiro Galvão',
    description: 'Cópia, confecção e conversão para chave canivete original com garantia em São Paulo Capital. Teste na hora de partida, travas e alarme para todas as marcas.',
    serviceName: 'Confecção e Cópia de Chave Canivete',
    breadcrumbName: 'Chave Canivete',
    faqs: [
      {
        q: 'Posso transformar minha chave comum em chave canivete?',
        a: 'Sim. Na maioria dos modelos é possível converter a chave simples ou com controle separado em uma chave canivete integrada, mantendo toda a segurança original.'
      },
      {
        q: 'A chave canivete tem garantia e é testada na hora?',
        a: 'Sim. Trabalhamos com peças de padrão original com garantia e testamos o corte da lâmina, a partida e o alcance dos botões na sua frente.'
      },
      {
        q: 'Vocês trocam apenas a carcaça quebrada da chave canivete?',
        a: 'Sim. Se a placa eletrônica e o chip ainda funcionam, podemos substituir apenas a carcaça danificada e os botões desgastados.'
      },
      {
        q: 'Preciso levar o carro até uma loja?',
        a: 'Não é obrigatório. Nossa unidade móvel atende no seu endereço em São Paulo Capital, seja em casa, no trabalho ou em estacionamento.'
      }
    ]
  },
  'chave-presencial': {
    title: 'Chave Presencial (Smart Key) Original em São Paulo Capital | Chaveiro Galvão',
    description: 'Cópia e confecção de chave presencial (Start/Stop / Keyless) original com garantia em São Paulo Capital. Atendimento móvel 24h sem precisar de guincho.',
    serviceName: 'Chave Presencial / Smart Key',
    breadcrumbName: 'Chave Presencial',
    faqs: [
      {
        q: 'A chave presencial (Smart Key) feita por vocês é original?',
        a: 'Sim. Trabalhamos com chaves presenciais originais com garantia, mantendo todas as funções de aproximação, botão Start/Stop, travamento e lâmina de emergência.'
      },
      {
        q: 'Perdi a chave de presença do meu carro, consigo resolver sem guincho?',
        a: 'Sim. Vamos até o local onde o carro está parado em São Paulo Capital para confeccionar a nova chave presencial e invalidar a chave perdida.'
      },
      {
        q: 'Vocês também cortam a lâmina de emergência que vai dentro da chave presencial?',
        a: 'Sim. A lâmina mecânica interna é cortada com precisão para que você consiga abrir a porta manualmente caso a bateria do carro ou da chave acabe.'
      },
      {
        q: 'Atendem SUVs e carros com botão Start/Stop de quais marcas?',
        a: 'Atendemos Jeep, Honda, Toyota, Hyundai, Nissan, Volkswagen, Chevrolet, Fiat, Ford, BMW, Mercedes, Audi, Volvo, BYD, Chery e diversas outras marcas.'
      }
    ]
  },
  'motos': {
    title: 'Chaveiro para Motos 24 Horas em São Paulo Capital | Chaveiro Galvão',
    description: 'Chaveiro especializado em motos em São Paulo Capital. Chaves codificadas HISS, Smart Key (presença), cópias originais com garantia e abertura de baús para Honda, Yamaha, BMW e mais.',
    serviceName: 'Chaveiro Especializado em Motos',
    breadcrumbName: 'Chaveiro para Motos',
    faqs: [
      {
        q: 'Vocês fazem chave de presença (Smart Key) para motos Honda, Yamaha e BMW?',
        a: 'Sim. Fazemos cópia e confecção de chaves presenciais (Smart Key) originais com garantia para scooters e motos de alta cilindrada como PCX, NMAX, ADV, BMW GS e outras.'
      },
      {
        q: 'Perdi a chave da minha moto com sistema codificado (HISS), preciso trocar o módulo?',
        a: 'Não precisa trocar o módulo nem o miolo. Confeccionamos a nova chave codificada para sua moto sem a necessidade de substituir o conjunto de ignição.'
      },
      {
        q: 'Vocês abrem baú de moto e trava de guidão?',
        a: 'Sim. Realizamos abertura técnica de baús (Givi, originais de fábrica e bauletos) e destravamento de ignição ou tampa de tanque sem danificar a peça.'
      },
      {
        q: 'O atendimento para motos é móvel em São Paulo Capital?',
        a: 'Sim, atendemos com plantão 24 horas em toda São Paulo Capital, indo até o local onde a moto está parada.'
      }
    ]
  },
  'troca-de-fechaduras': {
    title: 'Troca e Instalação de Fechaduras 24h em São Paulo Capital | Chaveiro Galvão',
    description: 'Troca de fechaduras, cilindros, segredos, fechaduras tetra, multiponto e digitais em São Paulo Capital. Atendimento 24 horas para residências, apartamentos e comércios.',
    serviceName: 'Troca e Instalação de Fechaduras',
    breadcrumbName: 'Troca de Fechaduras',
    faqs: [
      {
        q: 'Acabei de me mudar, preciso trocar a fechadura inteira ou só o segredo?',
        a: 'Na maioria dos casos basta trocar o cilindro (miolo) ou alterar o segredo, mantendo o acabamento original da sua porta com segurança total e ótimo custo-benefício.'
      },
      {
        q: 'Vocês instalam fechaduras digitais e eletrônicas?',
        a: 'Sim. Realizamos instalação técnica de fechaduras digitais de embutir e de sobrepor em portas de madeira, alumínio ou vidro, com acabamento limpo.'
      },
      {
        q: 'Trabalham com fechaduras tetra e multiponto de alta segurança?',
        a: 'Sim. Instalamos, consertamos e trocamos segredos de fechaduras tetra, travas auxiliares e fechaduras multiponto para apartamentos e empresas.'
      },
      {
        q: 'Vocês também fazem abertura de porta residencial trancada?',
        a: 'Sim. Atendemos emergências 24 horas para abertura técnica de portas residenciais e comerciais sem danificar a madeira ou o batente.'
      }
    ]
  },
  'fechaduras': {
    title: 'Troca e Instalação de Fechaduras 24h em São Paulo Capital | Chaveiro Galvão',
    description: 'Troca de fechaduras, cilindros, segredos, fechaduras tetra, multiponto e digitais em São Paulo Capital. Atendimento 24 horas para residências, apartamentos e comércios.',
    canonicalPath: '/troca-de-fechaduras',
    serviceName: 'Troca e Instalação de Fechaduras',
    breadcrumbName: 'Troca de Fechaduras',
    faqs: [
      {
        q: 'Acabei de me mudar, preciso trocar a fechadura inteira ou só o segredo?',
        a: 'Na maioria dos casos basta trocar o cilindro (miolo) ou alterar o segredo, mantendo o acabamento original da sua porta com segurança total.'
      },
      {
        q: 'Vocês instalam fechaduras digitais e eletrônicas?',
        a: 'Sim. Realizamos instalação técnica de fechaduras digitais de embutir e de sobrepor com acabamento limpo.'
      }
    ]
  },
  'chaveiro-tatuape': {
    title: 'Chaveiro Tatuapé 24 Horas | Chaveiro no Tatuapé SP - Chaveiro Galvão',
    description: 'Chaveiro Tatuapé 24 horas em São Paulo SP. Chaveiro automotivo no Tatuapé, abertura de portas e carros sem danos, cópia de chaves e atendimento perto do Shopping Tatuapé.',
    serviceName: 'Chaveiro 24 Horas no Tatuapé - São Paulo SP',
    breadcrumbName: 'Chaveiro Tatuapé',
    faqs: [
      {
        q: 'Vocês têm chaveiro no Tatuapé 24 horas aberto agora?',
        a: 'Sim! O Chaveiro Galvão atende no Tatuapé e em toda São Paulo em regime de plantão 24 horas, inclusive de madrugada, domingos e feriados.'
      },
      {
        q: 'Qual o raio de atendimento no Tatuapé e arredores?',
        a: 'Mantemos equipes móveis próximas à Praça Silvio Romero, Radial Leste, Av. Celso Garcia, Metrô Tatuapé e Metrô Carrão para atender chamados num raio de 400 m a 800 m das principais vias do bairro.'
      },
      {
        q: 'Vocês fazem atendimento de chaveiro no Shopping Tatuapé?',
        a: 'Sim. Atendemos no Shopping Metrô Tatuapé e no Shopping Metrô Boulevard Tatuapé para abertura técnica sem danos e confecção de nova chave no local.'
      },
      {
        q: 'Vocês são chaveiro automotivo no Tatuapé para carros nacionais e importados?',
        a: 'Sim. Fazemos abertura técnica sem danos, chave codificada, chave canivete e chave presencial (Smart Key) para todas as marcas no Tatuapé.'
      }
    ]
  }
};

function buildRouteJsonLd(route, meta) {
  const canonicalUrl = `${SITE_URL}${meta.canonicalPath || '/' + route}`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Locksmith',
        '@id': `${SITE_URL}/#locksmith`,
        name: 'Chaveiro Galvão 24 Horas São Paulo',
        url: SITE_URL,
        telephone: '+55 11 92829-3017',
        image: `${SITE_URL}/logo.png`,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'São Paulo',
          addressRegion: 'SP',
          addressCountry: 'BR'
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59'
        }
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: meta.serviceName,
        description: meta.description,
        url: canonicalUrl,
        provider: { '@id': `${SITE_URL}/#locksmith` },
        areaServed: { '@type': 'City', name: 'São Paulo' }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${SITE_URL}/`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbName,
            item: canonicalUrl
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: meta.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }))
      }
    ]
  }, null, 2);
}

Object.entries(ROUTE_META).forEach(([route, meta]) => {
  const routeDir = path.join(distDir, route);
  if (!fs.existsSync(routeDir)) {
    fs.mkdirSync(routeDir, { recursive: true });
  }

  const canonicalUrl = `${SITE_URL}${meta.canonicalPath || '/' + route}`;
  let pageHtml = baseHtml;

  // Substitui <title>
  pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${meta.title}</title>`);

  // Substitui meta description
  pageHtml = pageHtml.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${meta.description}" />`
  );

  // Substitui canonical
  pageHtml = pageHtml.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // Substitui Open Graph e Twitter title/description
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${meta.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${meta.description}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${meta.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${meta.description}" />`
  );

  // Substitui JSON-LD por um exclusivo da rota (Locksmith + Service + BreadcrumbList + FAQPage)
  const routeJsonLd = buildRouteJsonLd(route, meta);
  pageHtml = pageHtml.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${routeJsonLd}\n    </script>`
  );

  const targetFile = path.join(routeDir, 'index.html');
  fs.writeFileSync(targetFile, pageHtml, 'utf8');
  console.log(`[generate-routes] Generated SEO-ready static route: ${route}/index.html`);
});

// Also ensure vercel.json is inside dist for direct dist deploys
const rootVercel = path.resolve(__dirname, '../vercel.json');
if (fs.existsSync(rootVercel)) {
  fs.copyFileSync(rootVercel, path.join(distDir, 'vercel.json'));
}

console.log('[generate-routes] All static SEO routes successfully generated!');
