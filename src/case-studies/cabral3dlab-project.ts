import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';

const cabral3dlab: Localized<CaseStudy> = {
  pt: {
    title: 'Cabral 3D Lab',
    eyebrow: 'Projeto pessoal · Impressão 3D',
    description: 'Loja de criações em impressão 3D com catálogo interativo e orçamento pelo WhatsApp, de brinquedos sensoriais a peças decorativas.',
    facts: [
      { label: 'Tipo', value: 'Projeto pessoal' },
      { label: 'Papel', value: 'Produto, desenvolvimento e operação' },
      { label: 'Tema', value: 'Impressão 3D' },
      { label: 'Loja', value: 'shop.cabral3dlab.com', href: 'https://shop.cabral3dlab.com/' },
    ],
    highlightsLead: 'Telas reais da loja em funcionamento.',
    highlights: [
      {
        mock: { source: 'image', src: '/images/projects/cabral3dlab/inicio.webp', alt: 'Página inicial da Cabral 3D Lab com a coleção de brinquedos sensoriais e produtos em destaque', position: 'top left' },
        eyebrow: 'Vitrine',
        title: 'Catálogo de criações em 3D',
        text: 'Loja com coleções, categorias e produtos em destaque, de brinquedos sensoriais a peças decorativas.',
        points: ['Coleções e campanhas na página inicial', 'Busca com debounce, categorias e ordenação de catálogos', 'Imagens otimizadas e entregues via R2'],
      },
      {
        mock: { source: 'image', src: '/images/projects/cabral3dlab/produto.webp', alt: 'Página de produto da Cabral 3D Lab com galeria de imagens, preço e botões de compra', fit: 'contain', background: '#f3f6fa' },
        eyebrow: 'Produto',
        title: 'Galeria e detalhes do produto',
        text: 'Cada produto tem galeria de imagens, selo de disponibilidade, especificações e variações de cor e tamanho quando existem.',
        points: ['Galeria com miniaturas', 'Selos como “sob encomenda” e “em estoque”', 'Personalização de cores, tamanhos e imagens'],
      },
      {
        mock: { source: 'image', src: '/images/projects/cabral3dlab/orcamento.webp', alt: 'Página de orçamento da Cabral 3D Lab com dois itens e o total estimado', fit: 'contain', background: '#f3f6fa' },
        eyebrow: 'Orçamento',
        title: 'Do carrinho ao WhatsApp',
        text: 'O cliente monta um carrinho de orçamento e envia o pedido direto para o WhatsApp da loja, sem login nem pagamento online.',
        points: ['Carrinho de orçamento sem cadastro', 'Mensagem pronta para o WhatsApp', 'Páginas de informação para o cliente'],
      },
      {
        mock: { source: 'image', src: '/images/projects/cabral3dlab/celular.webp', alt: 'Vitrine e página de produto da Cabral 3D Lab no celular', fit: 'contain', background: '#e9eef6' },
        eyebrow: 'No celular',
        title: 'Loja responsiva',
        text: 'Vitrine, produto e orçamento adaptados para quem chega pelo celular, do Instagram ou do WhatsApp.',
        points: ['Layout responsivo da vitrine ao orçamento', 'Rodapé e navegação adaptados', 'Consentimento de cookies antes de medir'],
      },
    ],
    foundation: {
      title: 'Da ideia ao objeto',
      lead: 'A loja nasceu como um MVP para vender criações em impressão 3D e evolui junto com a operação.',
      items: [
        { title: 'Admin e campanhas', text: 'Admin em subdomínio próprio para produtos, galerias e descontos, com links UTM por canal.' },
        { title: 'Testes', text: 'RSpec, RuboCop e Brakeman no CI.' },
        { title: 'Deploy', text: 'Docker e Kamal, com health checks em produção.' },
        { title: 'Analytics e LGPD', text: 'Consentimento antes de medir e compras enviadas ao GA4 pelo servidor.' },
      ],
    },
    stack: [
      { group: 'Backend', items: ['Ruby on Rails 8', 'PostgreSQL', 'Solid Queue', 'Active Storage'] },
      { group: 'Frontend', items: ['Hotwire', 'Turbo', 'Stimulus', 'Tailwind CSS'] },
      { group: 'Infra', items: ['Docker', 'Kamal', 'Cloudflare R2', 'GitHub Actions'] },
      { group: 'Marketing', items: ['GA4', 'Measurement Protocol', 'UTMs', 'LGPD'] },
    ],
    cta: { text: 'Conheça a loja em', label: 'shop.cabral3dlab.com', href: 'https://shop.cabral3dlab.com/' },
  },
  en: {
    title: 'Cabral 3D Lab',
    eyebrow: 'Personal project · 3D printing',
    description: '3D-printed goods store with an interactive catalog and quotes via WhatsApp, from sensory toys to decorative pieces.',
    facts: [
      { label: 'Type', value: 'Personal project' },
      { label: 'Role', value: 'Product, development and operations' },
      { label: 'Topic', value: '3D printing' },
      { label: 'Store', value: 'shop.cabral3dlab.com', href: 'https://shop.cabral3dlab.com/' },
    ],
    highlightsLead: 'Real screens from the live store.',
    highlights: [
      {
        mock: { source: 'image', src: '/images/projects/cabral3dlab/inicio.webp', alt: 'Cabral 3D Lab home page with the sensory toys collection and featured products', position: 'top left' },
        eyebrow: 'Storefront',
        title: 'Catalog of 3D creations',
        text: 'Store with collections, categories and featured products, from sensory toys to decorative pieces.',
        points: ['Collections and campaigns on the home page', 'Debounced search, categories and catalog sorting', 'Optimized images served via R2'],
      },
      {
        mock: { source: 'image', src: '/images/projects/cabral3dlab/produto.webp', alt: 'Cabral 3D Lab product page with image gallery, price and purchase buttons', fit: 'contain', background: '#f3f6fa' },
        eyebrow: 'Product',
        title: 'Product gallery and details',
        text: 'Each product has an image gallery, availability badge, specifications and color and size variants when available.',
        points: ['Gallery with thumbnails', 'Badges such as “made to order” and “in stock”', 'Customizable colors, sizes and images'],
      },
      {
        mock: { source: 'image', src: '/images/projects/cabral3dlab/orcamento.webp', alt: 'Cabral 3D Lab quote page with two items and the estimated total', fit: 'contain', background: '#f3f6fa' },
        eyebrow: 'Quote',
        title: 'From cart to WhatsApp',
        text: 'Customers build a quote cart and send the request straight to the store\'s WhatsApp, with no login or online payment.',
        points: ['Quote cart without sign-up', 'Ready-made WhatsApp message', 'Information pages for customers'],
      },
      {
        mock: { source: 'image', src: '/images/projects/cabral3dlab/celular.webp', alt: 'Cabral 3D Lab storefront and product page on mobile', fit: 'contain', background: '#e9eef6' },
        eyebrow: 'On mobile',
        title: 'Responsive store',
        text: 'Storefront, product and quote pages adapted for visitors arriving on mobile from Instagram or WhatsApp.',
        points: ['Responsive layout from storefront to quote', 'Adapted footer and navigation', 'Cookie consent before tracking'],
      },
    ],
    foundation: {
      title: 'From idea to object',
      lead: 'The store started as an MVP to sell 3D-printed creations and evolves alongside the operation.',
      items: [
        { title: 'Admin and campaigns', text: 'Admin on its own subdomain for products, galleries and discounts, with UTM links per channel.' },
        { title: 'Tests', text: 'RSpec, RuboCop and Brakeman in CI.' },
        { title: 'Deploy', text: 'Docker and Kamal, with health checks in production.' },
        { title: 'Analytics and LGPD', text: 'Consent before tracking and purchases sent to GA4 server-side.' },
      ],
    },
    stack: [
      { group: 'Backend', items: ['Ruby on Rails 8', 'PostgreSQL', 'Solid Queue', 'Active Storage'] },
      { group: 'Frontend', items: ['Hotwire', 'Turbo', 'Stimulus', 'Tailwind CSS'] },
      { group: 'Infra', items: ['Docker', 'Kamal', 'Cloudflare R2', 'GitHub Actions'] },
      { group: 'Marketing', items: ['GA4', 'Measurement Protocol', 'UTMs', 'LGPD'] },
    ],
    cta: { text: 'Visit the store at', label: 'shop.cabral3dlab.com', href: 'https://shop.cabral3dlab.com/' },
  },
};

export default cabral3dlab;
