(function (global) {
  'use strict';

  var Analyzer = global.VitrineScout.Analyzer;

  var THEMES = {
    emerald: {
      id: 'emerald',
      label: 'Verde Esmeralda',
      primary: '#059669',
      primaryDark: '#047857',
      accent: '#10b981',
      soft: '#ecfdf5',
      softBorder: '#a7f3d0',
      heroBg: 'radial-gradient(circle at 82% 20%, rgba(16,185,129,.28), transparent 46%), linear-gradient(135deg, #052e23 0%, #064e3b 52%, #0f766e 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(236,253,245,0.84)',
      topBg: '#04261d'
    },
    charcoal: {
      id: 'charcoal',
      label: 'Preto & Dourado',
      primary: '#b45309',
      primaryDark: '#92400e',
      accent: '#f59e0b',
      soft: '#fffbeb',
      softBorder: '#fde68a',
      heroBg: 'radial-gradient(circle at 80% 18%, rgba(245,158,11,.24), transparent 44%), linear-gradient(135deg, #0b1120 0%, #111827 56%, #1f2937 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(241,245,249,0.82)',
      topBg: '#070b14'
    },
    amber: {
      id: 'amber',
      label: 'Café & Terracota',
      primary: '#c2410c',
      primaryDark: '#9a3412',
      accent: '#ea580c',
      soft: '#fff7ed',
      softBorder: '#fed7aa',
      heroBg: 'radial-gradient(circle at 82% 22%, rgba(251,146,60,.28), transparent 46%), linear-gradient(135deg, #2d0e05 0%, #431407 48%, #7c2d12 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(255,237,213,0.88)',
      topBg: '#230b04'
    },
    rose: {
      id: 'rose',
      label: 'Rosé & Elegante',
      primary: '#be123c',
      primaryDark: '#9f1239',
      accent: '#f43f5e',
      soft: '#fff1f2',
      softBorder: '#fecdd3',
      heroBg: 'radial-gradient(circle at 80% 20%, rgba(244,63,94,.28), transparent 44%), linear-gradient(135deg, #350413 0%, #4c0519 48%, #881337 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(255,228,230,0.88)',
      topBg: '#2a030f'
    },
    navy: {
      id: 'navy',
      label: 'Azul Profissional',
      primary: '#0369a1',
      primaryDark: '#075985',
      accent: '#0ea5e9',
      soft: '#f0f9ff',
      softBorder: '#bae6fd',
      heroBg: 'radial-gradient(circle at 82% 18%, rgba(14,165,233,.28), transparent 46%), linear-gradient(135deg, #071321 0%, #0c2744 54%, #0369a1 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(224,242,254,0.88)',
      topBg: '#050d17'
    }
  };

  var NICHE_DEFAULTS = {
    barbearia: {
      theme: 'charcoal',
      cta: 'Agendar horário no WhatsApp',
      tagline: 'Corte clássico, degradê moderno e barba com acabamento impecável para você sair com o visual em dia.',
      heroBadges: ['Atendimento com hora marcada', 'Ambiente climatizado', 'Orçamento e agenda no Zap'],
      servicesTitle: 'Serviços e cuidados',
      servicesLead: 'Valores e tempos ilustrativos — edite conforme a tabela real da barbearia.',
      services: [
        'Corte masculino | Social, degradê ou tesoura com lavagem e finalização | Sob consulta',
        'Barba completa | Modelagem com toalha quente e produtos hidratantes | Sob consulta',
        'Combo corte + barba | Pacote completo para renovar o visual de uma vez | Sob consulta',
        'Sobrancelha & acabamento | Detalhes de pezinho e alinhamento na navalha | Sob consulta',
        'Corte infantil | Atendimento calmo e atencioso para crianças | Sob consulta',
        'Produtos de finalização | Pomadas, óleos e balms selecionados para o dia a dia | Consulte na loja'
      ],
      features: [
        'Acabamento no detalhe | Profissionais atentos ao formato do rosto e estilo de cada cliente.',
        'Horário respeitado | Agendamento simples pelo WhatsApp para evitar filas longas.',
        'Ambiente agradável | Espaço pensado para você relaxar enquanto cuida do visual.',
        'Localização prática | Fácil acesso no bairro com mapa integrado direto no site.'
      ],
      steps: [
        'Escolha o serviço | Veja as opções disponíveis e defina o que você quer fazer.',
        'Chame no WhatsApp | Envie uma mensagem para consultar horários livres do dia.',
        'Confirme e compareça | Horário reservado direto com a equipe, sem complicação.'
      ],
      faq: [
        'Preciso agendar antes de ir? | Recomendamos confirmar o horário pelo WhatsApp para garantir atendimento rápido, mas também atendemos conforme disponibilidade.',
        'Quais formas de pagamento são aceitas? | Consulte diretamente pelo WhatsApp ou na recepção (geralmente Pix, cartão e dinheiro).',
        'Fazem corte degradê e barba com toalha quente? | Sim! Envie uma mensagem informando o estilo desejado para combinar o melhor atendimento.',
        'Como chego até a barbearia? | Logo abaixo você encontra o endereço completo, o mapa interativo e o botão para abrir no Google Maps.'
      ]
    },
    salao: {
      theme: 'rose',
      cta: 'Agendar atendimento',
      tagline: 'Cuidados de beleza, cabelo e bem-estar com atendimento próximo e personalizado em cada visita.',
      heroBadges: ['Atendimento personalizado', 'Produtos selecionados', 'Agendamento pelo WhatsApp'],
      servicesTitle: 'Procedimentos em destaque',
      servicesLead: 'Lista sugerida e editável — ajuste com os serviços reais oferecidos no espaço.',
      services: [
        'Corte e finalização | Avaliação do fio, corte moderno e escova modeladora | Sob consulta',
        'Coloração e mechas | Técnicas atualizadas com proteção e tratamento dos fios | Sob consulta',
        'Hidratação e reconstrução | Tratamentos para devolver brilho, maciez e força | Sob consulta',
        'Manicure e pedicure | Esmaltação tradicional ou em gel com materiais higienizados | Sob consulta',
        'Sobrancelhas e olhar | Design personalizado e cuidados delicados | Sob consulta',
        'Produção para eventos | Penteado e maquiagem sob encomenda | Consulte agenda'
      ],
      features: [
        'Atendimento acolhedor | Avaliação individual antes de cada procedimento.',
        'Higiene e cuidado | Rotina cuidadosa com materiais e organização do espaço.',
        'Agendamento fácil | Combine dia e horário direto pelo WhatsApp.',
        'Produtos de confiança | Seleção pensada para durabilidade e saúde dos fios.'
      ],
      steps: [
        'Escolha seu procedimento | Confira a lista e anote o que deseja realizar.',
        'Solicite disponibilidade | Envie uma mensagem no WhatsApp com o melhor período.',
        'Viva sua experiência | Atendimento confirmado e espaço pronto para receber você.'
      ],
      faq: [
        'Como faço para agendar um horário? | Clique em qualquer botão de WhatsApp da página e informe o serviço e o dia desejado.',
        'Atendem com hora marcada? | Sim, trabalhar com agendamento garante atenção total a cada cliente.',
        'Posso pedir orçamento antes de ir? | Claro! Mande uma foto ou descrição pelo WhatsApp para receber uma orientação inicial.',
        'Onde fica o salão? | Confira o endereço, horário de funcionamento e mapa na seção de contato abaixo.'
      ]
    },
    padaria: {
      theme: 'amber',
      cta: 'Fazer encomenda no WhatsApp',
      tagline: 'Pães frescos, cafés saborosos e encomendas preparadas com cuidado para o seu dia a dia.',
      heroBadges: ['Fornadas diárias', 'Encomendas pelo Zap', 'Atendimento no bairro'],
      servicesTitle: 'Vitrine de produtos',
      servicesLead: 'Cardápio ilustrativo — personalize com os itens mais pedidos da padaria.',
      services: [
        'Pães frescos e artesanais | Francês, integrais, de fermentação natural e recheados | Diariamente',
        'Cafés e bebidas quentes | Expresso, pingado, cappuccino e opções geladas | No balcão',
        'Bolos e tortas | Opções inteiras ou em fatias para o café da tarde e festas | Sob encomenda',
        'Salgados assados e fritos | Coxinha, pão de queijo, empadas e lanches rápidos | Prontos toda hora',
        'Kits de café da manhã | Cestas e combos para presentes, reuniões ou empresas | Encomende',
        'Frios e laticínios | Queijos, presuntos, manteiga e itens práticos para casa | Na loja'
      ],
      features: [
        'Sempre fresquinho | Produção pensada para manter aroma e textura durante o dia.',
        'Encomendas sem burocracia | Monte seu pedido direto pelo WhatsApp.',
        'Atendimento de bairro | Agilidade para o café rápido ou compras da semana.',
        'Opções para eventos | Kits de salgados, doces e bolos sob medida.'
      ],
      steps: [
        'Escolha seus itens | Pães, lanches, bolos ou kits de encomenda.',
        'Envie pelo WhatsApp | Informe quantidade, data e horário desejado.',
        'Retire sem espera | Seu pedido fica separado e pronto para retirar.'
      ],
      faq: [
        'Vocês aceitam encomendas de bolos e salgados? | Sim! Entre em contato pelo WhatsApp informando data e quantidade para confirmar disponibilidade.',
        'Qual o horário das fornadas e atendimento? | Confira os horários informados na seção de localização abaixo ou consulte no WhatsApp.',
        'Montam kits para empresas ou reuniões? | Consulte opções personalizadas de café da manhã e coffee break pelo WhatsApp.',
        'Onde fica localizada a padaria? | Veja o mapa interativo e o link para abrir a rota no Google Maps logo abaixo.'
      ]
    },
    restaurante: {
      theme: 'amber',
      cta: 'Fazer pedido ou reserva',
      tagline: 'Sabor caseiro, ingredientes selecionados e atendimento ágil para o seu almoço ou jantar.',
      heroBadges: ['Cardápio direto', 'Pedido pelo WhatsApp', 'Retirada e salão'],
      servicesTitle: 'Destaques do cardápio',
      servicesLead: 'Itens de exemplo — substitua pelos pratos e combos reais do restaurante.',
      services: [
        'Pratos executivos | Opções completas e bem servidas para o dia a dia | Consulte preço',
        'Especiais da casa | Receitas exclusivas preparadas na hora | Consulte preço',
        'Porções para compartilhar | Entradas e acompanhamentos ideais para reunir amigos | Consulte preço',
        'Marmitas e retirada | Embalagem prática para retirar rápido no balcão | Pedido no Zap',
        'Sobremesas | Opções doces para fechar a refeição com chave de ouro | Consulte preço',
        'Bebidas e sucos | Refrigerantes, águas e sucos gelados | No cardápio'
      ],
      features: [
        'Sabor de verdade | Preparo cuidadoso e porções caprichadas.',
        'Pedido direto no Zap | Atendimento rápido sem depender só de aplicativos.',
        'Ambiente acolhedor | Ótimo para refeições em família, amigos ou trabalho.',
        'Fácil localização | Endereço completo e rota no Google Maps.'
      ],
      steps: [
        'Escolha seu prato | Veja os destaques e consulte o cardápio do dia.',
        'Mande no WhatsApp | Faça seu pedido para retirada ou consulte disponibilidade de mesa.',
        'Aproveite a refeição | Comida fresquinha preparada com atenção.'
      ],
      faq: [
        'Vocês trabalham com retirada ou delivery? | Consulte pelo WhatsApp as opções de entrega, taxa e tempo estimado para o seu endereço.',
        'Aceitam reservas de mesa? | Para grupos ou horários de pico, mande uma mensagem no WhatsApp para confirmar disponibilidade.',
        'Como vejo o cardápio completo do dia? | Basta chamar no WhatsApp clicando em qualquer botão da página.',
        'Quais dias e horários vocês abrem? | Confira a tabela de horários na seção "Onde estamos" abaixo.'
      ]
    },
    oficina: {
      theme: 'navy',
      cta: 'Pedir orçamento rápido',
      tagline: 'Diagnóstico transparente, mão de obra qualificada e agilidade para você rodar com segurança.',
      heroBadges: ['Orçamento transparente', 'Diagnóstico confiável', 'Atendimento no WhatsApp'],
      servicesTitle: 'Serviços automotivos',
      servicesLead: 'Serviços sugeridos — adapte para as especialidades reais da oficina.',
      services: [
        'Revisão preventiva | Checagem completa de fluidos, filtros, correias e itens de segurança | Sob orçamento',
        'Troca de óleo e filtros | Produtos recomendados para o modelo do seu veículo | Sob orçamento',
        'Freios e suspensão | Pastilhas, discos, amortecedores e alinhamento | Sob orçamento',
        'Diagnóstico eletrônico | Leitura de falhas por scanner e avaliação técnica | Sob orçamento',
        'Bateria e parte elétrica | Testes de carga, partida e iluminação | Sob orçamento',
        'Manutenção corretiva | Solução objetiva com explicação antes de executar | Sob orçamento'
      ],
      features: [
        'Explicação sem enrolação | Você entende o que precisa ser feito antes de aprovar.',
        'Orçamento ágil | Descreva o sintoma pelo WhatsApp para agendar a avaliação.',
        'Foco em segurança | Peças e procedimentos confiáveis para o seu veículo.',
        'Localização acessível | Mapa integrado para chegar direto à oficina.'
      ],
      steps: [
        'Descreva o problema | Conte o modelo/ano do carro e o que está acontecendo.',
        'Receba orientação | Agendamos a avaliação técnica direto pelo WhatsApp.',
        'Aprovação e entrega | Serviço executado após sua confirmação do orçamento.'
      ],
      faq: [
        'Preciso deixar o carro o dia todo? | Depende do serviço. Troca de óleo e checagens rápidas costumam ser mais ágeis — consulte pelo WhatsApp.',
        'O orçamento é passado antes de começar o serviço? | Sim! Trabalhamos com transparência para você aprovar cada etapa.',
        'Como peço um orçamento rápido? | Clique em "Pedir orçamento rápido" e envie o modelo, ano e serviço desejado.',
        'Onde fica a oficina? | O endereço exato e a rota no Google Maps estão logo abaixo.'
      ]
    },
    pet: {
      theme: 'emerald',
      cta: 'Agendar banho e tosa',
      tagline: 'Carinho, paciência e cuidado profissional para deixar o seu pet feliz, limpo e saudável.',
      heroBadges: ['Cuidado com carinho', 'Hora marcada', 'Atendimento local'],
      servicesTitle: 'Serviços e produtos pet',
      servicesLead: 'Personalize com os serviços, rações e diferenciais reais do pet shop.',
      services: [
        'Banho completo | Produtos adequados para cada tipo de pelagem e secagem cuidadosa | Sob consulta',
        'Tosa higiênica e na tesoura | Acabamento seguro priorizando conforto do pet | Sob consulta',
        'Hidratação de pelos | Cuidado extra para maciez, brilho e menos nós | Sob consulta',
        'Corte de unhas e limpeza | Higiene delicada para o bem-estar no dia a dia | Sob consulta',
        'Rações e petiscos | Opções para cães e gatos de diferentes portes e idades | Na loja',
        'Acessórios e brinquedos | Coleiras, camas, comedouros e itens de diversão | Na loja'
      ],
      features: [
        'Tratamento carinhoso | Respeito ao tempo e à tranquilidade de cada animal.',
        'Horário agendado | Menos espera e menos estresse para o seu pet.',
        'Fácil comunicação | Agende e receba aviso quando estiver pronto pelo Zap.',
        'Conveniência local | Serviços e itens essenciais no mesmo lugar.'
      ],
      steps: [
        'Informe os dados do pet | Porte, raça e o serviço desejado (banho, tosa etc.).',
        'Reserve no WhatsApp | Combine o melhor dia e horário disponível.',
        'Pronto para buscar | Cuidado completo e aviso rápido na finalização.'
      ],
      faq: [
        'Como agendo banho e tosa? | Clique no botão de WhatsApp e envie nome, porte e serviço desejado.',
        'Vocês atendem cães e gatos? | Consulte pelo WhatsApp a disponibilidade para o porte e espécie do seu pet.',
        'Tem opções de ração e acessórios? | Sim, consulte marcas e estoque diretamente na loja ou pelo WhatsApp.',
        'Qual o endereço e horário? | Todas as informações e o mapa estão na seção de contato abaixo.'
      ]
    },
    clinica: {
      theme: 'navy',
      cta: 'Agendar consulta',
      tagline: 'Atendimento humanizado, ambiente acolhedor e acompanhamento focado na sua saúde e tranquilidade.',
      heroBadges: ['Atendimento com hora marcada', 'Equipe dedicada', 'Agendamento ágil'],
      servicesTitle: 'Especialidades e atendimentos',
      servicesLead: 'Substitua pelos tratamentos e informações reais do consultório ou clínica.',
      services: [
        'Consulta de avaliação | Escuta atenta, exame clínico e orientação clara | Agendamento',
        'Prevenção e acompanhamento | Cuidados contínuos para manter tudo em dia | Agendamento',
        'Procedimentos especializados | Consulte as áreas e tratamentos disponíveis | Sob avaliação',
        'Orientações e retorno | Acompanhamento próximo após cada atendimento | Agendamento',
        'Atendimento informativo | Tire dúvidas sobre preparo e documentos pelo WhatsApp | Rápido',
        'Convênios e particular | Consulte opções aceitas diretamente com a recepção | Consulte'
      ],
      features: [
        'Atendimento humanizado | Explicações acessíveis e cuidado sem pressa.',
        'Organização e pontualidade | Consultas agendadas para respeitar o seu tempo.',
        'Ambiente preparado | Espaço confortável seguindo boas práticas de higiene.',
        'Contato direto | Fale com a recepção pelo WhatsApp em poucos cliques.'
      ],
      steps: [
        'Entre em contato | Informe a especialidade ou dúvida desejada.',
        'Escolha seu horário | A recepção envia as datas disponíveis.',
        'Confirmação simples | Lembrete e endereço completo com mapa no site.'
      ],
      faq: [
        'Como agendar minha primeira consulta? | Clique em "Agendar consulta" para falar direto com a recepção no WhatsApp.',
        'Aceitam convênios ou somente particular? | Confirme a lista atualizada de convênios e condições pelo WhatsApp.',
        'Preciso levar algum documento? | Geralmente documento com foto e exames anteriores, caso tenha.',
        'Onde fica a clínica? | Veja o endereço, horário e rota no Google Maps logo abaixo.'
      ]
    },
    academia: {
      theme: 'charcoal',
      cta: 'Agendar aula experimental',
      tagline: 'Estrutura completa, orientação de perto e ambiente motivador para você evoluir com constância.',
      heroBadges: ['Aula experimental', 'Grade flexível', 'Atendimento no Zap'],
      servicesTitle: 'Modalidades e estrutura',
      servicesLead: 'Edite com as modalidades, horários e planos reais da academia/estúdio.',
      services: [
        'Treino personalizado | Orientação para iniciantes, retomada ou evolução de performance | Consulte planos',
        'Musculação / funcional | Equipamentos e exercícios para força e resistência | Consulte planos',
        'Aulas em grupo | Dinâmica motivadora para manter a rotina ativa | Consulte grade',
        'Avaliação inicial | Definição de objetivos e acompanhamento de progresso | Agende',
        'Planos flexíveis | Opções mensais e pacotes sem complicação | Consulte valores',
        'Aula experimental | Venha conhecer o espaço antes de se matricular | Agende no Zap'
      ],
      features: [
        'Foco em constância | Treinos adaptados à sua rotina e nível atual.',
        'Ambiente motivador | Espaço organizado para você treinar bem todos os dias.',
        'Suporte direto | Tire dúvidas sobre planos e horários pelo WhatsApp.',
        'Perto de você | Localização prática para encaixar o treino na sua semana.'
      ],
      steps: [
        'Chame no WhatsApp | Informe seu objetivo e o melhor período para treinar.',
        'Agende uma visita | Venha conhecer a estrutura e fazer uma aula experimental.',
        'Comece no seu ritmo | Escolha o plano ideal e inicie com orientação.'
      ],
      faq: [
        'Posso fazer uma aula experimental? | Sim! Mande uma mensagem no WhatsApp para agendar seu horário.',
        'É indicado para quem nunca treinou? | Com certeza! Os treinos são adaptados para o nível de cada aluno.',
        'Como funcionam os planos e horários? | Consulte a tabela atualizada diretamente pelo WhatsApp.',
        'Onde vocês ficam? | Logo abaixo você vê o endereço e o mapa para chegar fácil.'
      ]
    },
    moda: {
      theme: 'rose',
      cta: 'Consultar peças no WhatsApp',
      tagline: 'Peças escolhidas com bom gosto, estilo versátil e atendimento próximo para acertar no look.',
      heroBadges: ['Atendimento consultivo', 'Consulta de tamanhos', 'Loja física local'],
      servicesTitle: 'Categorias em destaque',
      servicesLead: 'Adapte com as linhas, marcas e estilos reais da loja.',
      services: [
        'Novidades da coleção | Peças atuais para o dia a dia e ocasiões especiais | Na loja',
        'Consulta de tamanhos | Envie a peça desejada e confirmamos disponibilidade | Pelo WhatsApp',
        'Combinações e looks | Ajuda rápida para montar o visual ideal | Consultoria',
        'Presentes e vales | Opções práticas para acertar no presente | Consulte',
        'Retirada rápida | Reserve no WhatsApp e passe para buscar sem demora | Prático',
        'Troca facilitada | Consulte nossa política de trocas direto na loja | Simples'
      ],
      features: [
        'Curadoria dedicada | Peças selecionadas priorizando conforto e caimento.',
        'Atendimento real | Converse direto com quem entende da coleção.',
        'Agilidade no WhatsApp | Confirme cores e medidas antes de sair de casa.',
        'Experiência na loja | Experimente com calma em um ambiente acolhedor.'
      ],
      steps: [
        'Escolha seu estilo | Confira as categorias ou envie referência no WhatsApp.',
        'Confirme disponibilidade | Verificamos tamanho, cor e valor na hora.',
        'Retire ou visite | Reserve sua peça ou venha experimentar na loja.'
      ],
      faq: [
        'Como saber se tem meu tamanho? | Mande mensagem no WhatsApp com a peça desejada que verificamos na hora.',
        'Vocês separam peças para retirar? | Consulte pelo WhatsApp as condições de reserva rápida.',
        'Como funciona a troca? | Consulte o prazo e orientações diretamente com nossa equipe.',
        'Onde fica a loja? | Veja endereço, horário e mapa logo abaixo.'
      ]
    },
    floricultura: {
      theme: 'emerald',
      cta: 'Encomendar arranjo',
      tagline: 'Flores frescas, buquês delicados e presentes que transformam qualquer data em uma lembrança especial.',
      heroBadges: ['Buquês sob medida', 'Presentes especiais', 'Encomendas pelo Zap'],
      servicesTitle: 'Arranjos e presentes',
      servicesLead: 'Ajuste com os tipos de flores, cestas e opções de entrega da floricultura.',
      services: [
        'Buquês personalizados | Combinações românticas, alegres ou clássicas | Sob encomenda',
        'Cestas e presentes | Opções para aniversário, agradecimento e datas especiais | Sob encomenda',
        'Plantas e vasos | Espécies fáceis de cuidar para casa ou escritório | Na loja',
        'Arranjos para eventos | Decoração floral para comemorações e reuniões | Sob orçamento',
        'Cartão personalizado | Mensagem especial acompanhando o seu presente | Incluso',
        'Consulta de entrega | Verifique prazo e taxa para o bairro desejado | Pelo WhatsApp'
      ],
      features: [
        'Flores bem cuidadas | Montagem delicada priorizando frescor e apresentação.',
        'Atendimento ágil | Escolha estilo, cor e faixa de valor direto pelo WhatsApp.',
        'Presente pronto | Capricho no embrulho e opção de cartão com mensagem.',
        'Atendimento local | Facilidade para encomendar e retirar ou receber na cidade.'
      ],
      steps: [
        'Conte a ocasião | Aniversário, surpresa, agradecimento ou decoração.',
        'Defina estilo e valor | Enviamos opções ideais direto no WhatsApp.',
        'Montagem e entrega | Seu arranjo fica pronto para emocionar.'
      ],
      faq: [
        'Consigo encomendar para o mesmo dia? | Chame no WhatsApp para verificar as flores e arranjos disponíveis à pronta entrega.',
        'Vocês fazem entrega na região? | Sim, informe o bairro ou CEP no WhatsApp para confirmar prazo e valor.',
        'Posso incluir cartão com mensagem? | Claro! Basta enviar o texto junto com o pedido.',
        'Onde fica a floricultura? | Confira endereço, horário e mapa abaixo.'
      ]
    },
    moveis: {
      theme: 'amber',
      cta: 'Solicitar orçamento',
      tagline: 'Design funcional, conforto e acabamento de qualidade para deixar cada ambiente com a sua cara.',
      heroBadges: ['Atendimento consultivo', 'Showroom local', 'Orçamento no Zap'],
      servicesTitle: 'Linhas em destaque',
      servicesLead: 'Personalize com as categorias e diferenciais reais da loja.',
      services: [
        'Sala de estar e jantar | Sofás, mesas, cadeiras e painéis com medidas variadas | Consulte',
        'Quartos e colchões | Conforto e organização para descansar melhor | Consulte',
        'Escritório e home office | Cadeiras ergonômicas e mesas funcionais | Consulte',
        'Decoração e complementos | Itens que valorizam o acabamento do ambiente | Na loja',
        'Medidas e acabamentos | Orientação para escolher cores e tecidos ideais | Pelo WhatsApp',
        'Orçamento personalizado | Consulte prazos, montagem e entrega local | Rápido'
      ],
      features: [
        'Escolha assistida | Ajuda prática para acertar nas medidas e combinações.',
        'Atendimento direto | Tire dúvidas sobre cores e prazos pelo WhatsApp.',
        'Qualidade no acabamento | Produtos pensados para durar no uso diário.',
        'Fácil visitação | Endereço e rota direta no Google Maps.'
      ],
      steps: [
        'Envie seu ambiente | Conte o móvel ou medida que você procura.',
        'Receba opções | Mostramos alternativas e condições pelo WhatsApp.',
        'Feche com segurança | Combine entrega, retirada ou visita ao showroom.'
      ],
      faq: [
        'Vocês fazem entrega e montagem? | Consulte condições, prazo e área atendida diretamente pelo WhatsApp.',
        'Posso confirmar medidas e cores antes de ir? | Sim! Mande uma mensagem para receber detalhes rápidos.',
        'Quais formas de pagamento aceitam? | Consulte opções atualizadas na loja ou pelo WhatsApp.',
        'Onde fica o showroom? | Veja endereço e mapa interativo na seção de contato.'
      ]
    },
    servicos: {
      theme: 'navy',
      cta: 'Solicitar orçamento',
      tagline: 'Agilidade, seriedade e atendimento direto para resolver o que você precisa sem dor de cabeça.',
      heroBadges: ['Orçamento rápido', 'Atendimento local', 'Contato direto'],
      servicesTitle: 'Serviços prestados',
      servicesLead: 'Edite com os serviços reais oferecidos pela empresa.',
      services: [
        'Avaliação e diagnóstico | Análise objetiva para identificar a melhor solução | Sem compromisso',
        'Orçamento transparente | Valores combinados antes de iniciar o serviço | Pelo WhatsApp',
        'Execução ágil | Compromisso com prazo e acabamento cuidadoso | Qualidade',
        'Atendimento regional | Praticidade para quem precisa de suporte perto | Local',
        'Pós-atendimento | Canal direto aberto para dúvidas e orientações | No Zap',
        'Manutenção preventiva | Evite imprevistos cuidando com antecedência | Consulte'
      ],
      features: [
        'Contato sem burocracia | Fale direto com quem executa e resolve.',
        'Transparência total | Explicação simples do serviço e do prazo estimado.',
        'Agilidade no retorno | Resposta rápida pelo WhatsApp em horário comercial.',
        'Credibilidade local | Presença clara com endereço e horário no site.'
      ],
      steps: [
        'Conte o que precisa | Envie uma breve descrição ou foto pelo WhatsApp.',
        'Receba a proposta | Retornamos com orientação e orçamento estimado.',
        'Serviço resolvido | Agendamos execução, entrega ou retirada.'
      ],
      faq: [
        'Como faço um orçamento? | Clique em "Solicitar orçamento" e explique brevemente o que você precisa.',
        'Qual o prazo médio de atendimento? | Varia conforme o tipo de serviço — confirmamos logo no primeiro contato.',
        'Atendem empresas e residências? | Consulte disponibilidade para o seu tipo de demanda pelo WhatsApp.',
        'Qual o endereço e horário? | Confira todas as informações na seção abaixo.'
      ]
    },
    mercado: {
      theme: 'emerald',
      cta: 'Chamar no WhatsApp',
      tagline: 'Praticidade, variedade e economia bem pertinho de você para facilitar as compras do dia.',
      heroBadges: ['Conveniência local', 'Variedade diária', 'Atendimento rápido'],
      servicesTitle: 'Seções da loja',
      servicesLead: 'Adapte com os departamentos e ofertas reais da mercearia/empório.',
      services: [
        'Mercearia essencial | Alimentos básicos, grãos, massas e itens de despensa | Na loja',
        'Hortifruti selecionado | Frutas, verduras e legumes frescos | Diariamente',
        'Frios e laticínios | Queijos, iogurtes, embutidos e bebidas geladas | Na loja',
        'Limpeza e higiene | Produtos essenciais para cuidar da casa | Na loja',
        'Ofertas da semana | Consulte destaques e promoções pelo WhatsApp | Atualizado',
        'Encomendas rápidas | Verifique disponibilidade de retirada ou entrega local | Pelo Zap'
      ],
      features: [
        'Perto de você | Economia de tempo para as compras rápidas da rotina.',
        'Atendimento amigável | Contato próximo com a equipe do bairro.',
        'Variedade prática | Itens essenciais reunidos em um só lugar.',
        'Fácil consulta | Confirme estoque ou ofertas direto no WhatsApp.'
      ],
      steps: [
        'Confira o que precisa | Monte sua lista do dia ou da semana.',
        'Chame se tiver dúvida | Confirme produtos e ofertas direto no WhatsApp.',
        'Passe para buscar | Localização fácil e horários visíveis no site.'
      ],
      faq: [
        'Vocês fazem entrega no bairro? | Consulte área atendida e condições pelo WhatsApp.',
        'Como vejo as ofertas da semana? | Mande uma mensagem ou acompanhe nossas redes sociais.',
        'Qual o horário de funcionamento? | Confira logo abaixo na seção de localização.',
        'Quais formas de pagamento aceitam? | Consulte na loja ou pelo WhatsApp.'
      ]
    },
    geral: {
      theme: 'emerald',
      cta: 'Falar no WhatsApp',
      tagline: 'Qualidade, atendimento próximo e soluções práticas para atender você com agilidade na região.',
      heroBadges: ['Atendimento local', 'Resposta rápida', 'Contato no WhatsApp'],
      servicesTitle: 'Produtos e serviços',
      servicesLead: 'Personalize com os itens, diferenciais e preços reais do estabelecimento.',
      services: [
        'Atendimento personalizado | Entendemos sua necessidade para indicar a melhor opção | Direto',
        'Produtos e serviços selecionados | Qualidade e cuidado em cada entrega | Consulte',
        'Orçamento sem compromisso | Solicite informações rápidas pelo WhatsApp | Ágil',
        'Retirada ou agendamento | Praticidade para encaixar na sua rotina | Local',
        'Informações sempre à mão | Endereço, horário e mapa em um único lugar | Prático',
        'Suporte próximo | Canal direto para tirar dúvidas antes e depois | No Zap'
      ],
      features: [
        'Atendimento direto | Sem robôs ou formulários complicados — fale direto com a loja.',
        'Agilidade e clareza | Informações organizadas para facilitar sua decisão.',
        'Presença confiável | Endereço, horários e contato sempre visíveis.',
        'Foco no cliente local | Proximidade e atenção em cada atendimento.'
      ],
      steps: [
        'Explore as opções | Conheça os principais serviços e diferenciais.',
        'Chame no WhatsApp | Tire dúvidas, consulte disponibilidade ou peça orçamento.',
        'Combine e visite | Endereço completo e rota no Google Maps logo abaixo.'
      ],
      faq: [
        'Como faço para tirar dúvidas ou pedir orçamento? | Basta clicar em qualquer botão de WhatsApp da página para falar diretamente com a equipe.',
        'Qual o horário de atendimento? | Os horários informados estão na seção "Onde estamos" abaixo.',
        'Quais formas de pagamento aceitam? | Consulte as opções atualizadas diretamente pelo WhatsApp ou no atendimento presencial.',
        'Como chegar até a loja? | Utilize o mapa interativo ou o botão "Abrir no Google Maps" na seção de contato.'
      ]
    }
  };

  var NICHE_IMAGES = {
    barbearia: [
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512864294460-7c2547b74681?auto=format&fit=crop&w=1200&q=80'
    ],
    salao: [
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80'
    ],
    padaria: [
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80'
    ],
    restaurante: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80'
    ],
    oficina: [
      'https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=1400&q=80'
    ],
    pet: [
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1400&q=80',
      'https://images.pexels.com/photos/19145877/pexels-photo-19145877/free-photo-of-a-dog-at-a-groomer.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    clinica: [
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80'
    ],
    academia: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80'
    ],
    moda: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80'
    ],
    floricultura: [
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1400&q=80'
    ],
    moveis: [
      'https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?auto=format&fit=crop&w=1400&q=80'
    ],
    mercado: [
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80'
    ],
    servicos: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    ],
    geral: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80'
    ]
  };

  function getSafeImageUrls(text) {
    return String(text || '')
      .split(/\r?\n/)
      .map(function (u) { return u.trim(); })
      .filter(function (u) { return /^(https?:\/\/|data:image\/)/i.test(u); });
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slugify(text) {
    return String(text || 'loja')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'loja';
  }

  function getInitials(name) {
    var words = String(name || 'L')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .filter(function (w) { return !/^(de|da|do|das|dos|e|&|the|of)$/i.test(w); });
    if (!words.length) return 'L';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function parsePipedLines(text, maxParts) {
    return String(text || '')
      .split(/\r?\n/)
      .map(function (line) { return line.trim(); })
      .filter(Boolean)
      .map(function (line) {
        var parts = line.split('|').map(function (p) { return p.trim(); });
        while (parts.length < maxParts) parts.push('');
        return parts;
      });
  }

  function getDefaultConfig(store) {
    var profileKey = store.profileKey || 'geral';
    var niche = NICHE_DEFAULTS[profileKey] || NICHE_DEFAULTS.geral;
    var defaultMsg = 'Olá, ' + (store.name || '') + '! Encontrei vocês pelo site e gostaria de mais informações.';

    return {
      name: store.name || 'Sua Loja',
      category: store.categoryLabel || (store.analysis && store.analysis.profileLabel) || 'Comércio local',
      city: store.city || '',
      tagline: niche.tagline,
      heroBadgesText: (niche.heroBadges || []).join('\n'),
      about: 'A ' + (store.name || 'nossa loja') + ' atua' + (store.city ? ' em ' + store.city : ' na região') +
        ' oferecendo atendimento direto, transparência e contato rápido pelo WhatsApp. Nosso objetivo é facilitar a vida de quem procura ' +
        ((store.categoryLabel || 'um atendimento de confiança').toLowerCase()) + ' perto de casa. (Texto editável — personalize com a história real da loja.)',
      servicesTitle: niche.servicesTitle,
      servicesLead: niche.servicesLead,
      servicesText: niche.services.join('\n'),
      featuresText: niche.features.join('\n'),
      stepsText: niche.steps.join('\n'),
      faqText: niche.faq.join('\n'),
      ctaText: niche.cta,
      phone: store.phone || '',
      email: store.email || '',
      address: store.address || '',
      openingHours: store.openingHours || '',
      socialUrl: store.socialUrl || '',
      whatsappMessage: defaultMsg,
      themeId: niche.theme || 'emerald',
      imagesText: (NICHE_IMAGES[profileKey] || NICHE_IMAGES.geral).join('\n'),
      showPreviewBanner: true,
      lat: store.lat || null,
      lon: store.lon || null,
      mapsUrl: Analyzer.buildGoogleMapsUrl(store),
      googleSearchUrl: Analyzer.buildGoogleSearchUrl(store)
    };
  }

  function buildOsmEmbedUrl(lat, lon) {
    if (!lat || !lon || isNaN(lat) || isNaN(lon)) return '';
    var d = 0.005;
    var left = (Number(lon) - d).toFixed(5);
    var bottom = (Number(lat) - d).toFixed(5);
    var right = (Number(lon) + d).toFixed(5);
    var top = (Number(lat) + d).toFixed(5);
    return 'https://www.openstreetmap.org/export/embed.html?bbox=' +
      encodeURIComponent(left + ',' + bottom + ',' + right + ',' + top) +
      '&layer=mapnik&marker=' + encodeURIComponent(lat + ',' + lon);
  }

  function waIconSvg(size) {
    var s = size || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.93 11.93 0 0 0 5.8 1.48h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.5-8.4Zm-8.46 18.34h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.71.97.99-3.62-.24-.37a9.9 9.9 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.86-9.91 9.86Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>';
  }

  function buildPreviewHtml(config) {
    var theme = THEMES[config.themeId] || THEMES.emerald;
    var initials = getInitials(config.name);
    var year = new Date().getFullYear();

    var services = parsePipedLines(config.servicesText, 3);
    var features = parsePipedLines(config.featuresText, 2);
    var steps = parsePipedLines(config.stepsText, 2);
    var faq = parsePipedLines(config.faqText, 2);
    var heroBadges = String(config.heroBadgesText || '')
      .split(/\r?\n/)
      .map(function (b) { return b.trim(); })
      .filter(Boolean)
      .slice(0, 4);

    var images = getSafeImageUrls(config.imagesText);
    var heroImageUrl = images[0] || '';
    var aboutImageUrl = images[1] || images[0] || '';
    var galleryImages = images.length > 1 ? images : [];

    var heroBgMedia = heroImageUrl
      ? '<div class="hero-media" aria-hidden="true"><img src="' + escapeHtml(heroImageUrl) + '" alt="" /></div>'
      : '';

    var galleryCardsHtml = galleryImages.map(function (imgUrl, idx) {
      return (
        '<figure class="gal-item">' +
          '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(config.name) + ' — foto ilustrativa ' + (idx + 1) + '" loading="lazy" />' +
        '</figure>'
      );
    }).join('');

    var gallerySectionHtml = galleryImages.length
      ? '<section class="sec sec-alt" id="galeria"><div class="wrap"><div class="sec-head center"><div class="sec-eyebrow">Galeria</div><h2>Conheça o estilo e ambiente</h2><p class="sec-lead">Imagens ilustrativas do segmento — substitua pelas fotos reais de ' + escapeHtml(config.name) + ' quando fechar o projeto.</p></div><div class="gal-grid gal-count-' + Math.min(4, galleryImages.length) + '">' + galleryCardsHtml + '</div></div></section>'
      : '';

    var aboutPhotoHtml = aboutImageUrl
      ? '<div class="about-photo"><img src="' + escapeHtml(aboutImageUrl) + '" alt="' + escapeHtml(config.name) + ' — destaque" loading="lazy" /></div>'
      : '';

    var waUrl = config.phone ? Analyzer.buildWhatsAppUrl(config.phone, config.whatsappMessage) : '';
    var primaryHref = waUrl || '#contato';
    var primaryTarget = waUrl ? ' target="_blank" rel="noopener"' : '';
    var primaryLabel = waUrl ? config.ctaText : 'Ver endereço e contato';
    var embedUrl = buildOsmEmbedUrl(config.lat, config.lon);
    var mapsUrl = config.mapsUrl || (config.address || config.city
      ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([config.name, config.address, config.city].filter(Boolean).join(', '))
      : '');
    var googleUrl = config.googleSearchUrl || ('https://www.google.com/search?q=' + encodeURIComponent([config.name, config.city].filter(Boolean).join(' ')));

    var previewRibbon = config.showPreviewBanner
      ? '<div class="pv-ribbon"><strong>Prévia de site</strong> — modelo com dados reais da loja e <strong>fotos ilustrativas</strong> do ramo (troque pelas fotos reais antes de entregar).</div>'
      : '';

    var topBarParts = [];
    if (config.city) topBarParts.push('<span>📍 ' + escapeHtml(config.city) + '</span>');
    if (config.openingHours) topBarParts.push('<span>🕒 ' + escapeHtml(config.openingHours) + '</span>');
    var topBarRight = config.phone
      ? (waUrl
        ? '<a href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener">' + escapeHtml(config.phone) + '</a>'
        : '<span>' + escapeHtml(config.phone) + '</span>')
      : '<span>Atendimento local</span>';

    var topBarHtml = (topBarParts.length || config.phone)
      ? '<div class="topbar"><div class="wrap topbar-in"><div class="topbar-left">' + topBarParts.join('') + '</div><div class="topbar-right">' + topBarRight + '</div></div></div>'
      : '';

    var heroBadgesHtml = heroBadges.map(function (b) {
      return '<span>✓ ' + escapeHtml(b) + '</span>';
    }).join('');

    var servicesCardsHtml = services.map(function (parts, idx) {
      var title = parts[0];
      var desc = parts[1];
      var price = parts[2];
      var num = String(idx + 1).padStart(2, '0');
      var itemWa = waUrl ? Analyzer.buildWhatsAppUrl(config.phone, 'Olá, ' + config.name + '! Quero saber mais sobre: ' + title) : '';
      return (
        '<article class="sv-card">' +
          '<div class="sv-card-top">' +
            '<span class="sv-num">' + num + '</span>' +
            (price ? '<span class="sv-price">' + escapeHtml(price) + '</span>' : '') +
          '</div>' +
          '<h3>' + escapeHtml(title) + '</h3>' +
          (desc ? '<p>' + escapeHtml(desc) + '</p>' : '') +
          '<div class="sv-card-foot">' +
            (itemWa
              ? '<a class="sv-link" href="' + escapeHtml(itemWa) + '" target="_blank" rel="noopener">Consultar no WhatsApp →</a>'
              : '<a class="sv-link" href="#contato">Ver como falar →</a>') +
          '</div>' +
        '</article>'
      );
    }).join('');

    var featureIcons = ['★', '⚡', '♥', '◎', '✓', '✦'];
    var featuresHtml = features.map(function (parts, idx) {
      return (
        '<div class="ft-card">' +
          '<span class="ft-icon">' + featureIcons[idx % featureIcons.length] + '</span>' +
          '<h3>' + escapeHtml(parts[0]) + '</h3>' +
          (parts[1] ? '<p>' + escapeHtml(parts[1]) + '</p>' : '') +
        '</div>'
      );
    }).join('');

    var stepsHtml = steps.map(function (parts, idx) {
      return (
        '<div class="st-card">' +
          '<span class="st-badge">Passo ' + (idx + 1) + '</span>' +
          '<h3>' + escapeHtml(parts[0]) + '</h3>' +
          (parts[1] ? '<p>' + escapeHtml(parts[1]) + '</p>' : '') +
        '</div>'
      );
    }).join('');

    var faqHtml = faq.map(function (parts, idx) {
      return (
        '<details class="faq-item"' + (idx === 0 ? ' open' : '') + '>' +
          '<summary>' + escapeHtml(parts[0]) + '</summary>' +
          '<p>' + escapeHtml(parts[1] || 'Entre em contato pelo WhatsApp para mais detalhes.') + '</p>' +
        '</details>'
      );
    }).join('');

    var infoItems = [];
    if (config.address) {
      infoItems.push('<div class="ct-item"><small>Endereço</small><strong>' + escapeHtml(config.address) + (config.city ? ' — ' + escapeHtml(config.city) : '') + '</strong></div>');
    } else if (config.city) {
      infoItems.push('<div class="ct-item"><small>Região</small><strong>' + escapeHtml(config.city) + '</strong></div>');
    }
    if (config.openingHours) {
      infoItems.push('<div class="ct-item"><small>Horário de atendimento</small><strong>' + escapeHtml(config.openingHours) + '</strong></div>');
    }
    if (config.phone) {
      infoItems.push('<div class="ct-item"><small>Telefone / WhatsApp</small><strong>' + escapeHtml(config.phone) + '</strong></div>');
    }
    if (config.email) {
      infoItems.push('<div class="ct-item"><small>E-mail</small><a href="mailto:' + escapeHtml(config.email) + '">' + escapeHtml(config.email) + '</a></div>');
    }
    if (config.socialUrl) {
      infoItems.push('<div class="ct-item"><small>Rede social</small><a href="' + escapeHtml(config.socialUrl) + '" target="_blank" rel="noopener">' + escapeHtml(Analyzer.extractHostname(config.socialUrl) || 'Abrir perfil') + ' ↗</a></div>');
    }
    if (!infoItems.length) {
      infoItems.push('<div class="ct-item"><small>Canais de contato</small><strong>Preencha telefone, endereço ou horário na barra lateral da prévia.</strong></div>');
    }

    var mapHtml = embedUrl
      ? '<div class="map-wrap"><iframe title="Mapa de localização" src="' + escapeHtml(embedUrl) + '" loading="lazy"></iframe></div>'
      : '';

    var heroCardRows = [];
    heroCardRows.push('<div><small>Segmento</small><strong>' + escapeHtml(config.category) + '</strong></div>');
    if (config.city) heroCardRows.push('<div><small>Região</small><strong>' + escapeHtml(config.city) + '</strong></div>');
    heroCardRows.push('<div><small>Horário</small><strong>' + escapeHtml(config.openingHours || 'Consulte no WhatsApp') + '</strong></div>');
    heroCardRows.push('<div><small>Contato</small><strong>' + escapeHtml(config.phone || 'Atendimento presencial') + '</strong></div>');

    var footerServices = services.slice(0, 5).map(function (p) {
      return '<li><a href="#servicos">' + escapeHtml(p[0]) + '</a></li>';
    }).join('');

    var waFloat = waUrl
      ? '<a class="wa-float" href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">' + waIconSvg(20) + '<span>WhatsApp</span></a>'
      : '';

    return '<!DOCTYPE html>\n' +
'<html lang="pt-BR">\n' +
'<head>\n' +
'  <meta charset="UTF-8" />\n' +
'  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
'  <title>' + escapeHtml(config.name) + (config.city ? ' — ' + escapeHtml(config.city) : '') + '</title>\n' +
'  <meta name="description" content="' + escapeHtml(config.tagline) + '" />\n' +
'  <link rel="preconnect" href="https://fonts.googleapis.com" />\n' +
'  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n' +
'  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />\n' +
'  <style>\n' +
'    :root {\n' +
'      --primary: ' + theme.primary + ';\n' +
'      --primary-dark: ' + theme.primaryDark + ';\n' +
'      --accent: ' + theme.accent + ';\n' +
'      --soft: ' + theme.soft + ';\n' +
'      --soft-border: ' + theme.softBorder + ';\n' +
'      --top-bg: ' + theme.topBg + ';\n' +
'      --ink: #0f172a;\n' +
'      --ink-2: #334155;\n' +
'      --muted: #64748b;\n' +
'      --line: #e2e8f0;\n' +
'      --bg: #f8fafc;\n' +
'      --shadow-sm: 0 2px 6px rgba(15,23,42,.05);\n' +
'      --shadow-md: 0 12px 32px rgba(15,23,42,.08);\n' +
'      --shadow-lg: 0 24px 60px rgba(15,23,42,.22);\n' +
'    }\n' +
'    * { box-sizing: border-box; }\n' +
'    html { scroll-behavior: smooth; }\n' +
'    body { margin: 0; font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: var(--ink); background: #fff; line-height: 1.55; -webkit-font-smoothing: antialiased; }\n' +
'    a { color: inherit; text-decoration: none; }\n' +
'    h1,h2,h3,h4,p { margin: 0; }\n' +
'    .wrap { max-width: 1120px; margin: 0 auto; padding: 0 22px; }\n' +
'    .pv-ribbon { background: #fef3c7; color: #92400e; text-align: center; font-size: 12px; padding: 7px 14px; border-bottom: 1px solid #fde68a; }\n' +
'    .topbar { background: var(--top-bg); color: rgba(255,255,255,.84); font-size: 12px; }\n' +
'    .topbar-in { min-height: 36px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 5px 0; }\n' +
'    .topbar-left { display: flex; gap: 16px; flex-wrap: wrap; }\n' +
'    .topbar-right a { color: #fff; font-weight: 700; }\n' +
'    .hdr { position: sticky; top: 0; z-index: 30; background: rgba(255,255,255,.94); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }\n' +
'    .hdr-in { min-height: 70px; display: flex; align-items: center; justify-content: space-between; gap: 18px; }\n' +
'    .brand { display: flex; align-items: center; gap: 10px; min-width: 0; }\n' +
'    .monogram { width: 38px; height: 38px; border-radius: 10px; background: var(--primary); color: #fff; font-weight: 800; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px rgba(15,23,42,.15); }\n' +
'    .brand-txt { display: flex; flex-direction: column; line-height: 1.15; min-width: 0; }\n' +
'    .brand-txt strong { font-size: 15.5px; font-weight: 800; letter-spacing: -.02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px; }\n' +
'    .brand-txt small { font-size: 11px; color: var(--muted); font-weight: 600; }\n' +
'    .nav { display: flex; align-items: center; gap: 18px; font-size: 13.5px; font-weight: 600; color: var(--ink-2); }\n' +
'    .nav a:hover { color: var(--primary); }\n' +
'    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 22px; border-radius: 11px; font-weight: 700; font-size: 14px; transition: all .16s ease; cursor: pointer; border: 0; white-space: nowrap; }\n' +
'    .btn-sm { padding: 9px 15px; font-size: 13px; border-radius: 9px; }\n' +
'    .btn-primary { background: var(--primary); color: #fff; box-shadow: 0 8px 20px rgba(15,23,42,.14); }\n' +
'    .btn-primary:hover { background: var(--primary-dark); transform: translateY(-1px); }\n' +
'    .btn-light { background: #fff; color: #0f172a; box-shadow: 0 8px 24px rgba(0,0,0,.18); }\n' +
'    .btn-light:hover { background: #f1f5f9; transform: translateY(-1px); }\n' +
'    .btn-glass { background: rgba(255,255,255,.12); color: #fff; border: 1px solid rgba(255,255,255,.28); }\n' +
'    .btn-glass:hover { background: rgba(255,255,255,.2); }\n' +
'    .btn-outline { background: #fff; color: var(--ink); border: 1px solid #cbd5e1; }\n' +
'    .btn-outline:hover { border-color: var(--primary); color: var(--primary); }\n' +
'    .hero { position: relative; overflow: hidden; background: ' + theme.heroBg + '; color: ' + theme.heroText + '; padding: 66px 0 72px; }\n' +
'    .hero-media { position: absolute; inset: 0; z-index: 0; }\n' +
'    .hero-media img { width: 100%; height: 100%; object-fit: cover; opacity: .28; display: block; }\n' +
'    .hero-media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(120deg, rgba(11,17,32,.78) 0%, rgba(11,17,32,.48) 55%, rgba(11,17,32,.64) 100%); }\n' +
'    .hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(290px, 0.85fr); gap: 36px; align-items: center; }\n' +
'    .gal-grid { display: grid; gap: 16px; grid-template-columns: repeat(4, minmax(0, 1fr)); }\n' +
'    .gal-grid.gal-count-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n' +
'    .gal-grid.gal-count-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n' +
'    .gal-item { margin: 0; border-radius: 16px; overflow: hidden; border: 1px solid var(--line); background: var(--soft); aspect-ratio: 4 / 3; box-shadow: var(--shadow-sm); }\n' +
'    .gal-item img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .3s ease; }\n' +
'    .gal-item:hover img { transform: scale(1.04); }\n' +
'    .about-photo { border-radius: 18px; overflow: hidden; border: 1px solid var(--line); background: var(--soft); aspect-ratio: 16 / 10; box-shadow: var(--shadow-md); margin-bottom: 16px; }\n' +
'    .about-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }\n' +
'    .eyebrow-pill { display: inline-flex; align-items: center; gap: 7px; padding: 6px 13px; border-radius: 999px; font-size: 12px; font-weight: 700; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.24); margin-bottom: 18px; }\n' +
'    .hero h1 { font-size: clamp(32px, 4.8vw, 50px); line-height: 1.09; letter-spacing: -.035em; font-weight: 800; }\n' +
'    .hero-lead { margin: 16px 0 26px; font-size: 16.5px; line-height: 1.6; color: ' + theme.heroMuted + '; max-width: 580px; }\n' +
'    .hero-cta { display: flex; flex-wrap: wrap; gap: 12px; }\n' +
'    .hero-trust { margin-top: 24px; display: flex; flex-wrap: wrap; gap: 10px 18px; font-size: 12.5px; font-weight: 600; color: rgba(255,255,255,.9); }\n' +
'    .hero-card { background: rgba(255,255,255,.97); color: var(--ink); border-radius: 20px; padding: 24px; box-shadow: var(--shadow-lg); border: 1px solid rgba(255,255,255,.6); }\n' +
'    .hc-head { display: flex; align-items: center; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid var(--line); margin-bottom: 16px; }\n' +
'    .hc-head .monogram { width: 46px; height: 46px; font-size: 16px; }\n' +
'    .hc-head strong { display: block; font-size: 15.5px; font-weight: 800; line-height: 1.25; }\n' +
'    .hc-head small { color: var(--primary); font-weight: 700; font-size: 12px; }\n' +
'    .hc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 14px; margin-bottom: 18px; }\n' +
'    .hc-grid small { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--muted); }\n' +
'    .hc-grid strong { display: block; font-size: 13px; color: var(--ink); margin-top: 2px; }\n' +
'    .hc-actions { display: flex; flex-direction: column; gap: 8px; }\n' +
'    .hc-actions .btn { width: 100%; }\n' +
'    .sec { padding: 68px 0; }\n' +
'    .sec-alt { background: var(--bg); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }\n' +
'    .sec-head { max-width: 660px; margin-bottom: 32px; }\n' +
'    .sec-head.center { margin-left: auto; margin-right: auto; text-align: center; }\n' +
'    .sec-eyebrow { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: var(--primary); margin-bottom: 7px; }\n' +
'    .sec h2 { font-size: clamp(25px, 3.2vw, 34px); letter-spacing: -.025em; line-height: 1.18; font-weight: 800; }\n' +
'    .sec-lead { margin-top: 10px; color: var(--muted); font-size: 15px; }\n' +
'    .sv-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }\n' +
'    .sv-card { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 22px; display: flex; flex-direction: column; gap: 10px; box-shadow: var(--shadow-sm); transition: all .16s ease; }\n' +
'    .sv-card:hover { border-color: var(--primary); box-shadow: var(--shadow-md); transform: translateY(-2px); }\n' +
'    .sv-card-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }\n' +
'    .sv-num { font-size: 12px; font-weight: 800; color: var(--primary); background: var(--soft); border: 1px solid var(--soft-border); width: 34px; height: 34px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; }\n' +
'    .sv-price { font-size: 11.5px; font-weight: 700; color: var(--primary-dark); background: var(--soft); padding: 4px 9px; border-radius: 999px; }\n' +
'    .sv-card h3 { font-size: 16.5px; font-weight: 800; line-height: 1.3; }\n' +
'    .sv-card p { font-size: 13.5px; color: var(--muted); line-height: 1.5; }\n' +
'    .sv-card-foot { margin-top: auto; padding-top: 8px; border-top: 1px solid #f1f5f9; }\n' +
'    .sv-link { font-size: 13px; font-weight: 700; color: var(--primary); }\n' +
'    .sv-link:hover { color: var(--primary-dark); text-decoration: underline; }\n' +
'    .ft-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }\n' +
'    .ft-card { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 22px 20px; }\n' +
'    .ft-icon { width: 38px; height: 38px; border-radius: 10px; background: var(--soft); color: var(--primary); font-size: 18px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 12px; font-weight: 700; }\n' +
'    .ft-card h3 { font-size: 15.5px; font-weight: 800; margin-bottom: 6px; }\n' +
'    .ft-card p { font-size: 13px; color: var(--muted); }\n' +
'    .about-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 26px; align-items: stretch; }\n' +
'    .about-copy { display: flex; flex-direction: column; justify-content: center; }\n' +
'    .about-copy p { margin-top: 12px; font-size: 15px; color: var(--ink-2); line-height: 1.65; }\n' +
'    .about-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }\n' +
'    .about-panel { background: var(--soft); border: 1px solid var(--soft-border); border-radius: 18px; padding: 24px; display: flex; flex-direction: column; justify-content: center; gap: 14px; }\n' +
'    .about-panel h3 { font-size: 16px; font-weight: 800; }\n' +
'    .ap-row { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; border-bottom: 1px dashed var(--soft-border); padding-bottom: 9px; }\n' +
'    .ap-row:last-child { border-bottom: 0; padding-bottom: 0; }\n' +
'    .ap-row span { color: var(--muted); }\n' +
'    .ap-row strong { text-align: right; }\n' +
'    .steps-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }\n' +
'    .st-card { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 24px; position: relative; }\n' +
'    .st-badge { display: inline-flex; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; color: var(--primary); background: var(--soft); padding: 4px 10px; border-radius: 999px; margin-bottom: 12px; }\n' +
'    .st-card h3 { font-size: 17px; font-weight: 800; margin-bottom: 6px; }\n' +
'    .st-card p { font-size: 13.5px; color: var(--muted); }\n' +
'    .review-box { margin-top: 28px; background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 22px 24px; display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; }\n' +
'    .review-stars { color: #f59e0b; font-size: 18px; letter-spacing: 2px; margin-bottom: 4px; }\n' +
'    .review-box h3 { font-size: 16px; font-weight: 800; }\n' +
'    .review-box p { font-size: 13px; color: var(--muted); margin-top: 2px; }\n' +
'    .faq-list { max-width: 820px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; }\n' +
'    .faq-item { background: #fff; border: 1px solid var(--line); border-radius: 14px; padding: 0 20px; transition: border-color .15s ease; }\n' +
'    .faq-item[open] { border-color: var(--primary); box-shadow: var(--shadow-sm); }\n' +
'    .faq-item summary { list-style: none; cursor: pointer; padding: 17px 0; font-weight: 700; font-size: 15px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }\n' +
'    .faq-item summary::-webkit-details-marker { display: none; }\n' +
'    .faq-item summary::after { content: "+"; font-size: 20px; color: var(--primary); font-weight: 700; line-height: 1; }\n' +
'    .faq-item[open] summary::after { content: "−"; }\n' +
'    .faq-item p { padding: 0 0 18px; font-size: 14px; color: var(--muted); line-height: 1.6; }\n' +
'    .cta-band { background: ' + theme.heroBg + '; color: #fff; border-radius: 22px; padding: 40px 36px; display: flex; align-items: center; justify-content: space-between; gap: 22px; flex-wrap: wrap; box-shadow: var(--shadow-md); }\n' +
'    .cta-band h2 { font-size: clamp(22px, 3vw, 30px); margin-bottom: 6px; }\n' +
'    .cta-band p { color: ' + theme.heroMuted + '; font-size: 14.5px; max-width: 540px; }\n' +
'    .ct-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 22px; align-items: stretch; }\n' +
'    .ct-card { background: #fff; border: 1px solid var(--line); border-radius: 18px; padding: 26px; display: flex; flex-direction: column; gap: 15px; box-shadow: var(--shadow-sm); }\n' +
'    .ct-item small { display: block; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); margin-bottom: 2px; }\n' +
'    .ct-item strong, .ct-item a { font-size: 14.5px; color: var(--ink); }\n' +
'    .ct-item a { color: var(--primary); font-weight: 700; }\n' +
'    .ct-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 8px; }\n' +
'    .map-wrap { border-radius: 18px; overflow: hidden; border: 1px solid var(--line); min-height: 330px; background: #e2e8f0; box-shadow: var(--shadow-sm); }\n' +
'    .map-wrap iframe { width: 100%; height: 100%; min-height: 330px; border: 0; display: block; }\n' +
'    .ftr { background: #0f172a; color: rgba(241,245,249,.78); padding: 48px 0 24px; margin-top: 24px; }\n' +
'    .ftr-grid { display: grid; grid-template-columns: 1.4fr 0.8fr 1fr 1fr; gap: 28px; padding-bottom: 28px; border-bottom: 1px solid rgba(255,255,255,.1); }\n' +
'    .ftr h4 { color: #fff; font-size: 13px; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 12px; }\n' +
'    .ftr p { font-size: 13px; line-height: 1.6; max-width: 300px; }\n' +
'    .ftr ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px; font-size: 13px; }\n' +
'    .ftr a:hover { color: #fff; }\n' +
'    .ftr-brand { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }\n' +
'    .ftr-brand strong { color: #fff; font-size: 16px; }\n' +
'    .ftr-bottom { padding-top: 18px; font-size: 12px; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; color: rgba(148,163,184,.9); }\n' +
'    .wa-float { position: fixed; right: 18px; bottom: 18px; z-index: 40; display: inline-flex; align-items: center; gap: 8px; background: #16a34a; color: #fff; font-weight: 700; font-size: 13.5px; padding: 12px 18px; border-radius: 999px; box-shadow: 0 12px 28px rgba(22,163,74,.4); transition: transform .15s ease; }\n' +
'    .wa-float:hover { background: #15803d; transform: translateY(-2px); }\n' +
'    @media (max-width: 960px) { .hero-grid, .about-grid, .ct-grid { grid-template-columns: 1fr; } .sv-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .ft-grid, .gal-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .ftr-grid { grid-template-columns: 1fr 1fr; } }\n' +
'    @media (max-width: 680px) { .nav a.hide-sm, .topbar { display: none; } .sv-grid, .ft-grid, .steps-grid, .ftr-grid, .hc-grid, .gal-grid, .gal-grid.gal-count-2, .gal-grid.gal-count-3 { grid-template-columns: 1fr; } .hero { padding: 44px 0 50px; } .sec { padding: 44px 0; } .cta-band { padding: 28px 22px; } .wa-float span { display: none; } .wa-float { padding: 14px; } }\n' +
'  </style>\n' +
'</head>\n' +
'<body>\n' +
'  ' + previewRibbon + '\n' +
'  ' + topBarHtml + '\n' +
'\n' +
'  <header class="hdr">\n' +
'    <div class="wrap hdr-in">\n' +
'      <a href="#inicio" class="brand">\n' +
'        <span class="monogram">' + escapeHtml(initials) + '</span>\n' +
'        <span class="brand-txt">\n' +
'          <strong>' + escapeHtml(config.name) + '</strong>\n' +
'          <small>' + escapeHtml(config.category) + '</small>\n' +
'        </span>\n' +
'      </a>\n' +
'      <nav class="nav">\n' +
'        <a href="#servicos" class="hide-sm">Serviços</a>\n' +
        (galleryImages.length ? '        <a href="#galeria" class="hide-sm">Galeria</a>\n' : '') +
'        <a href="#diferenciais" class="hide-sm">Diferenciais</a>\n' +
'        <a href="#sobre" class="hide-sm">Sobre</a>\n' +
'        <a href="#duvidas" class="hide-sm">Dúvidas</a>\n' +
'        <a href="#contato" class="hide-sm">Contato</a>\n' +
'        <a href="' + escapeHtml(primaryHref) + '"' + primaryTarget + ' class="btn btn-primary btn-sm">' + (waUrl ? waIconSvg(15) + 'WhatsApp' : 'Contato') + '</a>\n' +
'      </nav>\n' +
'    </div>\n' +
'  </header>\n' +
'\n' +
'  <main>\n' +
'    <section class="hero" id="inicio">\n' +
'      ' + heroBgMedia + '\n' +
'      <div class="wrap hero-grid">\n' +
'        <div>\n' +
'          <span class="eyebrow-pill">' + escapeHtml(config.category) + (config.city ? ' · ' + escapeHtml(config.city) : '') + '</span>\n' +
'          <h1>' + escapeHtml(config.name) + '</h1>\n' +
'          <p class="hero-lead">' + escapeHtml(config.tagline) + '</p>\n' +
'          <div class="hero-cta">\n' +
'            <a href="' + escapeHtml(primaryHref) + '"' + primaryTarget + ' class="btn btn-light">' + (waUrl ? waIconSvg(17) : '') + escapeHtml(primaryLabel) + '</a>\n' +
'            <a href="#servicos" class="btn btn-glass">Conhecer serviços</a>\n' +
'          </div>\n' +
'          ' + (heroBadgesHtml ? '<div class="hero-trust">' + heroBadgesHtml + '</div>' : '') + '\n' +
'        </div>\n' +
'\n' +
'        <aside class="hero-card" aria-label="Resumo rápido da loja">\n' +
'          <div class="hc-head">\n' +
'            <span class="monogram">' + escapeHtml(initials) + '</span>\n' +
'            <div>\n' +
'              <strong>' + escapeHtml(config.name) + '</strong>\n' +
'              <small>' + escapeHtml(config.category) + '</small>\n' +
'            </div>\n' +
'          </div>\n' +
'          <div class="hc-grid">' + heroCardRows.join('') + '</div>\n' +
'          <div class="hc-actions">\n' +
'            <a href="' + escapeHtml(primaryHref) + '"' + primaryTarget + ' class="btn btn-primary btn-sm">' + escapeHtml(primaryLabel) + '</a>\n' +
'            ' + (mapsUrl ? '<a href="' + escapeHtml(mapsUrl) + '" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Como chegar (Google Maps)</a>' : '') + '\n' +
'          </div>\n' +
'        </aside>\n' +
'      </div>\n' +
'    </section>\n' +
'\n' +
'    <section class="sec" id="servicos">\n' +
'      <div class="wrap">\n' +
'        <div class="sec-head">\n' +
'          <div class="sec-eyebrow">O que oferecemos</div>\n' +
'          <h2>' + escapeHtml(config.servicesTitle) + '</h2>\n' +
'          <p class="sec-lead">' + escapeHtml(config.servicesLead || 'Confira os destaques e fale diretamente com nossa equipe para mais informações.') + '</p>\n' +
'        </div>\n' +
'        <div class="sv-grid">' + servicesCardsHtml + '</div>\n' +
'      </div>\n' +
'    </section>\n' +
'\n' +
'    ' + gallerySectionHtml + '\n' +
'\n' +
'    ' + (featuresHtml
      ? '<section class="sec sec-alt" id="diferenciais"><div class="wrap"><div class="sec-head center"><div class="sec-eyebrow">Por que escolher</div><h2>Atendimento pensado para facilitar sua vida</h2><p class="sec-lead">Simplicidade, transparência e contato direto com quem atende você.</p></div><div class="ft-grid">' + featuresHtml + '</div></div></section>'
      : '') + '\n' +
'\n' +
'    <section class="sec" id="sobre">\n' +
'      <div class="wrap about-grid">\n' +
'        <div class="about-copy">\n' +
'          <div class="sec-eyebrow">Sobre nós</div>\n' +
'          <h2>Conheça a ' + escapeHtml(config.name) + '</h2>\n' +
'          <p>' + escapeHtml(config.about) + '</p>\n' +
'          <div class="about-actions">\n' +
'            <a href="' + escapeHtml(primaryHref) + '"' + primaryTarget + ' class="btn btn-primary btn-sm">' + escapeHtml(primaryLabel) + '</a>\n' +
'            ' + (config.socialUrl ? '<a href="' + escapeHtml(config.socialUrl) + '" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Ver rede social</a>' : '') + '\n' +
'          </div>\n' +
'        </div>\n' +
'        <div class="about-panel">\n' +
'          ' + aboutPhotoHtml + '\n' +
'          <h3>Informações rápidas</h3>\n' +
'          <div class="ap-row"><span>Segmento</span><strong>' + escapeHtml(config.category) + '</strong></div>\n' +
'          ' + (config.city ? '<div class="ap-row"><span>Cidade</span><strong>' + escapeHtml(config.city) + '</strong></div>' : '') + '\n' +
'          <div class="ap-row"><span>Horário</span><strong>' + escapeHtml(config.openingHours || 'Consulte no Zap') + '</strong></div>\n' +
'          <div class="ap-row"><span>Canal rápido</span><strong>' + escapeHtml(config.phone || 'Presencial') + '</strong></div>\n' +
'        </div>\n' +
'      </div>\n' +
'    </section>\n' +
'\n' +
'    ' + (stepsHtml
      ? '<section class="sec sec-alt" id="como-funciona"><div class="wrap"><div class="sec-head center"><div class="sec-eyebrow">Como funciona</div><h2>Atendimento simples em 3 passos</h2><p class="sec-lead">Sem cadastro complicado ou formulários longos.</p></div><div class="steps-grid">' + stepsHtml + '</div>' +
        '<div class="review-box"><div><div class="review-stars" aria-hidden="true">★★★★★</div><h3>Confira o que os clientes falam no Google</h3><p>Veja avaliações reais, fotos e informações atualizadas de ' + escapeHtml(config.name) + '.</p></div><a href="' + escapeHtml(googleUrl) + '" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Ver avaliações no Google ↗</a></div>' +
        '</div></section>'
      : '') + '\n' +
'\n' +
'    ' + (faqHtml
      ? '<section class="sec" id="duvidas"><div class="wrap"><div class="sec-head center"><div class="sec-eyebrow">Perguntas frequentes</div><h2>Tire suas dúvidas rápidas</h2><p class="sec-lead">As principais informações antes de entrar em contato ou visitar.</p></div><div class="faq-list">' + faqHtml + '</div></div></section>'
      : '') + '\n' +
'\n' +
'    <section class="sec" style="padding-top:10px;padding-bottom:24px">\n' +
'      <div class="wrap">\n' +
'        <div class="cta-band">\n' +
'          <div>\n' +
'            <h2>Pronto para falar com a ' + escapeHtml(config.name) + '?</h2>\n' +
'            <p>Clique no botão ao lado para tirar dúvidas, consultar valores ou agendar seu atendimento com praticidade.</p>\n' +
'          </div>\n' +
'          <a href="' + escapeHtml(primaryHref) + '"' + primaryTarget + ' class="btn btn-light">' + (waUrl ? waIconSvg(17) : '') + escapeHtml(primaryLabel) + '</a>\n' +
'        </div>\n' +
'      </div>\n' +
'    </section>\n' +
'\n' +
'    <section class="sec" id="contato">\n' +
'      <div class="wrap">\n' +
'        <div class="sec-head">\n' +
'          <div class="sec-eyebrow">Localização & Contato</div>\n' +
'          <h2>Onde estamos</h2>\n' +
'          <p class="sec-lead">Faça uma visita ou fale diretamente com a equipe pelos canais abaixo.</p>\n' +
'        </div>\n' +
'        <div class="' + (embedUrl ? 'ct-grid' : '') + '">\n' +
'          <div class="ct-card">\n' +
'            ' + infoItems.join('\n            ') + '\n' +
'            <div class="ct-actions">\n' +
'              ' + (waUrl ? '<a class="btn btn-primary btn-sm" href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener">' + waIconSvg(15) + 'Chamar no WhatsApp</a>' : '') + '\n' +
'              ' + (mapsUrl ? '<a class="btn btn-outline btn-sm" href="' + escapeHtml(mapsUrl) + '" target="_blank" rel="noopener">Abrir rota no Maps</a>' : '') + '\n' +
'            </div>\n' +
'          </div>\n' +
'          ' + mapHtml + '\n' +
'        </div>\n' +
'      </div>\n' +
'    </section>\n' +
'  </main>\n' +
'\n' +
'  <footer class="ftr">\n' +
'    <div class="wrap">\n' +
'      <div class="ftr-grid">\n' +
'        <div>\n' +
'          <div class="ftr-brand"><span class="monogram">' + escapeHtml(initials) + '</span><strong>' + escapeHtml(config.name) + '</strong></div>\n' +
'          <p>' + escapeHtml(config.tagline) + '</p>\n' +
'        </div>\n' +
'        <div>\n' +
'          <h4>Navegação</h4>\n' +
'          <ul>\n' +
'            <li><a href="#inicio">Início</a></li>\n' +
'            <li><a href="#servicos">Serviços</a></li>\n' +
'            <li><a href="#sobre">Sobre nós</a></li>\n' +
'            <li><a href="#duvidas">Perguntas frequentes</a></li>\n' +
'            <li><a href="#contato">Localização e contato</a></li>\n' +
'          </ul>\n' +
'        </div>\n' +
'        <div>\n' +
'          <h4>Destaques</h4>\n' +
'          <ul>' + footerServices + '</ul>\n' +
'        </div>\n' +
'        <div>\n' +
'          <h4>Contato</h4>\n' +
'          <ul>\n' +
'            ' + (config.phone ? '<li>' + escapeHtml(config.phone) + '</li>' : '') + '\n' +
'            ' + (config.openingHours ? '<li>' + escapeHtml(config.openingHours) + '</li>' : '') + '\n' +
'            ' + (config.address ? '<li>' + escapeHtml(config.address) + '</li>' : '') + '\n' +
'            ' + (config.city ? '<li>' + escapeHtml(config.city) + '</li>' : '') + '\n' +
'            ' + (mapsUrl ? '<li><a href="' + escapeHtml(mapsUrl) + '" target="_blank" rel="noopener">Abrir no Google Maps ↗</a></li>' : '') + '\n' +
'          </ul>\n' +
'        </div>\n' +
'      </div>\n' +
'      <div class="ftr-bottom">\n' +
'        <span>© ' + year + ' ' + escapeHtml(config.name) + '. Todos os direitos reservados.</span>\n' +
'        <span>' + escapeHtml(config.category) + (config.city ? ' · ' + escapeHtml(config.city) : '') + '</span>\n' +
'      </div>\n' +
'    </div>\n' +
'  </footer>\n' +
'\n' +
'  ' + waFloat + '\n' +
'</body>\n' +
'</html>';
  }

  global.VitrineScout = global.VitrineScout || {};
  global.VitrineScout.Preview = {
    THEMES: THEMES,
    slugify: slugify,
    getDefaultConfig: getDefaultConfig,
    buildPreviewHtml: buildPreviewHtml
  };
})(window);
