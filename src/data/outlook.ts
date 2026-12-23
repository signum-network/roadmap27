import type { Area, L } from '../i18n'

/** building: code or a specification is public. planned: on the plan. early: first thoughts only. */
export type Status = 'building' | 'planned' | 'early'
export type Stage = 'q1' | 'q2' | 'later'

export interface OutlookItem {
  id: string
  stage: Stage
  /** Shown on the card when it is more precise than the column. */
  when?: L
  version?: '4.0' | '5.0'
  /** On the map: draw on the border to the previous column. */
  early?: boolean
  status: Status
  area: Area
  title: L
  text: L
  /** Ids of the challenges in events.ts this would help with. */
  addresses?: string[]
  source?: { label: string; url: string }
}

const issue = (n: number) => `https://github.com/signum-network/signum-node/issues/${n}`

export const STAGES: { id: Stage; short: L; title: L; text: L }[] = [
  {
    id: 'q1',
    short: { de: 'Q1', en: 'Q1', 'pt-BR': 'Q1', ru: 'Q1', uk: 'Q1', fr: 'Q1', es: 'Q1' },
    title: { de: 'Q1 2027', en: 'Q1 2027', 'pt-BR': 'Q1 2027', ru: 'Q1 2027', uk: 'Q1 2027', fr: 'Q1 2027', es: 'Q1 2027' },
    text: {
      de: 'NFTs, mehr Nodes, dann neue Web-UI und Smart Contracts.',
      en: 'NFTs, more nodes, then the new web UI and smart contracts.',
      'pt-BR': 'NFTs, mais nodes e depois a nova interface web e os smart contracts.',
      ru: 'NFT, больше нод, затем новый веб-интерфейс и смарт-контракты.',
      uk: 'NFT, більше нод, потім новий вебінтерфейс і смартконтракти.',
      fr: 'NFT, plus de nœuds, puis la nouvelle interface web et les smart contracts.',
      es: 'NFT, más nodos y después la nueva interfaz web y los smart contracts.',
    },
  },
  {
    id: 'q2',
    short: { de: 'Q2', en: 'Q2', 'pt-BR': 'Q2', ru: 'Q2', uk: 'Q2', fr: 'Q2', es: 'Q2' },
    title: { de: 'Q2 2027', en: 'Q2 2027', 'pt-BR': 'Q2 2027', ru: 'Q2 2027', uk: 'Q2 2027', fr: 'Q2 2027', es: 'Q2 2027' },
    text: {
      de: 'KI-Anbindung und dezentraler Handel.',
      en: 'AI integration and decentralised trading.',
      'pt-BR': 'Integração com IA e negociação descentralizada.',
      ru: 'Интеграция с ИИ и децентрализованная торговля.',
      uk: 'Інтеграція зі ШІ та децентралізована торгівля.',
      fr: 'Intégration de l’IA et échanges décentralisés.',
      es: 'Integración con IA y comercio descentralizado.',
    },
  },
  {
    id: 'later',
    short: { de: 'offen', en: 'open', 'pt-BR': 'aberto', ru: 'открыто', uk: 'відкрито', fr: 'ouvert', es: 'abierto' },
    title: { de: 'Noch ohne Termin', en: 'No date yet', 'pt-BR': 'Ainda sem data', ru: 'Пока без даты', uk: 'Поки без дати', fr: 'Pas encore de date', es: 'Aún sin fecha' },
    text: {
      de: 'Auf dem Plan, aber zeitlich offen.',
      en: 'On the plan, timing still open.',
      'pt-BR': 'No plano, mas ainda sem prazo definido.',
      ru: 'В плане, но сроки пока не определены.',
      uk: 'У плані, але терміни ще не визначені.',
      fr: 'Au programme, calendrier encore ouvert.',
      es: 'En el plan, pero aún sin fecha definida.',
    },
  },
]

