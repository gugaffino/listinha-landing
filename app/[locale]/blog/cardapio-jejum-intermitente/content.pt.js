import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Cardápio de jejum intermitente: exemplo pronto de 7 dias',
  description: 'Cardápio de jejum intermitente com 7 dias de refeições prontas, o que comer na janela, o que evitar e como virar isso em lista de compras sem complicação.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
      en: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
      es: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    },
  },
  openGraph: {
    title: 'Cardápio de jejum intermitente: exemplo pronto de 7 dias',
    description: 'Cardápio de jejum intermitente com 7 dias de refeições prontas, o que comer na janela, o que evitar e como virar isso em lista de compras sem complicação.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mesa de madeira com fatias de maçã, tabela de calorias e um copo de água — planejamento de dieta e jejum intermitente',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cardápio de jejum intermitente: exemplo pronto de 7 dias',
    description: 'Cardápio de jejum intermitente com 7 dias de refeições prontas, o que comer na janela, o que evitar e como virar isso em lista de compras sem complicação.',
    images: ['https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Jejum intermitente funciona mesmo pra perder peso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Funciona na medida em que ajuda a comer menos calorias no total, não porque o jejum em si "queima gordura" de forma mágica. Reduzir a janela de alimentação costuma cortar uma refeição ou um lanche do dia sem esforço de contar caloria. Se você compensar comendo em excesso nas horas livres, o resultado desaparece.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso tomar café da manhã no jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pode, desde que caiba dentro da sua janela de alimentação. No protocolo 16:8 mais comum, muita gente prefere pular o café e abrir a janela no almoço — mas não é regra. Se seu horário de fome bate melhor de manhã, monte a janela das 7h às 15h em vez de 12h às 20h.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo de jejum é ideal pra começar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Comece com 12 horas de jejum — basicamente dormir e não lanchar de madrugada — e vá aumentando aos poucos até o 14:10 ou 16:8. Tentar 16 horas no primeiro dia costuma terminar em fome descontrolada e desistência na mesma semana.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que posso beber durante o jejum sem quebrar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Água, café preto e chá sem açúcar não quebram o jejum porque têm calorias próximas de zero. Leite, suco, refrigerante e qualquer bebida com açúcar ou proteína encerram a janela de jejum assim que você toma o primeiro gole.',
      },
    },
    {
      '@type': 'Question',
      name: 'Jejum intermitente faz perder massa muscular?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pode acontecer se a quantidade de proteína na janela de alimentação for baixa ou se o treino de força for abandonado. Comendo proteína suficiente — por volta de 1,6 a 2g por kg de peso corporal — e mantendo exercício, a perda de massa magra fica próxima da que acontece em qualquer dieta com déficit calórico.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quem não deve fazer jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Gestantes, lactantes, pessoas com diabetes tipo 1, histórico de transtorno alimentar ou que usam medicação em horário fixo com alimento devem evitar ou só fazer com acompanhamento médico. Crianças e adolescentes em fase de crescimento também não são indicados para esse tipo de restrição.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cardápio de jejum intermitente: exemplo pronto de 7 dias',
  description: 'Cardápio de jejum intermitente com 7 dias de refeições prontas, o que comer na janela, o que evitar e como virar isso em lista de compras sem complicação.',
  image: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-20',
  dateModified: '2026-11-20',
  author: {
    '@type': 'Person',
    name: 'Gus',
    url: 'https://www.miseemcasa.com.br',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Mise',
    url: 'https://www.miseemcasa.com.br',
    logo: {
      '@type': 'ImageObject',
      url: 'https://listinha-puce.vercel.app/icons/icon-192.png',
      width: 192,
      height: 192,
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Cardápio de jejum intermitente', item: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente' },
  ],
}

