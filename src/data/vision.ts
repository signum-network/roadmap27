import type { L } from '../i18n'

export interface VisionPoint { id: string; title: L; text: L; /** Entry in events.ts or outlook.ts to jump to. */ ref?: string; refLabel?: L }
export interface VisionTool extends VisionPoint { ref: string }
export interface Showcase extends VisionPoint { status: L; url?: string }

export const VISION_TITLE: L = {
  de: 'Vision: Vom Fundament zu echten Use Cases',
  en: 'Vision: from foundation to real use cases',
  'pt-BR': 'Visão: da base a casos de uso reais',
  ru: 'Видение: от фундамента к реальным сценариям',
  uk: 'Бачення: від фундаменту до реальних сценаріїв',
  fr: 'Vision : des fondations aux vrais cas d’usage',
  es: 'Visión: de los cimientos a casos de uso reales',
}

export const VISION_LEAD: L = {
  de: 'Die Technik ist nicht der Engpass. Signum läuft seit 2014 und ist eine vielseitige, im Einsatz erprobte Plattform. Was fehlt, sind Anwendungen aus der echten Welt, die Menschen tatsächlich nutzen.',
  en: 'Technology is not the bottleneck. Signum has been running since 2014 and is a versatile, battle-tested platform. What is missing are real-world applications that people actually use.',
  'pt-BR': 'A tecnologia não é o gargalo. A Signum funciona desde 2014 e é uma plataforma versátil e testada na prática. O que falta são aplicações do mundo real que as pessoas de fato usem.',
  ru: 'Узкое место не в технологии. Signum работает с 2014 года и является универсальной, проверенной в деле платформой. Не хватает реальных приложений, которыми люди действительно пользуются.',
  uk: 'Вузьке місце не в технології. Signum працює з 2014 року і є універсальною, перевіреною на практиці платформою. Бракує реальних застосунків, якими люди справді користуються.',
  fr: 'La technique n’est pas le goulot d’étranglement. Signum tourne depuis 2014 et c’est une plateforme polyvalente, éprouvée sur le terrain. Ce qui manque, ce sont des applications concrètes que les gens utilisent vraiment.',
  es: 'La tecnología no es el cuello de botella. Signum funciona desde 2014 y es una plataforma versátil y probada en la práctica. Lo que falta son aplicaciones del mundo real que la gente use de verdad.',
}

export const PROBLEMS_TITLE: L = {
  de: 'Die ehrliche Lage', en: 'Where we honestly stand', 'pt-BR': 'Onde realmente estamos', ru: 'Честно о ситуации',
  uk: 'Чесно про ситуацію', fr: 'Où nous en sommes, honnêtement', es: 'Dónde estamos, con honestidad',
}

