import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';

const arManaus: Localized<CaseStudy> = {
  pt: {
    title: 'Ar Manaus',
    eyebrow: 'Projeto pessoal · Dados abertos',
    description: 'Painel para entender o ar de Manaus: focos de calor por satélite, sensores de qualidade do ar na cidade e previsão por modelo, cada um com sua origem e seus limites.',
    facts: [
      { label: 'Tipo', value: 'Projeto pessoal' },
      { label: 'Papel', value: 'Concepção e desenvolvimento' },
      { label: 'Tema', value: 'Dados abertos · Meio ambiente' },
      { label: 'Site', value: 'ar.issoeseu.com', href: 'https://ar.issoeseu.com/' },
    ],
    highlightsLead: 'O mapa é um print; os cartões são o HTML e o CSS reais do painel, copiados em 27/10/2026 e sem dados ao vivo.',
    highlights: [
      {
        wide: true,
        mock: { source: 'image', src: '/images/projects/ar-manaus/mapa.webp', alt: 'Mapa do Ar Manaus com as zonas de Manaus coloridas pela qualidade do ar e os sensores de PM2.5', background: '#0f1311', position: 'center' },
        eyebrow: 'Mapa da cidade',
        title: 'Qualidade do ar por zona e por município',
        text: 'Mapa com as zonas de Manaus coloridas pela mediana de PM2.5 dos sensores de solo, focos de calor por satélite e áreas de fogo ativas.',
        points: ['Zonas e municípios coloridos pela mediana dos sensores', 'Focos de calor NASA FIRMS das últimas 24 horas', 'Áreas de fogo por município com prioridade (Painel do Fogo/CENSIPAM)'],
      },
      {
        wide: true,
        mock: { source: 'embed', src: '/embeds/ar-manaus/hoje.html', title: 'Cartão “Qualidade do ar em Manaus hoje” do Ar Manaus (cópia estática)', background: '#0f0e0d' },
        eyebrow: 'Sensores de solo',
        title: 'O que se respira no bairro',
        text: 'Estações de baixo custo com PM2.5 por ponto, idade da leitura e correção oficial aplicada antes de exibir o valor.',
        points: ['Correção EPA CF=1 (Barkjohn et al., 2022) com a umidade do sensor', 'Faixas do CONAMA e alternância entre µg/m³ e AQI', 'Leituras implausíveis marcadas como suspeitas, não escondidas'],
      },
      {
        wide: true,
        mock: { source: 'embed', src: '/embeds/ar-manaus/previsao.html', title: 'Cartões de previsão do Ar Manaus (cópia estática)', background: '#0f0e0d' },
        eyebrow: 'Previsão',
        title: '“O ar vai piorar?”',
        text: 'Curva de previsão a partir do modelo CAMS Global, apresentada separada das medições de solo e com a origem de cada dado explícita.',
        points: ['Previsão de 48 horas pelo modelo CAMS via Open-Meteo', 'Vento animado no mapa', 'Modelo e sensores separados, sem misturar estimativa com medição'],
      },
      {
        wide: true,
        mock: { source: 'phones', screens: [{ src: '/embeds/ar-manaus/hoje.html', title: 'Qualidade do ar hoje no celular' }, { src: '/embeds/ar-manaus/previsao.html', title: 'Previsão no celular' }], background: '#1a1916' },
        eyebrow: 'No celular',
        title: 'Pensado para consultar na rua',
        text: 'No celular, os cartões se reorganizam em uma coluna. Role dentro dos aparelhos para ver as versões mobile.',
        points: ['Interface responsiva', 'Localização aproximada só com permissão', 'Tela cheia nativa e atualização automática a cada 10 minutos'],
      },
    ],
    foundation: {
      title: 'Transparência sobre os dados',
      lead: 'Cada número mostra de onde vem, quando foi medido e quais são os limites da fonte. O painel não é um serviço oficial de alerta.',
      items: [
        { title: 'Origem explícita', text: 'Satélite, sensor de solo e modelo regional aparecem como fontes diferentes.' },
        { title: 'Idade da leitura', text: 'Horário de aquisição exibido no fuso de Manaus; fontes indisponíveis são sinalizadas.' },
        { title: 'Privacidade', text: 'Localização aproximada só com permissão e contador de presença sem dados pessoais.' },
        { title: 'Qualidade', text: 'Testes automatizados em Python e JavaScript e deploy contínuo por GitHub Actions.' },
      ],
    },
    stack: [
      { group: 'Web', items: ['JavaScript', 'Leaflet', 'HTML e CSS responsivos'] },
      { group: 'Backend', items: ['Python', 'Cache em memória', 'Testes automatizados'] },
      { group: 'Dados', items: ['NASA FIRMS', 'CENSIPAM', 'PurpleAir', 'CAMS / Open-Meteo'] },
      { group: 'Entrega', items: ['GitHub Actions', 'VPS', 'SEO e llms.txt'] },
    ],
    cta: { text: 'Veja o painel em', label: 'ar.issoeseu.com', href: 'https://ar.issoeseu.com/' },
  },
  en: {
    title: 'Ar Manaus',
    eyebrow: 'Personal project · Open data',
    description: 'Dashboard to understand the air in Manaus: satellite fire hotspots, air quality sensors across the city and model-based forecasts, each with its source and its limits.',
    facts: [
      { label: 'Type', value: 'Personal project' },
      { label: 'Role', value: 'Concept and development' },
      { label: 'Topic', value: 'Open data · Environment' },
      { label: 'Website', value: 'ar.issoeseu.com', href: 'https://ar.issoeseu.com/' },
    ],
    highlightsLead: 'The map is a screenshot; the cards are the dashboard\'s real HTML and CSS, copied on Oct 27, 2026, with no live data.',
    highlights: [
      {
        wide: true,
        mock: { source: 'image', src: '/images/projects/ar-manaus/mapa.webp', alt: 'Ar Manaus map with the city\'s zones colored by air quality and the PM2.5 sensors', background: '#0f1311', position: 'center' },
        eyebrow: 'City map',
        title: 'Air quality by zone and municipality',
        text: 'Map with the zones of Manaus colored by the median PM2.5 of ground sensors, satellite fire hotspots and active fire areas.',
        points: ['Zones and municipalities colored by the sensor median', 'NASA FIRMS fire hotspots from the last 24 hours', 'Fire areas per municipality with priority (Painel do Fogo/CENSIPAM)'],
      },
      {
        wide: true,
        mock: { source: 'embed', src: '/embeds/ar-manaus/en/hoje.html', title: 'Ar Manaus “Air quality in Manaus today” card (static copy)', background: '#0f0e0d' },
        eyebrow: 'Ground sensors',
        title: 'What the neighborhood is breathing',
        text: 'Low-cost stations with PM2.5 per location, reading age and an official correction applied before showing the value.',
        points: ['EPA CF=1 correction (Barkjohn et al., 2022) using the sensor\'s humidity', 'CONAMA bands and a toggle between µg/m³ and AQI', 'Implausible readings flagged as suspicious, not hidden'],
      },
      {
        wide: true,
        mock: { source: 'embed', src: '/embeds/ar-manaus/en/previsao.html', title: 'Ar Manaus forecast cards (static copy)', background: '#0f0e0d' },
        eyebrow: 'Forecast',
        title: '“Will the air get worse?”',
        text: 'Forecast curve from the CAMS Global model, shown separately from ground measurements and with the source of each data point made explicit.',
        points: ['48-hour forecast from the CAMS model via Open-Meteo', 'Animated wind on the map', 'Model and sensors kept apart, never mixing estimates with measurements'],
      },
      {
        wide: true,
        mock: { source: 'phones', screens: [{ src: '/embeds/ar-manaus/en/hoje.html', title: 'Air quality today on mobile' }, { src: '/embeds/ar-manaus/en/previsao.html', title: 'Forecast on mobile' }], background: '#1a1916' },
        eyebrow: 'On mobile',
        title: 'Built to check on the go',
        text: 'On mobile, the cards rearrange into a single column. Scroll inside the devices to see the mobile versions.',
        points: ['Responsive interface', 'Approximate location only with permission', 'Native fullscreen and automatic refresh every 10 minutes'],
      },
    ],
    foundation: {
      title: 'Transparency about the data',
      lead: 'Every number shows where it comes from, when it was measured and what the source\'s limits are. The dashboard is not an official alert service.',
      items: [
        { title: 'Explicit source', text: 'Satellite, ground sensors and the regional model appear as separate sources.' },
        { title: 'Reading age', text: 'Acquisition time shown in the Manaus time zone; unavailable sources are flagged.' },
        { title: 'Privacy', text: 'Approximate location only with permission and a presence counter with no personal data.' },
        { title: 'Quality', text: 'Automated tests in Python and JavaScript and continuous deployment with GitHub Actions.' },
      ],
    },
    stack: [
      { group: 'Web', items: ['JavaScript', 'Leaflet', 'Responsive HTML and CSS'] },
      { group: 'Backend', items: ['Python', 'In-memory cache', 'Automated tests'] },
      { group: 'Data', items: ['NASA FIRMS', 'CENSIPAM', 'PurpleAir', 'CAMS / Open-Meteo'] },
      { group: 'Delivery', items: ['GitHub Actions', 'VPS', 'SEO and llms.txt'] },
    ],
    cta: { text: 'See the dashboard at', label: 'ar.issoeseu.com', href: 'https://ar.issoeseu.com/' },
  },
};

export default arManaus;