export const OUTLOOK: OutlookItem[] = [
  {
    id: 'o-mobile-nft', stage: 'q1', status: 'planned', area: 'nft',
    when: { de: 'Anfang Q1', en: 'early Q1', 'pt-BR': 'início do Q1', ru: 'начало Q1', uk: 'початок Q1', fr: 'début du Q1', es: 'principios del Q1' },
    title: {
      de: 'NFTs in der Mobile Wallet',
      en: 'NFTs in the mobile wallet',
      'pt-BR': 'NFTs na carteira móvel',
      ru: 'NFT в мобильном кошельке',
      uk: 'NFT у мобільному гаманці',
      fr: 'NFT dans le portefeuille mobile',
      es: 'NFT en la billetera móvil',
    },
    text: {
      de: 'Neue Funktionen bringen NFTs direkt aufs Handy.',
      en: 'New features bring NFTs straight to your phone.',
      'pt-BR': 'Novas funções levam os NFTs direto para o seu celular.',
      ru: 'Новые функции переносят NFT прямо в ваш телефон.',
      uk: 'Нові функції переносять NFT прямо у ваш телефон.',
      fr: 'De nouvelles fonctions amènent les NFT directement sur votre téléphone.',
      es: 'Nuevas funciones llevan los NFT directamente a tu teléfono.',
    },
    source: { label: 'signum-mobile-wallet', url: 'https://github.com/signum-network/signum-mobile-wallet' },
  },
  {
    id: 'o-nodes', stage: 'q1', status: 'planned', area: 'network',
    title: {
      de: 'Stärkere Infrastruktur',
      en: 'Stronger infrastructure',
      'pt-BR': 'Infraestrutura mais forte',
      ru: 'Более сильная инфраструктура',
      uk: 'Сильніша інфраструктура',
      fr: 'Infrastructure renforcée',
      es: 'Infraestructura más sólida',
    },
    text: {
      de: 'Mehr Nodes machen das Netzwerk robuster und besser erreichbar.',
      en: 'More nodes make the network more robust and easier to reach.',
      'pt-BR': 'Mais nodes tornam a rede mais robusta e mais fácil de acessar.',
      ru: 'Больше нод делают сеть надёжнее и доступнее.',
      uk: 'Більше нод роблять мережу надійнішою та доступнішою.',
      fr: 'Plus de nœuds rendent le réseau plus robuste et plus facile à joindre.',
      es: 'Más nodos hacen la red más robusta y más fácil de alcanzar.',
    },
  },
  {
    id: 'o-web-ui', stage: 'q1', version: '4.0', status: 'building', area: 'node',
    when: { de: 'Ende Q1', en: 'end of Q1', 'pt-BR': 'final do Q1', ru: 'конец Q1', uk: 'кінець Q1', fr: 'fin du Q1', es: 'finales del Q1' },
    title: {
      de: 'Komplett neue Web-UI',
      en: 'Completely new web UI',
      'pt-BR': 'Interface web totalmente nova',
      ru: 'Полностью новый веб-интерфейс',
      uk: 'Повністю новий вебінтерфейс',
      fr: 'Interface web entièrement nouvelle',
      es: 'Interfaz web completamente nueva',
    },
    text: {
      de: 'Dashboard, Netzwerk, Blöcke und Konten direkt aus der eigenen Node. Die Wallet ist im Menü schon als „bald“ vorgemerkt.',
      en: 'Dashboard, network, blocks and accounts straight from your own node. The wallet is already marked "soon" in the menu.',
      'pt-BR': 'Painel, rede, blocos e contas direto do seu próprio node. A carteira já aparece no menu como "em breve".',
      ru: 'Панель, сеть, блоки и аккаунты прямо с вашей собственной ноды. Кошелёк в меню уже отмечен как «скоро».',
      uk: 'Панель, мережа, блоки й акаунти прямо з вашої власної ноди. Гаманець у меню вже позначено як «незабаром».',
      fr: 'Tableau de bord, réseau, blocs et comptes directement depuis votre propre nœud. Le portefeuille est déjà marqué « bientôt » dans le menu.',
      es: 'Panel, red, bloques y cuentas directamente desde tu propio nodo. La billetera ya aparece en el menú como "pronto".',
    },
    source: { label: 'feat/new-web-ui', url: 'https://github.com/signum-network/signum-node/tree/feat/new-web-ui' },
  },
  {
    id: 'o-engine', stage: 'q1', version: '4.0', status: 'building', area: 'contracts',
    when: { de: 'Ende Q1', en: 'end of Q1', 'pt-BR': 'final do Q1', ru: 'конец Q1', uk: 'кінець Q1', fr: 'fin du Q1', es: 'finales del Q1' },
    title: {
      de: 'Smart Contract Engine massiv erweitert',
      en: 'Massively extended smart contract engine',
      'pt-BR': 'Motor de smart contracts amplamente expandido',
      ru: 'Значительно расширенный движок смарт-контрактов',
      uk: 'Значно розширений рушій смартконтрактів',
      fr: 'Moteur de smart contracts largement étendu',
      es: 'Motor de smart contracts ampliamente extendido',
    },
    text: {
      de: 'Eine Reihe von SIPs macht Contracts größer, sicherer und selbstständiger. Die Entwürfe sind öffentlich und stehen unten im Detail.',
      en: 'A series of SIPs makes contracts larger, safer and more autonomous. The drafts are public and shown in detail below.',
      'pt-BR': 'Uma série de SIPs torna os contratos maiores, mais seguros e mais autônomos. Os rascunhos são públicos e aparecem em detalhe abaixo.',
      ru: 'Серия SIP делает контракты больше, безопаснее и автономнее. Черновики открыты и подробно описаны ниже.',
      uk: 'Низка SIP робить контракти більшими, безпечнішими та автономнішими. Чернетки відкриті й детально описані нижче.',
      fr: 'Une série de SIP rend les contrats plus grands, plus sûrs et plus autonomes. Les brouillons sont publics et détaillés ci-dessous.',
      es: 'Una serie de SIP hace los contratos más grandes, más seguros y más autónomos. Los borradores son públicos y se detallan abajo.',
    },
    addresses: ['contract-limits'],
    source: { label: 'signum-network/SIPs', url: 'https://github.com/signum-network/SIPs' },
  },
  {
    id: 'o-mcp', stage: 'q2', version: '4.0', early: true, status: 'planned', area: 'dev',
    when: { de: 'Q1/Q2', en: 'Q1/Q2', 'pt-BR': 'Q1/Q2', ru: 'Q1/Q2', uk: 'Q1/Q2', fr: 'Q1/Q2', es: 'Q1/Q2' },
    title: {
      de: 'MCP für KI-Assistenten',
      en: 'MCP for AI assistants',
      'pt-BR': 'MCP para assistentes de IA',
      ru: 'MCP для ИИ-ассистентов',
      uk: 'MCP для ШІ-асистентів',
      fr: 'MCP pour les assistants IA',
      es: 'MCP para asistentes de IA',
    },
    text: {
      de: 'Über das Model Context Protocol können KI-Assistenten direkt mit Signum arbeiten.',
      en: 'Through the Model Context Protocol, AI assistants can work with Signum directly.',
      'pt-BR': 'Com o Model Context Protocol, assistentes de IA podem trabalhar diretamente com o Signum.',
      ru: 'Через Model Context Protocol ИИ-ассистенты смогут работать с Signum напрямую.',
      uk: 'Через Model Context Protocol ШІ-асистенти зможуть працювати із Signum напряму.',
      fr: 'Grâce au Model Context Protocol, les assistants IA peuvent travailler directement avec Signum.',
      es: 'A través del Model Context Protocol, los asistentes de IA pueden trabajar directamente con Signum.',
    },
  },
  {
    id: 'o-dex', stage: 'q2', status: 'planned', area: 'network',
    title: { de: 'DEX', en: 'DEX', 'pt-BR': 'DEX', ru: 'DEX', uk: 'DEX', fr: 'DEX', es: 'DEX' },
    text: {
      de: 'Eine dezentrale Börse macht den Handel unabhängiger von zentralen Anbietern.',
      en: 'A decentralised exchange makes trading less dependent on central providers.',
      'pt-BR': 'Uma exchange descentralizada torna a negociação menos dependente de provedores centrais.',
      ru: 'Децентрализованная биржа делает торговлю менее зависимой от централизованных площадок.',
      uk: 'Децентралізована біржа робить торгівлю менш залежною від централізованих майданчиків.',
      fr: 'Une plateforme d’échange décentralisée rend les échanges moins dépendants des acteurs centralisés.',
      es: 'Un exchange descentralizado hace que el comercio dependa menos de proveedores centralizados.',
    },
    addresses: ['bitmart'],
  },
  {
    id: 'o-xt-nft', stage: 'later', status: 'planned', area: 'nft',
    title: {
      de: 'NFTs in der XT Wallet',
      en: 'NFTs in the XT wallet',
      'pt-BR': 'NFTs na carteira XT',
      ru: 'NFT в кошельке XT',
      uk: 'NFT у гаманці XT',
      fr: 'NFT dans le portefeuille XT',
      es: 'NFT en la billetera XT',
    },
    text: {
      de: 'Auch die Browser-Wallet soll NFTs unterstützen.',
      en: 'The browser wallet is set to support NFTs too.',
      'pt-BR': 'A carteira de navegador também deve passar a suportar NFTs.',
      ru: 'Браузерный кошелёк тоже должен получить поддержку NFT.',
      uk: 'Браузерний гаманець теж має отримати підтримку NFT.',
      fr: 'Le portefeuille pour navigateur doit lui aussi prendre en charge les NFT.',
      es: 'La billetera del navegador también dará soporte a los NFT.',
    },
    source: { label: 'signum-xt-wallet', url: 'https://github.com/signum-network/signum-xt-wallet' },
  },
  {
    id: 'o-explorer', stage: 'later', status: 'planned', area: 'dev',
    title: {
      de: 'Verbesserter Explorer',
      en: 'Improved explorer',
      'pt-BR': 'Explorer aprimorado',
      ru: 'Улучшенный обозреватель',
      uk: 'Покращений оглядач',
      fr: 'Explorateur amélioré',
      es: 'Explorador mejorado',
    },
    text: {
      de: 'Der Explorer wird überarbeitet, vielleicht mit KI-Unterstützung.',
      en: 'The explorer gets an overhaul, perhaps with AI support.',
      'pt-BR': 'O explorer será reformulado, talvez com apoio de IA.',
      ru: 'Обозреватель будет переработан, возможно, с поддержкой ИИ.',
      uk: 'Оглядач буде перероблено, можливо, з підтримкою ШІ.',
      fr: 'L’explorateur sera remanié, peut-être avec l’aide de l’IA.',
      es: 'El explorador se renovará, quizá con apoyo de IA.',
    },
    source: { label: 'signum-explorer', url: 'https://github.com/signum-network/signum-explorer' },
  },
  {
    id: 'o-pqc', stage: 'later', version: '5.0', status: 'early', area: 'security',
    title: {
      de: 'Post-Quantum-Kryptografie',
      en: 'Post-quantum cryptography',
      'pt-BR': 'Criptografia pós-quântica',
      ru: 'Постквантовая криптография',
      uk: 'Постквантова криптографія',
      fr: 'Cryptographie post-quantique',
      es: 'Criptografía poscuántica',
    },
    text: {
      de: 'Erste Planungen, wie Signum Konten und Signaturen gegen künftige Quantencomputer schützt.',
      en: 'First plans for protecting Signum accounts and signatures against future quantum computers.',
      'pt-BR': 'Primeiros planos para proteger contas e assinaturas do Signum contra futuros computadores quânticos.',
      ru: 'Первые планы по защите аккаунтов и подписей Signum от будущих квантовых компьютеров.',
      uk: 'Перші плани щодо захисту акаунтів і підписів Signum від майбутніх квантових комп’ютерів.',
      fr: 'Premières réflexions pour protéger les comptes et signatures Signum contre les futurs ordinateurs quantiques.',
      es: 'Primeros planes para proteger las cuentas y firmas de Signum frente a futuros ordenadores cuánticos.',
    },
  },
]

