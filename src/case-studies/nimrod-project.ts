import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';

const nimrod: Localized<CaseStudy> = {
  pt: {
    title: 'Sensoriamento IoT',
    eyebrow: 'Grupo ICTS · Indústria',
    description: 'Aplicativo para configurar placas IoT de linhas de produção pelo celular e coletar dados dos sensores em tempo real, com um painel web para monitorar toda a operação.',
    facts: [
      { label: 'Empresa', value: 'Grupo ICTS' },
      { label: 'Papel', value: 'Desenvolvedor Web/Mobile' },
      { label: 'Período', value: '2021 — 2023' },
    ],
    highlightsLead: 'Prévias ilustrativas, sem leituras reais, do fluxo do dispositivo ao painel.',
    highlights: [
      {
        mock: { source: 'case', kind: 'bluetooth' },
        eyebrow: 'Configuração pelo celular',
        title: 'Placas STM32 configuradas via Bluetooth',
        text: 'O aplicativo se conecta às placas de uma linha de produção por Bluetooth e as configura para enviar dados ao broker MQTT.',
        points: ['Pareamento Bluetooth com as placas', 'Configuração de rede Wi-Fi', 'Conexão da placa ao protocolo MQTT'],
      },
      {
        mock: { source: 'case', kind: 'sensors' },
        eyebrow: 'Leituras em tempo real',
        title: 'Sensores na palma da mão',
        text: 'Os dados de luminosidade, temperatura, ruído e umidade são coletados e exibidos em tempo real no app.',
        points: ['Leitura contínua dos sensores', 'Estado reativo com MobX e Provider', 'Comunicação em tempo real via MQTT e WebSocket'],
      },
      {
        mock: { source: 'case', kind: 'monitor' },
        eyebrow: 'Painel web',
        title: 'Monitoramento das linhas de produção',
        text: 'Interface web em Angular para acompanhar todas as linhas de produção com suas placas instaladas e configuradas.',
        points: ['Visão geral das linhas e placas', 'Acompanhamento em tempo real', 'Relatórios e operação dos dispositivos'],
      },
    ],
    stack: [
      { group: 'Mobile', items: ['Flutter', 'MobX', 'Provider', 'flutter_blue', 'wifi_iot'] },
      { group: 'Comunicação', items: ['Bluetooth', 'MQTT', 'WebSocket', 'HTTP'] },
      { group: 'Web', items: ['Angular'] },
      { group: 'Hardware', items: ['STM32', 'Sensores ambientais'] },
    ],
  },
  en: {
    title: 'IoT Sensing',
    eyebrow: 'Grupo ICTS · Industry',
    description: 'App to configure IoT boards on production lines from a phone and collect sensor data in real time, with a web dashboard to monitor the whole operation.',
    facts: [
      { label: 'Company', value: 'Grupo ICTS' },
      { label: 'Role', value: 'Web/Mobile Developer' },
      { label: 'Period', value: '2021 — 2023' },
    ],
    highlightsLead: 'Illustrative previews, with no real readings, of the flow from device to dashboard.',
    highlights: [
      {
        mock: { source: 'case', kind: 'bluetooth' },
        eyebrow: 'Setup from the phone',
        title: 'STM32 boards configured via Bluetooth',
        text: 'The app connects to the boards on a production line via Bluetooth and configures them to send data to the MQTT broker.',
        points: ['Bluetooth pairing with the boards', 'Wi-Fi network setup', 'Connecting the board to MQTT'],
      },
      {
        mock: { source: 'case', kind: 'sensors' },
        eyebrow: 'Real-time readings',
        title: 'Sensors in the palm of your hand',
        text: 'Light, temperature, noise and humidity data are collected and shown in real time in the app.',
        points: ['Continuous sensor readings', 'Reactive state with MobX and Provider', 'Real-time communication via MQTT and WebSocket'],
      },
      {
        mock: { source: 'case', kind: 'monitor' },
        eyebrow: 'Web dashboard',
        title: 'Production line monitoring',
        text: 'Angular web interface to track every production line along with its installed and configured boards.',
        points: ['Overview of lines and boards', 'Real-time tracking', 'Reports and device operation'],
      },
    ],
    stack: [
      { group: 'Mobile', items: ['Flutter', 'MobX', 'Provider', 'flutter_blue', 'wifi_iot'] },
      { group: 'Communication', items: ['Bluetooth', 'MQTT', 'WebSocket', 'HTTP'] },
      { group: 'Web', items: ['Angular'] },
      { group: 'Hardware', items: ['STM32', 'Environmental sensors'] },
    ],
  },
};

export default nimrod;
