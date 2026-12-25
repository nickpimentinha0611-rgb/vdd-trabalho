(function (global) {
  'use strict';

  var SOCIAL_DOMAINS = [
    'instagram.com', 'instagr.am',
    'facebook.com', 'fb.com', 'fb.me', 'm.facebook.com',
    'tiktok.com',
    'linktr.ee', 'linktree.com', 'beacons.ai', 'bio.link', 'lnk.bio', 'campsite.bio', 'allmylinks.com', 'bit.ly', 'tinyurl.com', 'encurtador.com.br',
    'wa.me', 'api.whatsapp.com', 'whatsapp.com', 'chat.whatsapp.com',
    'youtube.com', 'youtu.be',
    'linkedin.com',
    'x.com', 'twitter.com',
    'pinterest.com', 'kwai.com',
    'maps.app.goo.gl', 'goo.gl', 'g.page', 'business.site', 'google.com/maps',
    'ifood.com.br', 'anota.ai', 'goomer.app', 'cardapioweb.com', 'instadelivery.com.br', 'menudino.com'
  ];

  var IMPROVISED_DOMAINS = [
    'sites.google.com', 'canva.site', 'my.canva.site', 'wixsite.com', 'wordpress.com', 'blogspot.com', 'webnode.page', 'webnode.com.br', 'carrd.co', 'notion.site', 'lojaintegrada.com.br', 'mercadoshops.com.br'
  ];

  var CATEGORY_PROFILES = {
    barbearia: {
      label: 'Barbearia',
      baseSimplicity: 95,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Landing Page + Agendamento via WhatsApp',
      estimatedDays: '1 a 2 dias',
      priceRange: 'R$ 450 – R$ 850',
      stack: ['HTML/CSS Estático', 'Carrd', 'Framer'],
      sections: [
        'Capa com nome, bairro e botão de agendar no WhatsApp',
        'Tabela de serviços e preços (corte, barba, sobrancelha)',
        'Galeria de cortes reais',
        'Horários de atendimento e mapa interativo',
        'Avaliações de clientes'
      ],
      pitchAngle: 'facilitar o agendamento direto pelo WhatsApp e mostrar a tabela de cortes e horários para quem pesquisa no Google'
    },
    salao: {
      label: 'Salão de Beleza & Estética',
      baseSimplicity: 92,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Vitrine de Serviços + Botão de Agendamento',
      estimatedDays: '1 a 3 dias',
      priceRange: 'R$ 500 – R$ 1.100',
      stack: ['HTML/CSS Estático', 'Framer', 'Carrd'],
      sections: [
        'Apresentação visual com chamada para agendamento',
        'Lista de procedimentos e pacotes',
        'Galeria antes/depois ou portfólio',
        'Sobre a equipe / espaço',
        'Endereço, mapa e botão flutuante do WhatsApp'
      ],
      pitchAngle: 'reunir os serviços, fotos de resultados e botão direto de agendamento fora do Instagram, aparecendo melhor no Google'
    },
    padaria: {
      label: 'Padaria & Cafeteria',
      baseSimplicity: 90,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Página Local + Cardápio & Encomendas',
      estimatedDays: '1 a 3 dias',
      priceRange: 'R$ 450 – R$ 950',
      stack: ['HTML/CSS Estático', 'Carrd', 'Framer'],
      sections: [
        'Destaque dos produtos da casa e horário das fornadas',
        'Cardápio resumido / lista de encomendas (bolos, salgados, kits)',
        'Galeria de fotos apetitosas',
        'Botão para encomendas no WhatsApp',
        'Horário de funcionamento e mapa'
      ],
      pitchAngle: 'divulgar horários, fotos dos produtos e facilitar encomendas de bolos e cafés pelo WhatsApp'
    },
    restaurante: {
      label: 'Restaurante & Lanchonete',
      baseSimplicity: 91,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Site de Divulgação + Cardápio Digital',
      estimatedDays: '1 a 3 dias',
      priceRange: 'R$ 500 – R$ 1.100',
      stack: ['HTML/CSS Estático', 'Framer', 'WordPress'],
      sections: [
        'Capa com foto principal do prato e horário aberto',
        'Cardápio digital leve e fácil de ler no celular',
        'Botão de pedido direto no WhatsApp (sem taxa de app)',
        'Fotos do ambiente e pratos mais pedidos',
        'Localização, estacionamento e avaliações'
      ],
      pitchAngle: 'ter um cardápio próprio fácil de abrir no celular e receber pedidos diretos no WhatsApp sem depender só de aplicativos'
    },
    oficina: {
      label: 'Oficina & Serviços Automotivos',
      baseSimplicity: 93,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Landing Page de Orçamento Rápido',
      estimatedDays: '1 a 2 dias',
      priceRange: 'R$ 450 – R$ 950',
      stack: ['HTML/CSS Estático', 'Carrd', 'Framer'],
      sections: [
        'Hero direto com botão "Pedir orçamento no WhatsApp"',
        'Principais serviços (revisão, freios, suspensão, alinhamento)',
        'Diferenciais (garantia, diagnóstico, atendimento rápido)',
        'Fotos da oficina e depoimentos de clientes',
        'Mapa e telefone visíveis no topo'
      ],
      pitchAngle: 'captar motoristas que pesquisam oficina na região e facilitar o pedido de orçamento rápido pelo WhatsApp'
    },
    pet: {
      label: 'Pet Shop & Banho e Tosa',
      baseSimplicity: 90,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Vitrine de Serviços + Agendamento de Banho & Tosa',
      estimatedDays: '2 a 3 dias',
      priceRange: 'R$ 550 – R$ 1.100',
      stack: ['HTML/CSS Estático', 'Framer', 'Carrd'],
      sections: [
        'Banner acolhedor com botão para agendar banho e tosa',
        'Serviços (banho, tosa, vacinação, leva e traz)',
        'Marcas de ração e produtos em destaque (sem checkout complexo)',
        'Fotos dos pets atendidos',
        'Endereço, horários e contato no WhatsApp'
      ],
      pitchAngle: 'facilitar o agendamento de banho e tosa e mostrar os serviços do espaço para tutores do bairro no Google'
    },
    clinica: {
      label: 'Clínica, Dentista & Saúde',
      baseSimplicity: 86,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Site Institucional de Credibilidade + Consulta',
      estimatedDays: '2 a 4 dias',
      priceRange: 'R$ 750 – R$ 1.500',
      stack: ['HTML/CSS Estático', 'Framer', 'WordPress'],
      sections: [
        'Apresentação do consultório e botão "Agendar consulta"',
        'Tratamentos / especialidades explicados de forma simples',
        'Perfil profissional (registro, formação, fotos)',
        'Convênios aceitos e dúvidas frequentes (FAQ)',
        'Mapa, estacionamento e horário de atendimento'
      ],
      pitchAngle: 'passar mais confiança para novos pacientes que pesquisam na região e agilizar o agendamento de consultas'
    },
    academia: {
      label: 'Academia & Estúdio Fitness',
      baseSimplicity: 88,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Landing Page + Aula Experimental',
      estimatedDays: '2 a 3 dias',
      priceRange: 'R$ 600 – R$ 1.200',
      stack: ['HTML/CSS Estático', 'Framer', 'Webflow'],
      sections: [
        'Chamada forte para agendar aula experimental grátis',
        'Modalidades e grade resumida de horários',
        'Planos mensais/trimestrais simples',
        'Tour em fotos do espaço e equipamentos',
        'Localização e botão direto de WhatsApp'
      ],
      pitchAngle: 'converter visitantes do Google em aulas experimentais agendadas direto pelo WhatsApp'
    },
    servicos: {
      label: 'Serviços Locais & Assistência',
      baseSimplicity: 94,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Página de Divulgação + Pedido de Orçamento',
      estimatedDays: '1 a 2 dias',
      priceRange: 'R$ 450 – R$ 900',
      stack: ['HTML/CSS Estático', 'Carrd', 'Framer'],
      sections: [
        'Título claro do serviço + bairro atendido + botão WhatsApp',
        'Lista objetiva dos serviços prestados',
        'Por que escolher (prazo, garantia, atendimento)',
        'Fotos de trabalhos realizados e avaliações',
        'Horário, área atendida e contato'
      ],
      pitchAngle: 'receber mais pedidos de orçamento de quem procura o serviço no Google com uma página rápida e profissional'
    },
    moda: {
      label: 'Moda, Roupas & Acessórios',
      baseSimplicity: 72,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Vitrine Lookbook + Pedido no WhatsApp',
      estimatedDays: '3 a 5 dias',
      priceRange: 'R$ 800 – R$ 1.600',
      stack: ['HTML/CSS Estático', 'Framer', 'WordPress'],
      sections: [
        'Capa de coleção atual com fotos editoriais',
        'Destaques por categoria (sem checkout automático se for simples)',
        'Botão "Consultar tamanho no WhatsApp" em cada peça',
        'Guia de medidas, trocas e informações da loja física',
        'Link do Instagram, endereço e horário'
      ],
      pitchAngle: 'apresentar a coleção em uma vitrine organizada para o Google e finalizar as vendas facilmente pelo WhatsApp'
    },
    floricultura: {
      label: 'Floricultura & Presentes',
      baseSimplicity: 85,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Vitrine de Arranjos + Encomenda Rápida',
      estimatedDays: '2 a 3 dias',
      priceRange: 'R$ 550 – R$ 1.100',
      stack: ['HTML/CSS Estático', 'Framer', 'Carrd'],
      sections: [
        'Banner de ocasiões (aniversário, romântico, agradecimento)',
        'Catálogo visual de buquês e cestas com preço a partir de',
        'Botão "Encomendar no WhatsApp"',
        'Informações de entrega na cidade e prazo',
        'Endereço e horário de atendimento'
      ],
      pitchAngle: 'mostrar os arranjos prontos para quem busca floricultura perto e fechar entregas rápidas pelo WhatsApp'
    },
    moveis: {
      label: 'Móveis, Decoração & Casa',
      baseSimplicity: 70,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Catálogo Institucional + Solicitação de Orçamento',
      estimatedDays: '3 a 5 dias',
      priceRange: 'R$ 850 – R$ 1.700',
      stack: ['Framer', 'WordPress', 'Webflow'],
      sections: [
        'Destaque de ambientes e linhas principais',
        'Galeria por categoria (sala, quarto, escritório, sob medida)',
        'Botão de orçamento / visita ao showroom',
        'Projetos entregues e depoimentos',
        'Mapa do showroom e horários'
      ],
      pitchAngle: 'expor o catálogo e showroom de forma elegante para atrair pedidos de orçamento da região'
    },
    escola: {
      label: 'Escolas, Idiomas & Cursos',
      baseSimplicity: 78,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Site Institucional + Captação de Matrículas',
      estimatedDays: '3 a 5 dias',
      priceRange: 'R$ 800 – R$ 1.600',
      stack: ['Framer', 'WordPress', 'HTML/CSS Estático'],
      sections: [
        'Proposta pedagógica e CTA "Agendar visita / matrícula"',
        'Cursos, faixas etárias e diferenciais',
        'Fotos da estrutura e equipe',
        'Perguntas frequentes (matrícula, horários, material)',
        'Endereço, mapa e WhatsApp'
      ],
      pitchAngle: 'centralizar informações de cursos e facilitar visitas e pedidos de matrícula pelo WhatsApp'
    },
    imobiliaria: {
      label: 'Imobiliária & Corretores',
      baseSimplicity: 62,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Portal Enxuto de Imóveis / Página de Captação',
      estimatedDays: '4 a 7 dias',
      priceRange: 'R$ 1.100 – R$ 2.400',
      stack: ['WordPress', 'Webflow', 'Framer'],
      sections: [
        'Busca simples ou vitrine de imóveis em destaque',
        'Páginas ou cards com fotos, bairro, metragem e valor',
        'Botão direto para falar com corretor no WhatsApp',
        'Formulário "Anuncie seu imóvel"',
        'CRECI, endereço e credibilidade local'
      ],
      pitchAngle: 'destacar imóveis selecionados e captar proprietários e compradores direto pelo Google'
    },
    mercado: {
      label: 'Mercearia & Empório Local',
      baseSimplicity: 68,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Página Local + Ofertas da Semana',
      estimatedDays: '2 a 4 dias',
      priceRange: 'R$ 600 – R$ 1.200',
      stack: ['HTML/CSS Estático', 'Carrd', 'WordPress'],
      sections: [
        'Destaques da semana / encarte digital',
        'Categorias encontradas na loja (hortifruti, frios, empório)',
        'Aviso de delivery no bairro via WhatsApp',
        'Horário de funcionamento e localização',
        'Telefone e formas de pagamento aceitas'
      ],
      pitchAngle: 'divulgar horário, localização e encarte de ofertas da semana para clientes do bairro'
    },
    farmacia: {
      label: 'Farmácia & Drogaria',
      baseSimplicity: 48,
      needsEcommerce: true,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Página de Disk-Entrega ou E-commerce Complexo',
      estimatedDays: '5 a 10 dias',
      priceRange: 'R$ 1.400 – R$ 3.500',
      stack: ['WordPress', 'Shopify / Nuvemshop', 'Sistema próprio'],
      sections: [
        'Versão simples: contato de disk-entrega e horários',
        'Versão completa: catálogo regulado com estoque e busca',
        'Aviso sobre receitas e atendimento farmacêutico',
        'Localização e plantões',
        'Canais rápidos de WhatsApp'
      ],
      pitchAngle: 'facilitar pedidos rápidos por WhatsApp e aparecer para quem busca farmácia aberta na região (avaliar se precisa de estoque online)'
    },
    supermercado: {
      label: 'Supermercado Grande / Atacado',
      baseSimplicity: 38,
      needsEcommerce: true,
      whatsappFit: false,
      localSeoFit: true,
      siteType: 'Sistema Completo / E-commerce de Alto Volume',
      estimatedDays: '15+ dias',
      priceRange: 'R$ 3.000+',
      stack: ['Plataforma de Mercado', 'E-commerce dedicado', 'ERP integrado'],
      sections: [
        'Se for só institucional: encarte semanal, lojas e horários',
        'Se for venda online: catálogo com milhares de SKUs e ERP',
        'Checkout, pagamento e logística de entrega',
        'Área do cliente e fidelidade'
      ],
      pitchAngle: 'criar um portal simples de encartes e horários — ou avaliar escopo maior caso precisem de delivery com estoque integrado'
    },
    geral: {
      label: 'Loja / Comércio Local',
      baseSimplicity: 80,
      needsEcommerce: false,
      whatsappFit: true,
      localSeoFit: true,
      siteType: 'Site Vitrine de Divulgação Local',
      estimatedDays: '2 a 4 dias',
      priceRange: 'R$ 600 – R$ 1.200',
      stack: ['HTML/CSS Estático', 'Framer', 'Carrd'],
      sections: [
        'Capa explicando o que a loja oferece + bairro',
        'Principais produtos ou serviços em destaque',
        'Botão direto para orçamento ou atendimento no WhatsApp',
        'Fotos do espaço, horários e mapa',
        'Avaliações e redes sociais'
      ],
      pitchAngle: 'garantir presença profissional no Google com uma página rápida para divulgar produtos, horários e contato no WhatsApp'
    }
  };

  function normalizeUrl(url) {
    if (!url || typeof url !== 'string') return '';
    var trimmed = url.trim();
    if (!trimmed) return '';
    if (!/^https?:\/\//i.test(trimmed)) {
      if (trimmed.indexOf('@') !== -1 && trimmed.indexOf('/') === -1) return '';
      if (trimmed.indexOf('.') !== -1) {
        return 'https://' + trimmed;
      }
      return '';
    }
    return trimmed;
  }

  function extractHostname(url) {
    var normalized = normalizeUrl(url);
    if (!normalized) return '';
    try {
      var parsed = new URL(normalized);
      return parsed.hostname.toLowerCase().replace(/^www\./, '');
    } catch (e) {
      return '';
    }
  }

  function matchesDomainList(url, list) {
    var lower = String(url || '').toLowerCase();
    var host = extractHostname(url);
    return list.some(function (domain) {
      return host === domain || host.endsWith('.' + domain) || lower.indexOf(domain) !== -1;
    });
  }

  function classifyWebsite(websiteUrl, extraTags) {
    var tags = extraTags || {};
    var candidate = normalizeUrl(websiteUrl || tags.website || tags['contact:website'] || tags.url || '');
    var socialLink = normalizeUrl(
      tags['contact:instagram'] || tags.instagram ||
      tags['contact:facebook'] || tags.facebook ||
      tags['contact:whatsapp'] || ''
    );

    if (candidate) {
      if (matchesDomainList(candidate, SOCIAL_DOMAINS)) {
        return {
          status: 'social',
          label: 'Só rede social / app',
          detectedUrl: candidate,
          reason: 'O link cadastrado aponta para uma rede social, agregador ou aplicativo de terceiros — não é um site próprio.'
        };
      }
      if (matchesDomainList(candidate, IMPROVISED_DOMAINS)) {
        return {
          status: 'social',
          label: 'Página gratuita / básica',
          detectedUrl: candidate,
          reason: 'Usa uma página em subdomínio gratuito. Um site próprio melhora credibilidade e posicionamento no Google.'
        };
      }
      return {
        status: 'own',
        label: 'Possui site próprio',
        detectedUrl: candidate,
        reason: 'Domínio próprio detectado. Vale apenas conferir se está atualizado e rápido no celular.'
      };
    }

    if (socialLink) {
      return {
        status: 'social',
        label: 'Só rede social',
        detectedUrl: socialLink,
        reason: 'Não há site próprio cadastrado, apenas perfil em rede social ou contato de mensagem.'
      };
    }

    return {
      status: 'none',
      label: 'Sem site cadastrado',
      detectedUrl: '',
      reason: 'Nenhum site encontrado nos dados da loja. Confirme rapidamente no Google antes de abordar.'
    };
  }

  function inferProfileKey(categoryHint, name) {
    var text = (String(categoryHint || '') + ' ' + String(name || '')).toLowerCase();
    var rules = [
      ['barbearia', /barbe|barber/],
      ['salao', /sal[aã]o|cabeleir|est[eé]tica|manicure|sobrancelha|lash|nail|spa|depila|beleza|hair/],
      ['padaria', /padaria|panific|confeit|caf[eé]|bakery|cafe|doce|bolo|doceria/],
      ['restaurante', /restaurante|lanchonete|pizzar|hamburg|burger|bistr|sushi|churrasc|a[cç]a[ií]|sorvet|food|bar\b|pub\b|marmita|cantina|pastel/],
      ['oficina', /oficina|mec[aâ]nic|auto\s?center|funilar|borrach|lava[\s-]?jato|pneu|carro|moto|el[eé]trica auto|martelinho/],
      ['pet', /pet|veterin|banho e tosa|ra[cç][aã]o|agrovet|canil/],
      ['clinica', /cl[ií]nic|dentist|odont|m[eé]dic|fisioterap|psic[oó]log|nutri|quiroprax|laborat|consulta|sa[uú]de|hospital|posto/],
      ['academia', /academ|fitness|crossfit|pilates|yoga|luta|artes marciais|gym|nata[cç][aã]o|est[uú]dio/],
      ['floricultura', /floric|flores|jardin|presentes|cestas/],
      ['moda', /roupa|moda|boutique|cal[cç]ad|t[eê]nis|bijut|joia|[oó]tica|bolsa|lingerie|brech[oó]|vestu|fashion|apparel|clothes|shoes/],
      ['moveis', /m[oó]ve|decora|colch|planejad|marcen|cortina|estofad|furniture|interior/],
      ['escola', /escola|curso|idioma|ingl[eê]s|m[uú]sica|dan[cç]a|auto\s?escola|treinamento|school|college/],
      ['imobiliaria', /imobili|corretor|im[oó]ve|estate/],
      ['farmacia', /farm[aá]c|drogaria|pharmacy|chemist/],
      ['supermercado', /supermercad|hipermercad|atacad|supermarket|atacarejo/],
      ['mercado', /mercearia|emp[oó]rio|minimercad|conveni[eê]nc|hortifruti|sacol[aã]o|a[cç]ougue|peixaria|bebida|adega|market|grocery/],
      ['servicos', /assist[eê]nc|celular|inform[aá]tic|gr[aá]fic|chaveir|lavander|costura|eletric|encanad|reparo|serralh|vidra[cç]|despach|contabil|advoc|escrit[oó]rio|repair|laundry|print|locksmith/]
    ];
    for (var i = 0; i < rules.length; i++) {
      if (rules[i][1].test(text)) return rules[i][0];
    }
    return 'geral';
  }

  function extractPhoneDigits(phone) {
    if (!phone) return '';
    var digits = String(phone).replace(/\D/g, '');
    if (!digits) return '';
    if (digits.length === 10 || digits.length === 11) {
      return '55' + digits;
    }
    return digits;
  }

  function buildWhatsAppUrl(phone, text) {
    var digits = extractPhoneDigits(phone);
    if (!digits) return '';
    return 'https://wa.me/' + digits + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function buildGoogleSearchUrl(store) {
    var parts = [store.name];
    if (store.city) parts.push(store.city);
    parts.push('site');
    return 'https://www.google.com/search?q=' + encodeURIComponent(parts.filter(Boolean).join(' '));
  }

  function buildGoogleMapsUrl(store) {
    var query = [store.name, store.address, store.city].filter(Boolean).join(', ');
    if (query) {
      return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
    }
    if (store.lat && store.lon) {
      return 'https://www.google.com/maps/search/?api=1&query=' + store.lat + ',' + store.lon;
    }
    return 'https://www.google.com/maps';
  }

  function getDefaultChecklist(profileKey, store) {
    var profile = CATEGORY_PROFILES[profileKey] || CATEGORY_PROFILES.geral;
    var nameLower = String((store && store.name) || '').toLowerCase();
    var likelyChain = /atacad|carrefour|p[aã]o de a[cç][uú]car|extra\b|renner|riachuelo|c&a|magalu|magazine|drogasil|raia|pacheco|smart\s?fit|mcdonald|burger king|subway|starbucks|cacau show|botic[aá]rio|americanas|casas bahia/.test(nameLower);

    return {
      needsEcommerce: Boolean(profile.needsEcommerce),
      needsInventory: profileKey === 'supermercado' || profileKey === 'farmacia',
      needsLogin: false,
      whatsappFlow: Boolean(profile.whatsappFit),
      localAudience: Boolean(profile.localSeoFit),
      isChain: likelyChain,
      hasPhotosReady: Boolean(store && store.socialUrl)
    };
  }

  function analyzeStore(store, customChecklist) {
    var profileKey = store.profileKey || inferProfileKey(store.categoryLabel || store.rawCategory, store.name);
    var profile = CATEGORY_PROFILES[profileKey] || CATEGORY_PROFILES.geral;
    var defaults = getDefaultChecklist(profileKey, store);
    var checklist = Object.assign({}, defaults, customChecklist || {});

    var score = profile.baseSimplicity;
    var signals = [];

    if (checklist.needsEcommerce) {
      score -= 34;
      signals.push({
        label: 'Precisa de e-commerce / checkout',
        status: 'bad',
        detail: 'Pagamento online e frete aumentam bastante o escopo e a manutenção.'
      });
    } else {
      score += 4;
      signals.push({
        label: 'Sem checkout online complexo',
        status: 'good',
        detail: 'Ótimo para site simples focado em divulgação e geração de contatos.'
      });
    }

    if (checklist.needsInventory) {
      score -= 22;
      signals.push({
        label: 'Exige estoque em tempo real',
        status: 'bad',
        detail: 'Integração com PDV/ERP torna o projeto mais caro e demorado.'
      });
    }

    if (checklist.needsLogin) {
      score -= 18;
      signals.push({
        label: 'Precisa de área de login',
        status: 'warn',
        detail: 'Autenticação e painel do cliente fogem de um site institucional enxuto.'
      });
    }

    if (checklist.isChain) {
      score -= 25;
      signals.push({
        label: 'Indício de rede / franquia',
        status: 'warn',
        detail: 'Redes maiores costumam ter marketing centralizado e decisões mais lentas.'
      });
    } else {
      signals.push({
        label: 'Negócio local independente',
        status: 'good',
        detail: 'Contato mais direto com o dono e aprovação rápida para projetos simples.'
      });
    }

    if (checklist.whatsappFlow) {
      score += 5;
      signals.push({
        label: 'Converte bem via WhatsApp',
        status: 'good',
        detail: 'Um botão de WhatsApp bem posicionado já gera agendamentos e orçamentos.'
      });
    }

    if (checklist.localAudience) {
      score += 4;
      signals.push({
        label: 'Forte apelo de busca local',
        status: 'good',
        detail: 'Endereço, horário e palavras-chave do bairro ajudam a aparecer no Google.'
      });
    }

    var infoCount = 0;
    if (store.phone) infoCount++;
    if (store.address) infoCount++;
    if (store.openingHours) infoCount++;
    if (store.socialUrl || checklist.hasPhotosReady) infoCount++;

    if (infoCount >= 3) {
      score += 4;
      signals.push({
        label: 'Conteúdo inicial quase pronto',
        status: 'good',
        detail: 'Já tem ' + infoCount + '/4 informações básicas (telefone, endereço, horário, fotos/redes).'
      });
    } else {
      signals.push({
        label: 'Coletar mais dados básicos',
        status: 'warn',
        detail: 'Antes de publicar, peça fotos, horários e serviços principais ao lojista.'
      });
    }

    score = Math.max(12, Math.min(100, Math.round(score)));

    var verdict = 'complex';
    var verdictLabel = 'Escopo complexo — avaliar';
    var verdictShort = 'Complexo';
    var verdictSummary = 'Esse tipo de operação costuma pedir sistemas ou e-commerce completo. Só é simples se o lojista quiser apenas uma página institucional básica.';
    var estimatedDays = profile.estimatedDays;
    var priceRange = profile.priceRange;
    var siteType = profile.siteType;

    if (score >= 78) {
      verdict = 'simple';
      verdictLabel = 'Sim! Site simples ideal para divulgação';
      verdictShort = 'Simples ideal';
      verdictSummary = 'Excelente candidato para uma landing page rápida, vitrine ou cardápio digital com botão de WhatsApp, horários e mapa.';
      if (checklist.needsEcommerce || checklist.needsInventory) {
        estimatedDays = '3 a 5 dias';
      }
    } else if (score >= 55) {
      verdict = 'viable';
      verdictLabel = 'Viável — institucional enxuto';
      verdictShort = 'Viável (enxuto)';
      verdictSummary = 'Dá para começar com um site simples de divulgação e catálogo resumido, deixando recursos avançados para uma segunda fase.';
      if (checklist.needsEcommerce) {
        estimatedDays = '5 a 10 dias';
        priceRange = 'R$ 1.200 – R$ 2.500';
      }
    } else {
      estimatedDays = checklist.needsEcommerce || checklist.needsInventory ? '10+ dias' : '7 a 14 dias';
      priceRange = checklist.needsEcommerce || checklist.needsInventory ? 'R$ 2.500+' : 'R$ 1.500 – R$ 3.000';
      siteType = 'Avaliar versão institucional enxuta ou plataforma completa';
    }

    var status = store.status || 'none';
    var opportunityScore = 0;
    if (status === 'none') {
      opportunityScore = Math.round(score * 0.72 + (store.phone ? 18 : 6) + (checklist.isChain ? -12 : 10));
    } else if (status === 'social') {
      opportunityScore = Math.round(score * 0.68 + (store.phone ? 15 : 5) + (checklist.isChain ? -12 : 8));
    } else {
      opportunityScore = Math.round(score * 0.25);
    }
    opportunityScore = Math.max(5, Math.min(100, opportunityScore));

    return {
      profileKey: profileKey,
      profileLabel: profile.label,
      score: score,
      opportunityScore: opportunityScore,
      verdict: verdict,
      verdictLabel: verdictLabel,
      verdictShort: verdictShort,
      verdictSummary: verdictSummary,
      siteType: siteType,
      estimatedDays: estimatedDays,
      priceRange: priceRange,
      stack: profile.stack,
      sections: profile.sections,
      pitchAngle: profile.pitchAngle,
      signals: signals,
      checklist: checklist
    };
  }

  function generatePitches(store, analysis) {
    var name = store.name || 'sua loja';
    var cityPart = store.city ? ' em ' + store.city : '';
    var channelGap = store.status === 'social'
      ? 'vi que vocês divulgam principalmente pelas redes sociais, mas ainda não têm um site próprio no Google'
      : 'pesquisei por vocês aqui e notei que ainda não encontrei um site próprio de divulgação';

    return {
      direto:
        'Olá, pessoal da ' + name + '! Tudo bem?\n\n' +
        'Encontrei a loja de vocês' + cityPart + ' e ' + channelGap + '. ' +
        'Trabalho criando sites simples e rápidos para comércios locais — no caso de vocês, uma página enxuta ajudaria a ' + analysis.pitchAngle + '.\n\n' +
        'Se fizer sentido, posso montar um exemplo sem compromisso para vocês verem como ficaria. Posso te mandar a ideia?',
      consultivo:
        'Oi! Tudo bem? Me deparei com a ' + name + cityPart + ' enquanto analisava negócios da região.\n\n' +
        'Muita gente pesquisa no Google antes de chamar no WhatsApp ou visitar o local, e ' + channelGap + '. ' +
        'Para o perfil de ' + analysis.profileLabel.toLowerCase() + ', não precisa de nada complexo: um ' + analysis.siteType.toLowerCase() + ' já resolve super bem (fica pronto em poucos dias).\n\n' +
        'Quer que eu te mostre em 2 minutos o que faria diferença para atrair mais clientes locais?',
      curto:
        'Olá! Tudo bem? Vi a ' + name + cityPart + ' e notei que ' +
        (store.status === 'social' ? 'vocês estão sem site próprio (fora das redes)' : 'não encontrei um site de divulgação de vocês') +
        '. Faço sites simples com botão de WhatsApp, horários e mapa para aparecer melhor no Google. Posso enviar uma prévia da ideia?'
    };
  }

  global.VitrineScout = global.VitrineScout || {};
  global.VitrineScout.Analyzer = {
    CATEGORY_PROFILES: CATEGORY_PROFILES,
    normalizeUrl: normalizeUrl,
    extractHostname: extractHostname,
    classifyWebsite: classifyWebsite,
    inferProfileKey: inferProfileKey,
    extractPhoneDigits: extractPhoneDigits,
    buildWhatsAppUrl: buildWhatsAppUrl,
    buildGoogleSearchUrl: buildGoogleSearchUrl,
    buildGoogleMapsUrl: buildGoogleMapsUrl,
    getDefaultChecklist: getDefaultChecklist,
    analyzeStore: analyzeStore,
    generatePitches: generatePitches
  };
})(window);