export interface Sip { n: number; title: L; text: L; url: string }

/** The drafts that say they need a new fork height. */
export const FORK_SIPS: Sip[] = [
  {
    n: 53, url: issue(1059),
    title: {
      de: 'Transaktionen bündeln',
      en: 'Transaction bundling',
      'pt-BR': 'Agrupamento de transações',
      ru: 'Пакетирование транзакций',
      uk: 'Пакетування транзакцій',
      fr: 'Regroupement des transactions',
      es: 'Agrupación de transacciones',
    },
    text: {
      de: 'Contracts steuern selbst, wie ihre Zahlungen und Nachrichten zusammengefasst werden. Lange Nachrichten gehen nicht mehr verloren.',
      en: 'Contracts decide how their payments and messages are bundled. Long messages are no longer lost.',
      'pt-BR': 'Os contratos decidem como seus pagamentos e mensagens são agrupados. Mensagens longas não se perdem mais.',
      ru: 'Контракты сами решают, как объединять их платежи и сообщения. Длинные сообщения больше не теряются.',
      uk: 'Контракти самі вирішують, як об’єднувати їхні платежі та повідомлення. Довгі повідомлення більше не губляться.',
      fr: 'Les contrats décident eux-mêmes comment regrouper leurs paiements et messages. Les longs messages ne sont plus perdus.',
      es: 'Los contratos deciden cómo se agrupan sus pagos y mensajes. Los mensajes largos ya no se pierden.',
    },
  },
  {
    n: 54, url: issue(1060),
    title: {
      de: 'Map-Einträge löschen',
      en: 'Delete map entries',
      'pt-BR': 'Excluir entradas do map',
      ru: 'Удаление записей map',
      uk: 'Видалення записів map',
      fr: 'Supprimer des entrées de map',
      es: 'Borrar entradas del map',
    },
    text: {
      de: 'Contracts räumen Daten auf, die sie nicht mehr brauchen, und halten die Datenbank der Nodes klein.',
      en: 'Contracts clean up data they no longer need and keep the node database small.',
      'pt-BR': 'Os contratos limpam dados de que não precisam mais e mantêm pequeno o banco de dados dos nodes.',
      ru: 'Контракты удаляют ненужные данные и сохраняют базу данных нод компактной.',
      uk: 'Контракти видаляють непотрібні дані й зберігають базу даних нод компактною.',
      fr: 'Les contrats suppriment les données dont ils n’ont plus besoin et gardent la base de données des nœuds légère.',
      es: 'Los contratos limpian los datos que ya no necesitan y mantienen pequeña la base de datos de los nodos.',
    },
  },
  {
    n: 55, url: issue(1061),
    title: {
      de: 'Größere Contracts',
      en: 'Larger contracts',
      'pt-BR': 'Contratos maiores',
      ru: 'Более крупные контракты',
      uk: 'Більші контракти',
      fr: 'Contrats plus grands',
      es: 'Contratos más grandes',
    },
    text: {
      de: '127 statt 40 Code-Seiten, 32 statt 10 Datenseiten und 16 statt 10 Stack-Seiten. Platz für DeFi und Spiele.',
      en: '127 instead of 40 code pages, 32 instead of 10 data pages and 16 instead of 10 stack pages. Room for DeFi and games.',
      'pt-BR': '127 em vez de 40 páginas de código, 32 em vez de 10 páginas de dados e 16 em vez de 10 páginas de stack. Espaço para DeFi e jogos.',
      ru: '127 страниц кода вместо 40, 32 страницы данных вместо 10 и 16 страниц стека вместо 10. Место для DeFi и игр.',
      uk: '127 сторінок коду замість 40, 32 сторінки даних замість 10 і 16 сторінок стека замість 10. Місце для DeFi та ігор.',
      fr: '127 pages de code au lieu de 40, 32 pages de données au lieu de 10 et 16 pages de pile au lieu de 10. De la place pour la DeFi et les jeux.',
      es: '127 páginas de código en lugar de 40, 32 de datos en lugar de 10 y 16 de pila en lugar de 10. Espacio para DeFi y juegos.',
    },
  },
  {
    n: 57, url: issue(1064),
    title: {
      de: 'Schutz vor toten Contracts',
      en: 'Protection from dead contracts',
      'pt-BR': 'Proteção contra contratos mortos',
      ru: 'Защита от «мёртвых» контрактов',
      uk: 'Захист від «мертвих» контрактів',
      fr: 'Protection contre les contrats morts',
      es: 'Protección frente a contratos muertos',
    },
    text: {
      de: 'Zahlungen an abgestürzte Contracts werden abgelehnt, statt das Geld zu verbrennen.',
      en: 'Payments to crashed contracts are rejected instead of burning the money.',
      'pt-BR': 'Pagamentos a contratos travados são rejeitados em vez de queimar o dinheiro.',
      ru: 'Платежи на упавшие контракты отклоняются, а не сжигают деньги.',
      uk: 'Платежі на аварійно зупинені контракти відхиляються, а не спалюють гроші.',
      fr: 'Les paiements vers des contrats plantés sont refusés au lieu de brûler l’argent.',
      es: 'Los pagos a contratos caídos se rechazan en lugar de quemar el dinero.',
    },
  },
  {
    n: 58, url: issue(1073),
    title: {
      de: 'SHA256 für lange Daten',
      en: 'SHA256 for longer data',
      'pt-BR': 'SHA256 para dados mais longos',
      ru: 'SHA256 для длинных данных',
      uk: 'SHA256 для довгих даних',
      fr: 'SHA256 pour des données plus longues',
      es: 'SHA256 para datos más largos',
    },
    text: {
      de: 'Contracts prüfen Hashes beliebiger Länge. Damit lassen sich Bitcoin-Zahlungen direkt im Contract nachweisen.',
      en: 'Contracts hash data beyond 32 bytes. That lets them verify Bitcoin payments on their own.',
      'pt-BR': 'Os contratos geram hash de dados com mais de 32 bytes. Assim podem verificar pagamentos em Bitcoin por conta própria.',
      ru: 'Контракты хешируют данные длиннее 32 байт. Это позволяет им самостоятельно проверять платежи в Bitcoin.',
      uk: 'Контракти гешують дані довші за 32 байти. Це дає їм змогу самостійно перевіряти платежі в Bitcoin.',
      fr: 'Les contrats hachent des données de plus de 32 octets. Ils peuvent ainsi vérifier eux-mêmes des paiements Bitcoin.',
      es: 'Los contratos calculan hashes de datos de más de 32 bytes. Así pueden verificar pagos en Bitcoin por sí mismos.',
    },
  },
  {
    n: 59, url: issue(1072),
    title: {
      de: 'Eigene ID kennen',
      en: 'Know your own ID',
      'pt-BR': 'Conhecer o próprio ID',
      ru: 'Знать свой ID',
      uk: 'Знати свій ID',
      fr: 'Connaître son propre ID',
      es: 'Conocer el propio ID',
    },
    text: {
      de: 'Ein Contract kann seine eigene ID abfragen und Signaturen fest an sich binden.',
      en: 'A contract can read its own ID and tie signatures to itself.',
      'pt-BR': 'Um contrato pode ler o próprio ID e vincular assinaturas a si mesmo.',
      ru: 'Контракт может узнать свой ID и привязать подписи к себе.',
      uk: 'Контракт може дізнатися свій ID і прив’язати підписи до себе.',
      fr: 'Un contrat peut lire son propre ID et lier des signatures à lui-même.',
      es: 'Un contrato puede leer su propio ID y vincular firmas a sí mismo.',
    },
  },
  {
    n: 60, url: issue(1074),
    title: {
      de: 'Übertragbares Eigentum',
      en: 'Transferable ownership',
      'pt-BR': 'Propriedade transferível',
      ru: 'Передаваемое владение',
      uk: 'Передаване володіння',
      fr: 'Propriété transférable',
      es: 'Propiedad transferible',
    },
    text: {
      de: 'Contracts bekommen einen Besitzer, der wechseln kann. Praktisch für NFTs, Pools und DAOs.',
      en: 'Contracts get an owner that can change. Useful for NFTs, pools and DAOs.',
      'pt-BR': 'Os contratos ganham um dono que pode mudar. Útil para NFTs, pools e DAOs.',
      ru: 'У контрактов появляется владелец, которого можно сменить. Полезно для NFT, пулов и DAO.',
      uk: 'Контракти отримують власника, якого можна змінити. Корисно для NFT, пулів і DAO.',
      fr: 'Les contrats ont un propriétaire qui peut changer. Utile pour les NFT, les pools et les DAO.',
      es: 'Los contratos tienen un propietario que puede cambiar. Útil para NFT, pools y DAO.',
    },
  },
  {
    n: 61, url: issue(1076),
    title: {
      de: 'Wecker',
      en: 'Alarm',
      'pt-BR': 'Despertador',
      ru: 'Будильник',
      uk: 'Будильник',
      fr: 'Réveil',
      es: 'Despertador',
    },
    text: {
      de: 'Ein Contract wacht zu einer festen Blockhöhe von selbst auf und reagiert bis dahin weiter auf Zahlungen.',
      en: 'A contract wakes up at a set block height and still reacts to payments until then.',
      'pt-BR': 'Um contrato acorda em uma altura de bloco definida e, até lá, continua reagindo a pagamentos.',
      ru: 'Контракт сам просыпается на заданной высоте блока и до этого продолжает реагировать на платежи.',
      uk: 'Контракт сам прокидається на заданій висоті блоку й до того продовжує реагувати на платежі.',
      fr: 'Un contrat se réveille à une hauteur de bloc donnée et continue de réagir aux paiements jusque-là.',
      es: 'Un contrato se despierta a una altura de bloque fijada y hasta entonces sigue reaccionando a los pagos.',
    },
  },
  {
    n: 62, url: issue(1077),
    title: {
      de: 'Starke Zufallszahlen',
      en: 'Strong random numbers',
      'pt-BR': 'Números aleatórios fortes',
      ru: 'Надёжные случайные числа',
      uk: 'Надійні випадкові числа',
      fr: 'Nombres aléatoires robustes',
      es: 'Números aleatorios robustos',
    },
    text: {
      de: 'Zufall, den beim Einsatz niemand kennt und der den Contract nicht blockiert. Wichtig für Spiele und Lotterien.',
      en: 'Randomness nobody knows when bets are placed, without blocking the contract. Important for games and lotteries.',
      'pt-BR': 'Aleatoriedade que ninguém conhece no momento das apostas, sem bloquear o contrato. Importante para jogos e loterias.',
      ru: 'Случайность, которую никто не знает в момент ставки, без блокировки контракта. Важно для игр и лотерей.',
      uk: 'Випадковість, якої ніхто не знає в момент ставки, без блокування контракту. Важливо для ігор і лотерей.',
      fr: 'Un aléa que personne ne connaît au moment des mises, sans bloquer le contrat. Important pour les jeux et les loteries.',
      es: 'Aleatoriedad que nadie conoce al hacer las apuestas, sin bloquear el contrato. Importante para juegos y loterías.',
    },
  },
]