export const PROBLEMS: VisionPoint[] = [
  {
    id: 'liquidity',
    title: { de: 'Liquidität', en: 'Liquidity', 'pt-BR': 'Liquidez', ru: 'Ликвидность', uk: 'Ліквідність', fr: 'Liquidité', es: 'Liquidez' },
    text: {
      de: 'SIGNA wird nur auf einer Handvoll kleiner Börsen gehandelt. Das Tagesvolumen liegt oft bei wenigen Tausend US-Dollar, die Marktkapitalisierung bei rund 1 bis 2 Millionen.',
      en: 'SIGNA trades on only a handful of small exchanges. Daily volume is often just a few thousand US dollars, and the market cap sits at around 1 to 2 million.',
      'pt-BR': 'A SIGNA é negociada em apenas algumas poucas exchanges pequenas. O volume diário costuma ser de poucos milhares de dólares, e a capitalização de mercado fica em torno de 1 a 2 milhões.',
      ru: 'SIGNA торгуется лишь на нескольких небольших биржах. Дневной объём часто составляет всего несколько тысяч долларов, капитализация около 1–2 миллионов.',
      uk: 'SIGNA торгується лише на кількох невеликих біржах. Денний обсяг часто становить лише кілька тисяч доларів, капіталізація близько 1–2 мільйонів.',
      fr: 'SIGNA ne s’échange que sur une poignée de petites plateformes. Le volume quotidien n’atteint souvent que quelques milliers de dollars, et la capitalisation tourne autour de 1 à 2 millions.',
      es: 'SIGNA solo cotiza en un puñado de exchanges pequeños. El volumen diario suele ser de unos pocos miles de dólares y la capitalización ronda entre 1 y 2 millones.',
    },
  },
  {
    id: 'cex', ref: 'o-dex',
    refLabel: { de: 'Zur DEX im Ausblick', en: 'See the DEX in the outlook', 'pt-BR': 'Ver a DEX nas perspectivas', ru: 'К DEX в планах', uk: 'До DEX у планах', fr: 'Voir la DEX dans les perspectives', es: 'Ver la DEX en las perspectivas' },
    title: { de: 'Zentrale Börsen', en: 'Centralised exchanges', 'pt-BR': 'Exchanges centralizadas', ru: 'Централизованные биржи', uk: 'Централізовані біржі', fr: 'Plateformes centralisées', es: 'Exchanges centralizados' },
    text: {
      de: 'Poloniex, Bittrex, BitMart und weitere: Jedes Listing hat viel Geld gekostet, und jedes Mal war der Handelsplatz kurz danach oder nach ein, zwei Jahren wieder weg. Zuletzt stellte BitMart im August 2026 den Handel ein. So geht es nicht weiter. Statt weiter Geld für Listings zu verbrennen, setzen wir auf eine eigene dezentrale Börse.',
      en: 'Poloniex, Bittrex, BitMart and others: every listing cost a lot of money, and every time the venue was gone again shortly after, or within a year or two. Most recently BitMart ended trading in August 2026. This cannot go on. Instead of burning more money on listings, we are turning to a decentralised exchange of our own.',
      'pt-BR': 'Poloniex, Bittrex, BitMart e outras: cada listagem custou muito dinheiro, e toda vez a exchange sumiu pouco depois, ou em um ou dois anos. A mais recente foi a BitMart, que encerrou as negociações em agosto de 2026. Não dá para continuar assim. Em vez de queimar mais dinheiro com listagens, apostamos em uma exchange descentralizada própria.',
      ru: 'Poloniex, Bittrex, BitMart и другие: каждый листинг стоил больших денег, и каждый раз площадка вскоре или через год-два исчезала. Последней в августе 2026 года торги прекратила BitMart. Так дальше нельзя. Вместо того чтобы сжигать деньги на листинги, мы делаем ставку на собственную децентрализованную биржу.',
      uk: 'Poloniex, Bittrex, BitMart та інші: кожен лістинг коштував великих грошей, і щоразу майданчик незабаром або за рік-два зникав. Останньою в серпні 2026 року торги припинила BitMart. Так далі не можна. Замість того щоб спалювати гроші на лістинги, ми робимо ставку на власну децентралізовану біржу.',
      fr: 'Poloniex, Bittrex, BitMart et d’autres : chaque cotation a coûté cher, et chaque fois la plateforme a disparu peu après, ou au bout d’un ou deux ans. Dernier cas en date : BitMart a cessé les échanges en août 2026. Cela ne peut plus durer. Plutôt que de brûler encore de l’argent en cotations, nous misons sur notre propre plateforme décentralisée.',
      es: 'Poloniex, Bittrex, BitMart y otros: cada listado costó mucho dinero y cada vez el mercado desapareció poco después, o al cabo de uno o dos años. El último fue BitMart, que cerró la negociación en agosto de 2026. Así no se puede seguir. En lugar de quemar más dinero en listados, apostamos por un exchange descentralizado propio.',
    },
  },
  {
    id: 'visibility',
    title: { de: 'Sichtbarkeit', en: 'Visibility', 'pt-BR': 'Visibilidade', ru: 'Заметность', uk: 'Помітність', fr: 'Visibilité', es: 'Visibilidad' },
    text: {
      de: 'Ohne Volumen und große Listings taucht Signum in Rankings und Kryptomedien kaum auf. Ein Marketingbudget, das daran etwas ändern könnte, gibt es nicht.',
      en: 'Without volume and big listings, Signum barely shows up in rankings or crypto media. There is no marketing budget that could change that.',
      'pt-BR': 'Sem volume e sem grandes listagens, a Signum quase não aparece em rankings nem na mídia cripto. Não existe orçamento de marketing que possa mudar isso.',
      ru: 'Без объёма и крупных листингов Signum почти не появляется в рейтингах и криптомедиа. Маркетингового бюджета, который мог бы это изменить, нет.',
      uk: 'Без обсягу та великих лістингів Signum майже не з’являється в рейтингах і криптомедіа. Маркетингового бюджету, який міг би це змінити, немає.',
      fr: 'Sans volume ni grandes cotations, Signum apparaît à peine dans les classements et les médias crypto. Il n’existe aucun budget marketing pour y remédier.',
      es: 'Sin volumen ni grandes listados, Signum apenas aparece en rankings o medios cripto. No hay presupuesto de marketing que pueda cambiarlo.',
    },
  },
  {
    id: 'backing',
    title: { de: 'Kein Backing', en: 'No backing', 'pt-BR': 'Sem apoio financeiro', ru: 'Нет поддержки', uk: 'Немає підтримки', fr: 'Aucun soutien financier', es: 'Sin respaldo' },
    text: {
      de: 'Signum ist rein community-getrieben: keine Firma, keine Investoren, kein finanzielles Polster. Das macht uns unabhängig. Es bedeutet aber auch regulatorische Hürden, sobald institutionelle Anwendungsfälle ins Spiel kommen.',
      en: 'Signum is purely community-driven: no company, no investors, no financial cushion. That keeps us independent. It also means regulatory hurdles as soon as institutional use cases come into play.',
      'pt-BR': 'A Signum é movida apenas pela comunidade: sem empresa, sem investidores, sem reserva financeira. Isso nos mantém independentes. Mas também significa obstáculos regulatórios assim que entram em jogo casos de uso institucionais.',
      ru: 'Signum развивается исключительно сообществом: нет компании, нет инвесторов, нет финансовой подушки. Это даёт независимость. Но это же создаёт регуляторные барьеры, как только речь заходит об институциональных сценариях.',
      uk: 'Signum розвивається виключно спільнотою: немає компанії, немає інвесторів, немає фінансової подушки. Це дає незалежність. Але це ж створює регуляторні бар’єри, щойно йдеться про інституційні сценарії.',
      fr: 'Signum est porté uniquement par sa communauté : pas d’entreprise, pas d’investisseurs, pas de coussin financier. Cela nous rend indépendants. Mais cela signifie aussi des obstacles réglementaires dès qu’il s’agit de cas d’usage institutionnels.',
      es: 'Signum está impulsado únicamente por la comunidad: sin empresa, sin inversores, sin colchón financiero. Eso nos hace independientes. Pero también implica obstáculos regulatorios en cuanto entran en juego casos de uso institucionales.',
    },
  },
]

