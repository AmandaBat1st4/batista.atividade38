import cookieGourmetImg from '../assets/images/cookie-gourmet.jpg';
import cookiePistacheImg from '../assets/images/cookie-pistache.jpg';
import cookieCafeImg from '../assets/images/cookie-cafe.jpg';
import cookieNutellaImg from '../assets/images/cookie-nutella.jpg';
import kitDegustacaoImg from '../assets/images/kit-degustacao.jpg';
import cookieBrancoNozesImg from '../assets/images/cookie-chocolate-branco-nozes.jpg';

export const CATEGORIES = [
  'Todos',
  'Clássicos',
  'Recheados',
  'Especiais',
  'Kits',
];

export const PRODUCTS = [
  {
    id: 'cookie-especial-gourmet',
    slug: 'cookie-especial-gourmet',
    name: 'Cookie Especial Gourmet',
    category: 'Clássicos',
    price: 39.9,
    featured: true,
    badge: 'Mais vendido',
    shortDescription:
      'Massa amanteigada de baunilha de Madagascar com gotas de chocolate belga ao leite, meio amargo e flor de sal.',
    fullDescription:
      'Nossa receita assinatura de inspiração nova-iorquina: bordas levemente crocantes e douradas que protegem um interior macio, úmido e repleto de pedaços generosos de chocolate belga 54% e ao leite. Finalizado manualmente com cristais delicados de flor de sal para equilibrar o dulçor e realçar as notas caramelizadas da manteiga noisette.',
    image: cookieGourmetImg,
    weight: '160g (unidade individual)',
    origin: 'Produção Artesanal — São Paulo, SP · Cacau Belga',
    bakingNotes: 'Assado diariamente em pequenos lotes',
    characteristics: [
      'Massa com manteiga noisette e fava de baunilha natural',
      'Dupla seleção de chocolate belga (ao leite e 54% cacau)',
      'Finalização artesanal com flor de sal marinha',
      'Textura crocante por fora e macia por dentro',
      'Ideal para aquecer 15 segundos antes de servir',
    ],
    allergens: 'Contém glúten, leite e ovos. Pode conter traços de oleaginosas.',
    searchTags: ['gourmet', 'chocolate', 'classico', 'flor de sal'],
  },
  {
    id: 'cookie-premium-pistache',
    slug: 'cookie-premium-pistache',
    name: 'Cookie Premium Pistache',
    category: 'Especiais',
    price: 49.9,
    featured: true,
    badge: 'Edição Premium',
    shortDescription:
      'Cookie dourado recheado com creme sedoso de pistache tostado e cobertura de pistaches crocantes.',
    fullDescription:
      'Elaborado para os apaixonados por confeitaria refinada, o Cookie Premium Pistache combina uma massa delicada de manteiga francesa com um coração cremoso de pasta pura de pistache selecionado. Na superfície, pedaços de pistache levemente tostados criam um contraste irresistível entre cremosidade e crocância.',
    image: cookiePistacheImg,
    weight: '170g (unidade individual)',
    origin: 'Pistaches Mediterrâneos · Produção Própria',
    bakingNotes: 'Recheio artesanal de pasta 100% pistache',
    characteristics: [
      'Recheio abundante de creme aveludado de pistache',
      'Cobertura com pistaches tostados e picados na hora',
      'Equilíbrio sutil entre doce suave e sabor amendoado',
      'Sem aromatizantes ou corantes artificiais',
      'Embalagem individual selada para manter o frescor',
    ],
    allergens: 'Contém glúten, leite, ovos e pistache.',
    searchTags: ['pistache', 'premium', 'creme', 'especial'],
  },
  {
    id: 'cookie-intenso-cafe',
    slug: 'cookie-intenso-cafe',
    name: 'Cookie Intenso Café',
    category: 'Especiais',
    price: 34.9,
    featured: false,
    badge: 'Notas de Espresso',
    shortDescription:
      'Massa escura de cacau black com café arábica especial e centro cremoso de ganache de espresso.',
    fullDescription:
      'Uma homenagem às cafeterias autorais: preparamos este cookie com extração concentrada de grãos 100% Arábica de torra média-escura e cacau alcalino nobre. O centro recebe uma ganache brilhante de espresso com chocolate amargo, entregando um sabor profundo, aromático e zero enjoativo.',
    image: cookieCafeImg,
    weight: '155g (unidade individual)',
    origin: 'Grãos Arábica do Sul de Minas · Cacau 70%',
    bakingNotes: 'Extração fresca de café especial na massa',
    characteristics: [
      'Infusão direta de café especial moído na hora',
      'Cacau intenso 70% com amargor elegante',
      'Centro cremoso de ganache de espresso',
      'Harmoniza perfeitamente com cappuccino ou leite gelado',
      'Baixo teor de açúcar residual',
    ],
    allergens: 'Contém glúten, leite e ovos. Contém cafeína natural.',
    searchTags: ['cafe', 'espresso', 'cacau', 'intenso'],
  },
  {
    id: 'cookie-especial-nutella',
    slug: 'cookie-especial-nutella',
    name: 'Cookie Especial Nutella',
    category: 'Recheados',
    price: 54.9,
    featured: true,
    badge: 'Favorito da Casa',
    shortDescription:
      'Massa amanteigada recheada com creme de avelã Nutella original e pedaços de avelãs tostadas.',
    fullDescription:
      'Indulgência elevada ao máximo. Nosso Cookie Especial Nutella guarda em seu interior uma generosa porção congelada e assada no ponto exato de creme de avelã Nutella, garantindo um recheio cremoso que derrete ao partir o cookie. AVELÃS inteiras tostadas no forno completam a experiência com aroma marcante.',
    image: cookieNutellaImg,
    weight: '185g (unidade individual)',
    origin: 'Produção Artesanal Cookie House · Avelãs Torradas',
    bakingNotes: 'Recheio duplo com creme de avelã genuíno',
    characteristics: [
      'Recheio super cremoso de creme de avelã Nutella',
      'Avelãs tostadas manualmente para crocância extra',
      'Massa tradicional dourada com toque de açúcar mascavo',
      'Peso robusto de 185g por unidade',
      'Perfeito para compartilhar ou transformar sua sobremesa',
    ],
    allergens: 'Contém glúten, leite, ovos, soja e avelãs.',
    searchTags: ['nutella', 'avela', 'recheado', 'especial', 'especuak'],
  },
  {
    id: 'kit-degustacao-de-cookie',
    slug: 'kit-degustacao-de-cookie',
    name: 'Kit Degustação de Cookie',
    category: 'Kits',
    price: 79.9,
    featured: true,
    badge: 'Ideal para Presente',
    shortDescription:
      'Caixa presenteável sofisticada com 6 sabores selecionados da Cookie House para provar ou presentear.',
    fullDescription:
      'A experiência completa da Cookie House em uma caixa rígida elegante com papel manteiga personalizado. O Kit Degustação reúne 6 cookies artesanais em tamanho especial de degustação (90g cada): Especial Gourmet, Premium Pistache, Intenso Café, Especial Nutella, Chocolate Branco e Nozes, e Duplo Cacau.',
    image: kitDegustacaoImg,
    weight: '540g (6 unidades de 90g)',
    origin: 'Curadoria Exclusiva Cookie House — São Paulo, SP',
    bakingNotes: 'Acompanha cartão de instruções de aquecimento',
    characteristics: [
      'Seleção completa com 6 sabores distintos da casa',
      'Caixa rígida minimalista pronta para presentear',
      'Opção de incluir mensagem personalizada no pedido',
      'Assados no mesmo dia do envio ou retirada',
      'Excelente custo-benefício para conhecer todo o cardápio',
    ],
    allergens: 'Contém glúten, leite, ovos, soja e oleaginosas variadas.',
    searchTags: ['kit', 'degustacao', 'caixa', 'presente', 'combo'],
  },
  {
    id: 'cookie-especial-chocolate-branco-e-nozes',
    slug: 'cookie-especial-chocolate-branco-e-nozes',
    name: 'Cookie Especial Chocolate Branco e Nozes',
    category: 'Recheados',
    price: 44.9,
    featured: false,
    badge: 'Toque Caramelizado',
    shortDescription:
      'Blocos de chocolate branco caramelizado com nozes pecan tostadas em massa perfumada de caramelo.',
    fullDescription:
      'Um contraste sofisticado de sabores e texturas: pedaços generosos de chocolate branco de alta qualidade que caramelizam suavemente nas bordas do forno, unidos a nozes crocantes selecionadas e tostadas em baixa temperatura. A massa leva açúcar mascavo escuro para entregar notas naturais de toffee.',
    image: cookieBrancoNozesImg,
    weight: '165g (unidade individual)',
    origin: 'Nozes Selecionadas · Chocolate Branco Nobre',
    bakingNotes: 'Chocolate branco caramelizado lentamente no forno',
    characteristics: [
      'Blocos de chocolate branco nobre de manteiga de cacau pura',
      'Nozes selecionadas e levemente salgadas para equilíbrio',
      'Massa aromática com açúcar mascavo e toque de caramelo',
      'Textura amanteigada e desmancha na boca',
      'Combina especialmente com chás pretos e cafés filtrados',
    ],
    allergens: 'Contém glúten, leite, ovos e nozes.',
    searchTags: ['chocolate branco', 'nozes', 'caramelo', 'especial'],
  },
];

export const STORE_FEATURES = [
  {
    id: 'ingredientes',
    title: 'Ingredientes Nobres',
    description:
      'Chocolate belga genuíno, manteiga extra de primeira linha, favas de baunilha e oleaginosas selecionadas.',
    icon: 'award',
  },
  {
    id: 'fornada',
    title: 'Fornada Diária',
    description:
      'Assamos em pequenos lotes ao longo do dia para que cada cookie chegue macio por dentro e crocante por fora.',
    icon: 'flame',
  },
  {
    id: 'recheios',
    title: 'Recheios Generosos',
    description:
      'Corações cremosos preparados artesanalmente na nossa cozinha, sem conservantes ou atalhos industriais.',
    icon: 'sparkles',
  },
  {
    id: 'presente',
    title: 'Embalagem Sofisticada',
    description:
      'Caixas e selagens térmicas pensadas para preservar aroma, textura e encantar quem recebe.',
    icon: 'gift',
  },
];
