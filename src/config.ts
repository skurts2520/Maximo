// Dados da empresa — usados no sistema, SEO, Open Graph e Schema.org (JSON-LD).
// No site aparece só a cidade (Itajaí/SC) — sem telefone e sem e-mail da empresa.
export const EMPRESA = {
  nome: 'Maximos Impressoras',
  nomeCompleto: 'Maximos Impressoras',
  slogan: 'Assistência técnica e manutenção de impressoras',
  descricao:
    'Maximos Impressoras: assistência técnica especializada em manutenção de impressoras, outsourcing de impressão e monitoramento de equipamentos.',
  telefone: '+55-00-0000-0000', // formato internacional (links e Schema)
  telefoneExibicao: '(00) 0000-0000',
  whatsapp: '+5500000000000',
  email: 'contato@maximosimpressoras.com.br',
  endereco: {
    rua: '',
    bairro: '',
    cidade: 'Itajaí',
    estado: 'SC',
    cep: '', // preencha o CEP
    pais: 'BR',
  },
  geo: { latitude: -26.9078, longitude: -48.6619 }, // aproximado (Itajaí)
  horario: [
    { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '08:00', fecha: '18:00' },
    { dias: ['Saturday'], abre: '08:00', fecha: '12:00' },
  ],
  areaAtendida: ['Itajaí'],
  servicos: [
    'Manutenção de impressoras',
    'Outsourcing de impressão',
    'Monitoramento de impressoras com PrintWayy',
    'Suporte técnico',
  ],
  redes: [
    // 'https://www.instagram.com/maximosimpressoras',
  ],
  logo: '/logo.svg',
  ogImage: '/og-image.png',
  idioma: 'pt-BR',
  locale: 'pt_BR',
  twitter: '',
  // Sistema interno com login: false = não aparece no Google (recomendado)
  indexar: false,
};