export const STRENGTH_TITLE: L = {
  de: 'Was wir haben', en: 'What we have', 'pt-BR': 'O que temos', ru: 'Что у нас есть', uk: 'Що в нас є', fr: 'Ce que nous avons', es: 'Lo que tenemos',
}

export const STRENGTH_TEXT: L = {
  de: 'Eine stabile, über Jahre erprobte Chain mit einem breiten Baukasten, energiesparend durch Proof of Commitment.',
  en: 'A stable chain, proven over years, with a broad toolkit and energy-efficient Proof of Commitment.',
  'pt-BR': 'Uma chain estável, testada ao longo de anos, com um amplo kit de ferramentas e Proof of Commitment de baixo consumo de energia.',
  ru: 'Стабильная, проверенная годами цепочка с широким набором инструментов и энергоэффективным Proof of Commitment.',
  uk: 'Стабільний, перевірений роками ланцюг із широким набором інструментів та енергоощадним Proof of Commitment.',
  fr: 'Une chaîne stable, éprouvée depuis des années, avec une large boîte à outils et un Proof of Commitment économe en énergie.',
  es: 'Una chain estable, probada durante años, con un amplio conjunto de herramientas y un Proof of Commitment de bajo consumo energético.',
}

export const FEATURES: L[] = [
  { de: 'Smart Contracts', en: 'Smart contracts', 'pt-BR': 'Smart contracts', ru: 'Смарт-контракты', uk: 'Смартконтракти', fr: 'Smart contracts', es: 'Smart contracts' },
  { de: 'Tokens', en: 'Tokens', 'pt-BR': 'Tokens', ru: 'Токены', uk: 'Токени', fr: 'Jetons', es: 'Tokens' },
  { de: 'NFTs', en: 'NFTs', 'pt-BR': 'NFTs', ru: 'NFT', uk: 'NFT', fr: 'NFT', es: 'NFT' },
  { de: 'Aliase', en: 'Aliases', 'pt-BR': 'Aliases', ru: 'Алиасы', uk: 'Аліаси', fr: 'Alias', es: 'Alias' },
  { de: 'Verschlüsselte Nachrichten', en: 'Encrypted messages', 'pt-BR': 'Mensagens criptografadas', ru: 'Зашифрованные сообщения', uk: 'Зашифровані повідомлення', fr: 'Messages chiffrés', es: 'Mensajes cifrados' },
  { de: 'Proof of Commitment', en: 'Proof of Commitment', 'pt-BR': 'Proof of Commitment', ru: 'Proof of Commitment', uk: 'Proof of Commitment', fr: 'Proof of Commitment', es: 'Proof of Commitment' },
]