export default function CardapioJejumIntermitentePt() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <RevealObserver />

      <a href="#main-content" className="skip-link">Pular para o conteúdo</a>

      <SiteNav />

      <main id="main-content" className="blog-page">

        <nav className="breadcrumb" aria-label="Você está aqui">
          <ol className="breadcrumb-nav">
            <li><a href="/">Home</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><a href="/pt/blog">Blog</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">Cardápio de jejum intermitente</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-11-20">20 nov. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Jejum intermitente tem cardápio? Toma esse de 7 dias pra testar
          </h1>
          <p className="blog-desc">
            Jejum intermitente não é só pular o café da manhã. É decidir o que entra na janela livre — e é aí que a maioria erra, trocando o café por um pacote de biscoito "porque já tá liberado". Aqui vai um cardápio de 7 dias pra copiar, sem contar caloria a cada hora.
          </p>

          <div className="answer-box">
            <p>
              <strong>Jejum intermitente</strong> é um padrão de alimentação que alterna horas sem comer com uma janela livre pra comer — o mais comum é o <strong>16:8</strong>: 16 horas de jejum, 8 horas de janela.
              Ele define quando você come, não o quê. O cardápio dentro da janela continua sendo o que decide se o resultado aparece.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mesa de madeira com fatias de maçã, tabela de calorias e um copo de água — planejamento de dieta e jejum intermitente"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Spencer Stone / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é jejum intermitente</a></li>
              <li><a href="#protocolos">Os protocolos mais comuns</a></li>
              <li><a href="#janela">O que comer na janela de alimentação</a></li>
              <li><a href="#evitar">O que evitar</a></li>
              <li><a href="#cardapio-7-dias">Cardápio de 7 dias pra copiar</a></li>
              <li><a href="#lista-compras">Como virar isso em lista de compras</a></li>
              <li><a href="#riscos">Riscos e quem deve evitar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Potes de vidro com refeições coloridas organizadas para a semana — preparo de refeições para jejum intermitente"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="o-que-e" className="img-above">O que é jejum intermitente</h2>

          <p>
            Jejum intermitente é uma forma de organizar o dia alimentar em dois blocos: um período sem comer e um período livre pra comer. Não é uma dieta no sentido clássico, porque não lista o que entra e o que sai do prato.
          </p>
          <p>
            A lógica é simples: ao restringir o horário em que você come, a tendência natural é comer menos no total, sem precisar pesar grama de comida. Pra muita gente, é mais fácil cortar uma refeição do dia do que cortar um alimento específico pro resto da vida.
          </p>
          <p>
            Isso não significa que o cardápio dentro da janela não importa. Comer três coxinhas e um refrigerante em oito horas de janela livre produz resultado diferente de comer arroz, feijão, proteína e salada no mesmo período. O jejum decide a hora. A comida decide o resto.
          </p>
          <p>
            Se você já monta um <a href="/pt/blog/cardapio-semanal-simples-caseiro">cardápio semanal simples</a> em casa, adaptar pro jejum intermitente é mais fácil do que parece — a maior mudança é o horário das refeições, não a lista de ingredientes.
          </p>

          {/* PROTOCOLOS */}
          <h2 id="protocolos">Os protocolos mais comuns</h2>

          <p>
            Existem vários formatos de jejum intermitente. Os mais usados no dia a dia são estes quatro:
          </p>
          <ul className="item-list">
            <li><strong>16:8</strong> — 16 horas de jejum, 8 horas de janela livre. O mais popular por caber na rotina sem virar sacrifício.</li>
            <li><strong>14:10</strong> — janela mais generosa de 10 horas, bom ponto de partida pra quem nunca jejuou.</li>
            <li><strong>18:6</strong> — janela mais curta, geralmente só almoço e jantar. Exige mais adaptação.</li>
            <li><strong>5:2</strong> — come normal 5 dias da semana e reduz drasticamente a caloria (cerca de 500-600 kcal) em 2 dias não consecutivos.</li>
          </ul>
          <p>
            Pra quem está começando, o 14:10 ou o 16:8 são os formatos com menos chance de desistência na primeira semana. Protocolos mais agressivos, como o 18:6 ou o OMAD (uma refeição por dia), costumam vir depois de algumas semanas de adaptação, não como ponto de partida.
          </p>

          {/* JANELA */}
          <h2 id="janela">O que comer na janela de alimentação</h2>

          <p>
            A primeira refeição da janela decide o resto do dia. Abrir com proteína e fibra controla a fome muito melhor do que abrir com pão branco e suco de caixinha.
          </p>
          <p>
            Priorize estes grupos dentro da janela:
          </p>
          <ul className="item-list">
            <li><strong>Proteína magra</strong> — frango, peixe, ovos, feijão, tofu. Mantém saciedade e protege a massa muscular.</li>
            <li><strong>Vegetais e folhas</strong> — brócolis, espinafre, couve-flor, tomate. Volume e fibra com poucas calorias.</li>
            <li><strong>Carboidrato integral</strong> — arroz integral, batata-doce, aveia. Energia que não acaba em uma hora.</li>
            <li><strong>Gorduras boas</strong> — azeite, abacate, castanhas. Ajudam na saciedade e na absorção de vitaminas.</li>
          </ul>
          <p>
            Um erro comum: quebrar o jejum com fome e comer o primeiro doce que aparecer na cozinha. Fome real pede comida de verdade, não açúcar rápido que passa em uma hora e meia.
          </p>

          {/* EVITAR */}
          <h2 id="evitar">O que evitar na janela de alimentação</h2>

          <p>
            Jejuar o dia inteiro e depois comer o que o estômago mandar na janela livre é a forma mais rápida de não ver resultado nenhum. O corpo não distingue "mereço" de "excesso calórico".
          </p>
          <p>
            Evite concentrar a janela em ultraprocessados — biscoito, refrigerante, fast food, molho pronto. Esses alimentos somam caloria rápido e entregam pouca saciedade, o que leva direto pro ciclo de fome-exagero-culpa.
          </p>
          <p>
            Também vale desconfiar de "recompensa por ter jejuado". Dezesseis horas sem comer não autorizam uma pizza família sozinha. A conta calórica do dia continua existindo, só mudou de horário.
          </p>

          {/* CARDÁPIO 7 DIAS */}
          <h2 id="cardapio-7-dias">Cardápio de 7 dias pra copiar</h2>

          <p>
            Exemplo prático pra janela 12h–20h (protocolo 16:8), com duas refeições principais por dia. Ajuste porção conforme seu objetivo e substitua o que não tiver na sua despensa.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <span className="tip-num">1</span>
              <div className="tip-body">
                <strong>Segunda</strong>
                <span>Almoço: frango grelhado, arroz integral, brócolis. Jantar: omelete de 3 ovos com espinafre e tomate.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">2</span>
              <div className="tip-body">
                <strong>Terça</strong>
                <span>Almoço: feijão, arroz, salada de folhas com azeite. Jantar: peixe assado com batata-doce e abobrinha.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">3</span>
              <div className="tip-body">
                <strong>Quarta</strong>
                <span>Almoço: carne moída com legumes refogados e quinoa. Jantar: iogurte natural com aveia e banana.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">4</span>
              <div className="tip-body">
                <strong>Quinta</strong>
                <span>Almoço: tofu grelhado com arroz e couve-flor. Jantar: sopa de lentilha com legumes.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">5</span>
              <div className="tip-body">
                <strong>Sexta</strong>
                <span>Almoço: peito de frango com purê de batata-doce e salada verde. Jantar: ovos mexidos com queijo e tomate.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">6</span>
              <div className="tip-body">
                <strong>Sábado</strong>
                <span>Almoço livre dentro da janela, com proteína e vegetal no prato. Jantar: salada completa com grão-de-bico e atum.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">7</span>
              <div className="tip-body">
                <strong>Domingo</strong>
                <span>Almoço: feijão preto, arroz, legumes assados. Jantar: sanduíche de pão integral com peito de peru e salada.</span>
              </div>
            </li>
          </ol>

          <div className="blog-inline-cta">
            <p>Esse cardápio também cabe no <em>cardápio semanal</em> do Mise, pronto pra virar lista.</p>
            <a href="/pt/funcionalidades/cardapio-semanal" className="btn btn-primary">Ver cardápio semanal</a>
          </div>

          {/* LISTA DE COMPRAS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mãos escrevendo uma lista de compras em bloco de notas na cozinha"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: cottonbro studio / Pexels</p>
          </div>

          <h2 id="lista-compras" className="img-above">Como virar isso em lista de compras</h2>

          <p>
            Um cardápio de 7 dias só funciona se os ingredientes estiverem em casa na hora de abrir a janela. Jejum intermitente com <a href="/pt/funcionalidades/despensa">despensa</a> vazia termina igual: pedido de delivery.
          </p>
          <p>
            Separe os ingredientes recorrentes — ovos, frango, arroz integral, folhas, azeite — e coloque na <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> antes de ir ao mercado, não durante. Decidir o que comprar com fome, na porta do supermercado, é como escrever a lista de propósito errado.
          </p>
          <p>
            Com o cardápio da semana pronto, a lista sai praticamente sozinha: cada refeição vira um grupo de itens, e o que já está na despensa não entra duas vezes.
          </p>

          {/* RISCOS */}
          <h2 id="riscos">Riscos e quem deve evitar</h2>

          <p>
            Jejum intermitente não é indicado pra todo mundo. Gestantes, lactantes e pessoas com diabetes tipo 1 precisam de acompanhamento médico antes de tentar, porque a restrição de horário interfere direto no controle glicêmico.
          </p>
          <p>
            Histórico de transtorno alimentar é outra contraindicação importante — jejum estruturado pode reforçar padrões de restrição que já eram um problema. Quem usa medicação em horário fixo ligado à alimentação também precisa ajustar com o médico antes, não depois.
          </p>
          <p>
            Tontura, irritabilidade forte ou queda de energia que não melhora depois da primeira semana são sinais de que o protocolo escolhido é agressivo demais pro seu corpo agora. Reduzir a janela de jejum não é fracasso, é ajuste.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre cardápio de jejum intermitente</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Jejum intermitente funciona mesmo pra perder peso?</p>
              <p className="faq-a">
                Funciona na medida em que ajuda a comer menos calorias no total, não porque o jejum em si "queima gordura" de forma mágica. Reduzir a janela de alimentação costuma cortar uma refeição do dia sem esforço de contar caloria. Comendo em excesso nas horas livres, o resultado desaparece.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso tomar café da manhã no jejum intermitente?</p>
              <p className="faq-a">
                Pode, desde que caiba na sua janela. No 16:8, muita gente prefere abrir a janela no almoço e fechar à noite, mas não é regra fixa. Se sua fome bate de manhã, monte a janela das 7h às 15h em vez de 12h às 20h.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto tempo de jejum é ideal pra começar?</p>
              <p className="faq-a">
                Comece com 12 horas — basicamente dormir e não lanchar de madrugada — e vá aumentando até o 14:10 ou 16:8. Tentar 16 horas no primeiro dia costuma terminar em fome descontrolada e desistência na mesma semana.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que posso beber durante o jejum sem quebrar?</p>
              <p className="faq-a">
                Água, café preto e chá sem açúcar não quebram o jejum, porque têm calorias próximas de zero. Leite, suco e qualquer bebida com açúcar ou proteína encerram a janela de jejum no primeiro gole.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Jejum intermitente faz perder massa muscular?</p>
              <p className="faq-a">
                Pode acontecer se a proteína na janela for baixa ou o treino de força for abandonado. Comendo proteína suficiente — cerca de 1,6 a 2g por kg de peso — e mantendo exercício, a perda de massa magra fica parecida com a de qualquer dieta com déficit calórico.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quem não deve fazer jejum intermitente?</p>
              <p className="faq-a">
                Gestantes, lactantes, diabéticos tipo 1, pessoas com histórico de transtorno alimentar ou que usam medicação em horário fixo com alimento devem evitar ou fazer só com acompanhamento médico. Crianças e adolescentes também não são indicados.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Fundador do Mise. Faz mercado toda semana e ainda esquece ingrediente às vezes.
                Construiu o app pra resolver a dor que ele mesmo tinha na cozinha.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">Cardápio pronto. Lista pronta. Despensa sob controle.</p>
            <p className="blog-cta-desc">
              Com o Mise, você monta o <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a>, vê o que já tem na despensa e gera a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem repetir item.
            </p>
            <a
              href="https://listinha-puce.vercel.app"
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noopener"
            >
              Comece grátis
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <a href="#top" className="back-to-top" aria-label="Voltar ao topo">Voltar ao topo ↑</a>

        </article>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="/" className="brand">
            <div className="brand-mark">
              <BrandIcon size={20} />
            </div>
            <span className="brand-name">Mise</span>
          </a>
          <p className="footer-copy">© 2026 Mise. Feito com cuidado no Brasil.</p>
          <nav className="footer-links" aria-label="Links do rodapé">
            <a href="/pt/blog" className="footer-link">Blog</a>
            <a href="/pt/funcionalidades" className="footer-link">Funcionalidades</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