export const LEVER_TITLE: L = {
  de: 'Der Hebel: Bauen im KI-Zeitalter',
  en: 'The lever: building in the age of AI',
  'pt-BR': 'A alavanca: construir na era da IA',
  ru: 'Рычаг: создавать в эпоху ИИ',
  uk: 'Важіль: створювати в епоху ШІ',
  fr: 'Le levier : construire à l’ère de l’IA',
  es: 'La palanca: construir en la era de la IA',
}

export const LEVER_TEXT: L = {
  de: 'KI verändert, wer für eine Blockchain bauen kann. Niemand braucht mehr tiefes Blockchain-Wissen, um eine Idee für Signum umzusetzen: KI-Agenten schreiben, prüfen und testen Smart Contracts mit, und wir sehen schon jetzt Menschen bauen, die keine reinen Engineers sind. 2026 hat auch die Kehrseite gezeigt, als ein Angreifer im Mai KI für einen Exploit nutzte. Deshalb setzen unsere Werkzeuge auf sichere Entwicklung. Sie sind das Fundament für alles Weitere.',
  en: 'AI is changing who can build for a blockchain. Nobody needs deep blockchain knowledge anymore to turn an idea for Signum into reality: AI agents help write, review and test smart contracts, and we already see people building who are not engineers by trade. 2026 also showed the flip side, when an attacker used AI for an exploit in May. That is why our tools focus on secure development. They are the foundation for everything that follows.',
  'pt-BR': 'A IA está mudando quem pode construir para uma blockchain. Ninguém precisa mais de conhecimento profundo de blockchain para tirar uma ideia para a Signum do papel: agentes de IA ajudam a escrever, revisar e testar smart contracts, e já vemos pessoas construindo sem serem engenheiras de profissão. 2026 também mostrou o outro lado, quando em maio um atacante usou IA para um exploit. Por isso nossas ferramentas apostam no desenvolvimento seguro. Elas são a base para tudo o que vem depois.',
  ru: 'ИИ меняет то, кто может создавать для блокчейна. Чтобы воплотить идею на Signum, больше не нужно глубоко разбираться в блокчейне: ИИ-агенты помогают писать, проверять и тестировать смарт-контракты, и уже сейчас строить начинают люди, которые не являются инженерами. 2026 год показал и обратную сторону: в мае злоумышленник использовал ИИ для эксплойта. Поэтому наши инструменты делают ставку на безопасную разработку. Они — фундамент для всего дальнейшего.',
  uk: 'ШІ змінює те, хто може створювати для блокчейну. Щоб утілити ідею на Signum, більше не потрібно глибоко розумітися на блокчейні: ШІ-агенти допомагають писати, перевіряти й тестувати смартконтракти, і вже зараз будувати починають люди, які не є інженерами. 2026 рік показав і зворотний бік: у травні зловмисник використав ШІ для експлойту. Тому наші інструменти роблять ставку на безпечну розробку. Вони — фундамент для всього подальшого.',
  fr: 'L’IA change qui peut construire pour une blockchain. Plus besoin de connaissances poussées en blockchain pour concrétiser une idée sur Signum : des agents IA aident à écrire, relire et tester des smart contracts, et nous voyons déjà des personnes qui ne sont pas ingénieurs de métier se lancer. 2026 a aussi montré le revers de la médaille, quand un attaquant a utilisé l’IA pour un exploit en mai. C’est pourquoi nos outils misent sur un développement sûr. Ils sont la base de tout ce qui suit.',
  es: 'La IA está cambiando quién puede construir para una blockchain. Ya nadie necesita conocimientos profundos de blockchain para hacer realidad una idea en Signum: los agentes de IA ayudan a escribir, revisar y probar smart contracts, y ya vemos construir a personas que no son ingenieras de profesión. 2026 también mostró la otra cara, cuando en mayo un atacante usó IA para un exploit. Por eso nuestras herramientas apuestan por el desarrollo seguro. Son la base de todo lo que viene.',
}

export const TOOLS: VisionTool[] = [
  {
    id: 'sandbox', ref: 'sandbox',
    title: { de: 'Signum Sandbox', en: 'Signum Sandbox', 'pt-BR': 'Signum Sandbox', ru: 'Signum Sandbox', uk: 'Signum Sandbox', fr: 'Signum Sandbox', es: 'Signum Sandbox' },
    text: {
      de: 'Der erste Baustein. Eine eigene Chain auf dem eigenen Rechner, für Einsteiger genauso wie für Power-User.',
      en: 'The first building block. Your own chain on your own machine, for beginners and power users alike.',
      'pt-BR': 'O primeiro bloco. Sua própria chain no seu computador, tanto para iniciantes quanto para usuários avançados.',
      ru: 'Первый кирпичик. Собственная цепочка на своём компьютере, как для новичков, так и для опытных пользователей.',
      uk: 'Перша цеглинка. Власний ланцюг на власному комп’ютері, як для новачків, так і для досвідчених користувачів.',
      fr: 'La première brique. Votre propre chaîne sur votre machine, pour les débutants comme pour les utilisateurs avancés.',
      es: 'La primera pieza. Tu propia chain en tu ordenador, tanto para principiantes como para usuarios avanzados.',
    },
  },
  {
    id: 'studio', ref: 'studio',
    title: { de: 'SmartC Studio', en: 'SmartC Studio', 'pt-BR': 'SmartC Studio', ru: 'SmartC Studio', uk: 'SmartC Studio', fr: 'SmartC Studio', es: 'SmartC Studio' },
    text: {
      de: 'Eine Entwicklungsplattform für sichere Smart Contracts. In diesem Umfang gab es das für Signum bisher nicht.',
      en: 'A development platform for secure smart contracts. Signum has never had anything of this scope before.',
      'pt-BR': 'Uma plataforma de desenvolvimento para smart contracts seguros. A Signum nunca teve nada com esse alcance.',
      ru: 'Платформа для разработки безопасных смарт-контрактов. Ничего подобного такого масштаба у Signum ещё не было.',
      uk: 'Платформа для розробки безпечних смартконтрактів. Нічого подібного такого масштабу в Signum ще не було.',
      fr: 'Une plateforme de développement pour des smart contracts sûrs. Signum n’avait encore jamais rien eu d’une telle ampleur.',
      es: 'Una plataforma de desarrollo para smart contracts seguros. Signum nunca había tenido nada de este alcance.',
    },
  },
  {
    id: 'skill', ref: 'smartc-skill',
    title: { de: 'SmartC-Skill', en: 'SmartC skill', 'pt-BR': 'Skill de SmartC', ru: 'SmartC-скилл', uk: 'SmartC-скіл', fr: 'Skill SmartC', es: 'Skill de SmartC' },
    text: {
      de: 'Bringt Claude, Codex und anderen KI-Agenten SmartC bei, mit Mustern, Gas-Analyse und Tests. Zusammen mit dem Studio entsteht ein Contract im Dialog.',
      en: 'Teaches Claude, Codex and other AI agents SmartC, with patterns, gas analysis and tests. Together with the Studio, a contract takes shape in conversation.',
      'pt-BR': 'Ensina SmartC a Claude, Codex e outros agentes de IA, com padrões, análise de gas e testes. Junto com o Studio, um contrato nasce em conversa.',
      ru: 'Обучает Claude, Codex и других ИИ-агентов SmartC: шаблоны, анализ газа и тесты. Вместе со Studio контракт рождается в диалоге.',
      uk: 'Навчає Claude, Codex та інших ШІ-агентів SmartC: шаблони, аналіз газу й тести. Разом зі Studio контракт народжується в діалозі.',
      fr: 'Apprend SmartC à Claude, Codex et d’autres agents IA, avec modèles, analyse du gas et tests. Avec le Studio, un contrat prend forme au fil de la conversation.',
      es: 'Enseña SmartC a Claude, Codex y otros agentes de IA, con patrones, análisis de gas y pruebas. Junto con el Studio, un contrato toma forma en una conversación.',
    },
  },
  {
    id: 'mcp', ref: 'o-mcp',
    title: { de: 'MCP & KI', en: 'MCP & AI', 'pt-BR': 'MCP e IA', ru: 'MCP и ИИ', uk: 'MCP і ШІ', fr: 'MCP et IA', es: 'MCP e IA' },
    text: {
      de: 'KI-Assistenten arbeiten direkt mit Signum. Aus einer Idee wird schneller ein lauffähiger Prototyp.',
      en: 'AI assistants work with Signum directly. An idea turns into a working prototype much faster.',
      'pt-BR': 'Assistentes de IA trabalham diretamente com a Signum. Uma ideia vira um protótipo funcional muito mais rápido.',
      ru: 'ИИ-ассистенты работают с Signum напрямую. Идея гораздо быстрее превращается в рабочий прототип.',
      uk: 'ШІ-асистенти працюють із Signum напряму. Ідея набагато швидше перетворюється на робочий прототип.',
      fr: 'Les assistants IA travaillent directement avec Signum. Une idée devient bien plus vite un prototype qui fonctionne.',
      es: 'Los asistentes de IA trabajan directamente con Signum. Una idea se convierte mucho más rápido en un prototipo funcional.',
    },
  },
]

export const SHOWCASES_TITLE: L = {
  de: 'Showcases: zeigen, was möglich ist',
  en: 'Showcases: showing what is possible',
  'pt-BR': 'Vitrines: mostrar o que é possível',
  ru: 'Витрины: показать, что возможно',
  uk: 'Вітрини: показати, що можливо',
  fr: 'Vitrines : montrer ce qui est possible',
  es: 'Escaparates: mostrar lo que es posible',
}

export const SHOWCASES: Showcase[] = [
  {
    id: 'gaming', url: 'https://www.signarank.club/',
    title: { de: 'SignaRank & Gaming-Ökosystem', en: 'SignaRank & gaming ecosystem', 'pt-BR': 'SignaRank e ecossistema de games', ru: 'SignaRank и игровая экосистема', uk: 'SignaRank та ігрова екосистема', fr: 'SignaRank et écosystème de jeu', es: 'SignaRank y ecosistema de juegos' },
    status: { de: 'XP-Tokens live, Charakter in Arbeit', en: 'XP tokens live, character in the works', 'pt-BR': 'Tokens de XP no ar, personagem em produção', ru: 'XP-токены запущены, персонаж в работе', uk: 'XP-токени запущено, персонаж у роботі', fr: 'Jetons XP en ligne, personnage en cours', es: 'Tokens de XP activos, personaje en desarrollo' },
    text: {
      de: 'Gebaut auf der nativen Token-Engine von Signum. Die XP-Tokens (Experience Tokens) gibt es schon, ebenso eine erste, einfache SignaRank Season. Als Nächstes kommt ein RPG-Charakter im Stil von Pen & Paper, der gerade entsteht. Rund um ihn sollen verschiedene Spiele und weitere Anwendungen wachsen.',
      en: 'Built on Signum\'s native token engine. The XP tokens (experience tokens) already exist, as does a first, simple SignaRank season. Next comes a pen-and-paper style RPG character, which is in the works right now. Various games and other applications are meant to grow around it.',
      'pt-BR': 'Construído sobre o motor de tokens nativo da Signum. Os tokens de XP (experience tokens) já existem, assim como uma primeira e simples temporada do SignaRank. O próximo passo é um personagem de RPG no estilo de mesa (pen and paper), que está sendo criado agora. Ao redor dele devem surgir vários jogos e outras aplicações.',
      ru: 'Построено на нативном движке токенов Signum. XP-токены (токены опыта) уже существуют, как и первый простой сезон SignaRank. Следующий шаг — персонаж в стиле настольной ролевой игры, который сейчас создаётся. Вокруг него должны появиться разные игры и другие приложения.',
      uk: 'Побудовано на нативному рушії токенів Signum. XP-токени (токени досвіду) вже існують, як і перший простий сезон SignaRank. Наступний крок — персонаж у стилі настільної рольової гри, який зараз створюється. Навколо нього мають з’явитися різні ігри та інші застосунки.',
      fr: 'Construit sur le moteur de jetons natif de Signum. Les jetons XP (jetons d’expérience) existent déjà, tout comme une première saison SignaRank toute simple. Prochaine étape : un personnage de jeu de rôle façon papier-crayon, en cours de création. Autour de lui doivent naître différents jeux et d’autres applications.',
      es: 'Construido sobre el motor de tokens nativo de Signum. Los tokens de XP (experience tokens) ya existen, igual que una primera y sencilla temporada de SignaRank. Lo siguiente es un personaje de rol al estilo de lápiz y papel, que se está creando ahora. A su alrededor deben surgir distintos juegos y otras aplicaciones.',
    },
  },
  {
    id: 'tracing',
    title: { de: 'VeridiBloc: Supply-Chain-Tracing', en: 'VeridiBloc: supply chain tracing', 'pt-BR': 'VeridiBloc: rastreamento da cadeia de suprimentos', ru: 'VeridiBloc: отслеживание цепочек поставок', uk: 'VeridiBloc: відстеження ланцюгів постачання', fr: 'VeridiBloc : traçabilité de la chaîne d’approvisionnement', es: 'VeridiBloc: trazabilidad de la cadena de suministro' },
    status: { de: 'Erster Pilot ab Januar 2027', en: 'First pilot from January 2027', 'pt-BR': 'Primeiro piloto a partir de janeiro de 2027', ru: 'Первый пилот с января 2027', uk: 'Перший пілот із січня 2027', fr: 'Premier pilote dès janvier 2027', es: 'Primer piloto desde enero de 2027' },
    text: {
      de: 'Ein Signiergerät scannt Güter per RFID, QR-Code oder Barcode und schreibt die Daten zur Verifizierung in die Signum-Blockchain. So lässt sich der Weg wertvoller Güter über die gesamte Lieferkette nachvollziehen. Der erste Pilot verfolgt ab Januar Rinder. Genau bei solchen Business-Anwendungen ergibt eine Blockchain echten Sinn.',
      en: 'A signing device scans goods by RFID, QR code or barcode and writes the data to the Signum blockchain for verification. This makes the path of valuable goods traceable across the entire supply chain. The first pilot tracks cattle from January. This is exactly the kind of business application where a blockchain makes real sense.',
      'pt-BR': 'Um dispositivo de assinatura escaneia mercadorias por RFID, QR code ou código de barras e grava os dados na blockchain Signum para verificação. Assim, o percurso de bens valiosos fica rastreável em toda a cadeia de suprimentos. O primeiro piloto acompanha gado a partir de janeiro. É exatamente o tipo de aplicação de negócio em que uma blockchain faz sentido de verdade.',
      ru: 'Подписывающее устройство сканирует товары по RFID, QR-коду или штрихкоду и записывает данные в блокчейн Signum для проверки. Так путь ценных товаров можно проследить по всей цепочке поставок. Первый пилот с января отслеживает крупный рогатый скот. Именно в таких бизнес-приложениях блокчейн действительно имеет смысл.',
      uk: 'Підписувальний пристрій сканує товари за RFID, QR-кодом або штрихкодом і записує дані в блокчейн Signum для перевірки. Так шлях цінних товарів можна простежити по всьому ланцюгу постачання. Перший пілот із січня відстежує велику рогату худобу. Саме в таких бізнес-застосунках блокчейн справді має сенс.',
      fr: 'Un appareil de signature scanne les marchandises par RFID, QR code ou code-barres et inscrit les données dans la blockchain Signum pour vérification. Le parcours de biens de valeur devient ainsi traçable sur toute la chaîne d’approvisionnement. Le premier pilote suit du bétail dès janvier. C’est exactement le type d’application métier où une blockchain a vraiment du sens.',
      es: 'Un dispositivo de firma escanea mercancías por RFID, código QR o código de barras y escribe los datos en la blockchain de Signum para su verificación. Así el recorrido de bienes valiosos se puede rastrear a lo largo de toda la cadena de suministro. El primer piloto sigue ganado desde enero. Es justo el tipo de aplicación empresarial en la que una blockchain tiene sentido de verdad.',
    },
  },
]

export const CLOSING_TITLE: L = {
  de: 'Use Cases statt Kapital', en: 'Use cases instead of capital', 'pt-BR': 'Casos de uso em vez de capital', ru: 'Сценарии вместо капитала',
  uk: 'Сценарії замість капіталу', fr: 'Des cas d’usage plutôt que du capital', es: 'Casos de uso en lugar de capital',
}

export const CLOSING_TEXT: L = {
  de: 'Liquidität und Aufmerksamkeit können wir nicht kaufen. Was wir können: Werkzeuge so gut machen, dass die Community mit KI an ihrer Seite Spiele und echte Business-Anwendungen baut. Jeder funktionierende Use Case wirbt besser für Signum als jedes Budget.',
  en: 'We cannot buy liquidity or attention. What we can do is make the tools so good that the community, with AI at its side, builds games and real business applications. Every working use case promotes Signum better than any budget could.',
  'pt-BR': 'Não podemos comprar liquidez nem atenção. O que podemos fazer é criar ferramentas tão boas que a comunidade, com a IA ao seu lado, construa jogos e aplicações de negócio reais. Cada caso de uso que funciona promove a Signum melhor do que qualquer orçamento.',
  ru: 'Ликвидность и внимание нельзя купить. Зато можно сделать инструменты настолько хорошими, чтобы сообщество вместе с ИИ создавало игры и настоящие бизнес-приложения. Каждый работающий сценарий продвигает Signum лучше любого бюджета.',
  uk: 'Ліквідність і увагу не купиш. Зате можна зробити інструменти настільки добрими, щоб спільнота разом зі ШІ створювала ігри та справжні бізнес-застосунки. Кожен робочий сценарій просуває Signum краще за будь-який бюджет.',
  fr: 'Nous ne pouvons acheter ni liquidité ni attention. Ce que nous pouvons faire, c’est rendre les outils si bons que la communauté, avec l’IA à ses côtés, construise des jeux et de vraies applications métier. Chaque cas d’usage qui fonctionne fait mieux la promotion de Signum que n’importe quel budget.',
  es: 'No podemos comprar liquidez ni atención. Lo que sí podemos es hacer herramientas tan buenas que la comunidad, con la IA a su lado, construya juegos y aplicaciones empresariales reales. Cada caso de uso que funciona promociona Signum mejor que cualquier presupuesto.',
}

export const MARKET_NOTE: L = {
  de: 'Marktdaten: CoinGecko, CoinMarketCap, CoinCodex, Stand Dezember 2026.',
  en: 'Market data: CoinGecko, CoinMarketCap, CoinCodex, as of December 2026.',
  'pt-BR': 'Dados de mercado: CoinGecko, CoinMarketCap, CoinCodex, dezembro de 2026.',
  ru: 'Рыночные данные: CoinGecko, CoinMarketCap, CoinCodex, на декабрь 2026.',
  uk: 'Ринкові дані: CoinGecko, CoinMarketCap, CoinCodex, станом на грудень 2026.',
  fr: 'Données de marché : CoinGecko, CoinMarketCap, CoinCodex, décembre 2026.',
  es: 'Datos de mercado: CoinGecko, CoinMarketCap, CoinCodex, diciembre de 2026.',
}

export const TO_ENTRY: L = {
  de: 'Zum Eintrag', en: 'Go to entry', 'pt-BR': 'Ir para o item', ru: 'К записи', uk: 'До запису', fr: 'Voir l’entrée', es: 'Ir a la entrada',
}
