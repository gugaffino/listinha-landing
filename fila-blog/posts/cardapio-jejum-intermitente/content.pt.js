import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Cardápio de jejum intermitente: o que comer e quando',
  description: 'Cardápio de jejum intermitente com exemplos prontos pra 16:8, 18:6 e 5:2, o que comer na janela de alimentação, o que quebra o jejum e como montar a lista.',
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
    title: 'Cardápio de jejum intermitente: o que comer e quando',
    description: 'Exemplos prontos pra 16:8, 18:6 e 5:2, o que comer na janela de alimentação e o que quebra o jejum.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200',
        width: 1200,
        height: 630,
        alt: 'Mesa de madeira com fatias de maçã, copo de água e anotações de plano alimentar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cardápio de jejum intermitente: o que comer e quando',
    description: 'Exemplos prontos pra 16:8, 18:6 e 5:2, o que comer na janela de alimentação e o que quebra o jejum.',
    images: ['https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Café da manhã quebra o jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Café preto sem açúcar não quebra o jejum — é basicamente água com sabor e cafeína. Café com leite, açúcar ou adoçante calórico quebra, porque entrega caloria pro corpo antes da janela de alimentação abrir.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso treinar em jejum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Treino leve ou moderado em jejum funciona pra maioria das pessoas depois de um período de adaptação. Treino pesado costuma render mais perto da janela de alimentação ou logo depois da primeira refeição, principalmente pra quem está começando.',
      },
    },
    {
      '@type': 'Question',
      name: 'Jejum intermitente é seguro pra todo mundo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Gestantes, lactantes, menores de 18 anos, pessoas com diabetes ou histórico de transtorno alimentar e quem usa insulina ou outros medicamentos que dependem do horário das refeições não devem começar sem acompanhamento médico ou nutricional. Fora esses casos, ainda vale conversar com um profissional antes de mudar a rotina alimentar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo pra ver resultado com jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Varia de pessoa pra pessoa, mas mudanças costumam aparecer nas primeiras 2 a 4 semanas — desde que a janela de alimentação não vire compensação calórica pelo tempo em jejum.',
      },
    },
    {
      '@type': 'Question',
      name: 'Preciso contar caloria durante o jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não é obrigatório, mas ajuda nas primeiras semanas pra calibrar o tamanho das refeições dentro da janela. Depois que você pega o jeito de montar o prato, a régua vira o olho.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual o melhor horário pra começar a janela de alimentação?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O horário que encaixa na sua rotina de verdade. A maioria abre a janela ao meio-dia e fecha à noite, mas não existe horário universalmente certo — o que importa é conseguir manter a mesma janela na maioria dos dias.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra fazer jejum intermitente sem seguir uma dieta específica?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. O jejum intermitente é sobre horário, não sobre proibir um grupo de alimento. Funciona junto com o cardápio de sempre — o ajuste é na quantidade e no momento das refeições, não necessariamente no cardápio.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cardápio de jejum intermitente: o que comer e quando',
  description: 'Cardápio de jejum intermitente com exemplos prontos pra 16:8, 18:6 e 5:2, o que comer na janela de alimentação, o que quebra o jejum e como montar a lista.',
  image: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200',
  datePublished: '__DATE_ISO__',
  dateModified: '__DATE_ISO__',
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
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_PT__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Jejum intermitente: como montar o cardápio da sua janela de alimentação
          </h1>
          <p className="blog-desc">
            Jejum intermitente não é sobre o que você tira do prato. É sobre quando o prato aparece.
            O erro mais comum não é errar o horário — é abrir a janela de alimentação sem plano
            nenhum e deixar qualquer coisa virar a primeira refeição do dia.
          </p>

          <div className="answer-box">
            <p>
              Um <strong>cardápio de jejum intermitente</strong> organiza o que você come dentro
              da janela de alimentação — nunca o que come em jejum, porque em jejum não se come
              nada. Os protocolos mais comuns são <strong>16:8, 18:6 e 5:2</strong>; o que muda
              entre eles é o tamanho da janela, não a lista de ingredientes.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200"
            alt="Mesa de madeira com fatias de maçã, copo de água e anotações de plano alimentar"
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
              <li><a href="#o-que-e">O que é jejum intermitente, na prática</a></li>
              <li><a href="#protocolos">Os protocolos mais comuns (16:8, 18:6, 5:2, OMAD)</a></li>
              <li><a href="#o-que-comer">O que comer na janela de alimentação</a></li>
              <li><a href="#quebra-jejum">O que quebra o jejum (e o que não quebra)</a></li>
              <li><a href="#dia-exemplo">Cardápio de um dia, na prática</a></li>
              <li><a href="#semana">Cardápio da semana pra copiar</a></li>
              <li><a href="#erros">Erros comuns de quem está começando</a></li>
              <li><a href="#lista">Lista de compras pra sustentar o jejum</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é jejum intermitente, na prática</h2>

          <p>
            Jejum intermitente não corta grupo de alimento. Corta o relógio. Você não deixa de
            comer arroz, feijão ou pão — você concentra as refeições numa parte do dia e passa o
            resto sem comer nada além de água, café preto e chá sem açúcar.
          </p>
          <p>
            A confusão mais comum é tratar jejum intermitente como se fosse uma dieta com regra
            de ingrediente, tipo low carb ou vegetariana. Não é. É um horário. O que você come
            dentro da janela ainda segue as mesmas regras de sempre — proteína, vegetal, gordura
            boa, carboidrato na medida certa.
          </p>
          <p>
            A fome não costuma ser o maior problema de quem começa. O maior problema é chegar
            ao meio-dia com fome, abrir a geladeira sem plano nenhum e deixar qualquer coisa
            virar almoço — inclusive aquele pão que sobrou do fim de semana. Um cardápio pronto
            resolve exatamente essa hora.
          </p>

          {/* PROTOCOLOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12955498/pexels-photo-12955498.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Close-up de legumes frescos variados, incluindo alface e beterraba, num mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Atlantic Ambience / Pexels</p>
          </div>

          <h2 id="protocolos" className="img-above">Os protocolos mais comuns (16:8, 18:6, 5:2, OMAD)</h2>
          <p>
            Todos os protocolos fazem a mesma coisa — organizam o dia em janela de jejum e janela
            de alimentação. O que muda é o tamanho de cada uma.
          </p>

          <div className="profile-grid">
            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <span className="profile-card-name">16:8</span>
              </div>
              <ul>
                <li>16h de jejum, 8h de janela de alimentação</li>
                <li>O mais comum e o mais fácil de manter</li>
                <li>Pula o café da manhã ou o jantar — não os dois</li>
                <li>Bom ponto de partida pra quem nunca fez jejum</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                </div>
                <span className="profile-card-name">18:6</span>
              </div>
              <ul>
                <li>18h de jejum, 6h de janela de alimentação</li>
                <li>Versão mais apertada do 16:8</li>
                <li>Cabe almoço e jantar, quase sem espaço pra lanche</li>
                <li>Melhor depois de algumas semanas de adaptação</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <span className="profile-card-name">5:2</span>
              </div>
              <ul>
                <li>5 dias de alimentação normal, 2 dias de restrição forte</li>
                <li>Não precisa jejuar todo dia — pensa em semana, não em hora</li>
                <li>Os 2 dias não precisam ser seguidos</li>
                <li>Exige planejar a semana, não só o dia</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                    <path d="M7 2v20" />
                    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                  </svg>
                </div>
                <span className="profile-card-name">OMAD</span>
              </div>
              <ul>
                <li>Uma refeição por dia, janela de alimentação de ~1h</li>
                <li>A versão mais radical dos protocolos comuns</li>
                <li>Não é ponto de partida — é pra quem já testou outros antes</li>
                <li>Exige refeição bem calculada, não dá pra improvisar</li>
              </ul>
            </div>
          </div>

          {/* O QUE COMER */}
          <h2 id="o-que-comer">O que comer na janela de alimentação</h2>
          <p>
            O jejum resolve o horário. Não resolve o prato. Quando a janela abre, o que entra
            nela ainda decide se a fome volta em uma hora ou se você atravessa o resto do dia
            sem pensar em comida.
          </p>
          <ul className="item-list">
            <li><strong>Proteína em toda refeição</strong> — 25 a 40 g por prato (ovo, frango, carne, peixe, iogurte natural). É o que segura a saciedade até a próxima janela abrir.</li>
            <li><strong>Metade do prato em vegetais</strong> — folhas, legumes, o que sobrou da feira. Cobrem fibra e micronutriente sem custar espaço de estômago.</li>
            <li><strong>Gordura boa com moderação</strong> — azeite, abacate, castanhas. Ajuda a segurar a fome sem deixar a refeição pesada.</li>
            <li><strong>Carboidrato de qualidade, não zero</strong> — arroz, batata-doce, aveia, em quantidade que caiba no resto do dia.</li>
            <li><strong>Água, café preto e chá sem açúcar</strong> — inclusive fora da janela. Hidratação farta ajuda a atravessar o jejum sem confundir sede com fome.</li>
          </ul>
          <p>
            Jejum intermitente não é desculpa pra compensar 8 horas de janela fechada com duas
            fatias de pizza e um brigadeiro. O relógio muda. A conta calórica continua a mesma.
          </p>

          {/* O QUE QUEBRA O JEJUM */}
          <h2 id="quebra-jejum">O que quebra o jejum (e o que não quebra)</h2>
          <p>
            A regra prática é simples: qualquer coisa com caloria relevante quebra o jejum.
            O resto, geralmente não.
          </p>

          <h3>Não quebra o jejum</h3>
          <ul className="item-list">
            <li>Água, com ou sem gás</li>
            <li>Café preto, sem açúcar e sem leite</li>
            <li>Chá sem açúcar</li>
            <li>Água com uma rodela de limão</li>
          </ul>

          <h3>Quebra o jejum</h3>
          <ul className="item-list">
            <li>Café com leite ou açúcar</li>
            <li>Suco de fruta, mesmo sem açúcar adicionado</li>
            <li>Refrigerante comum (o "zero" quase não tem caloria, mas muitos protocolos também cortam)</li>
            <li>Chiclete com açúcar</li>
            <li>Qualquer coisa que você comeu pensando "é só um pedacinho"</li>
          </ul>

          <div className="blog-inline-cta">
            <p>Montar cardápio virou planilha mental. <em>Não devia.</em></p>
            <a href="https://listinha-puce.vercel.app" className="btn btn-primary" target="_blank" rel="noopener">
              Comece grátis →
            </a>
          </div>

          {/* CARDÁPIO DE UM DIA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Marmitas coloridas com grão-de-bico, azeitonas, tomate e lentilha para refeições saudáveis"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="dia-exemplo" className="img-above">Cardápio de um dia, na prática (16:8)</h2>
          <p>
            Um exemplo de dia real com janela de alimentação das 12h às 20h — o formato mais
            comum de quem está começando.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Horário</th>
                <th>Refeição</th>
                <th>O que entra</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>12h</td>
                <td>Primeira refeição</td>
                <td>Salada de folhas, 2 ovos cozidos, abacate</td>
              </tr>
              <tr>
                <td>15h30</td>
                <td>Lanche</td>
                <td>Iogurte natural com castanhas</td>
              </tr>
              <tr>
                <td>19h30</td>
                <td>Última refeição da janela</td>
                <td>Frango grelhado, arroz, brócolis no alho e óleo</td>
              </tr>
              <tr>
                <td>20h em diante</td>
                <td>Janela de jejum</td>
                <td>Água, chá, café preto se precisar</td>
              </tr>
            </tbody>
          </table>

          {/* CARDÁPIO DA SEMANA */}
          <h2 id="semana">Cardápio da semana pra copiar</h2>
          <p>
            O cardápio abaixo assume duas refeições principais por dia, dentro da janela de
            alimentação do protocolo 16:8. Adapte o horário pro seu protocolo — a lógica do
            prato continua a mesma.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Segunda-feira</strong>
                <span>
                  R1: Omelete de espinafre e queijo com salada<br />
                  R2: Frango grelhado com legumes salteados
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Terça-feira</strong>
                <span>
                  R1: Iogurte natural com granola sem açúcar e fruta<br />
                  R2: Carne moída com abobrinha e arroz integral
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Quarta-feira</strong>
                <span>
                  R1: Salada de folhas com atum e ovo<br />
                  R2: Peixe assado com batata-doce e brócolis
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Quinta-feira</strong>
                <span>
                  R1: Panqueca de aveia com pasta de amendoim<br />
                  R2: Frango desfiado com purê de mandioquinha e vagem
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Sexta-feira</strong>
                <span>
                  R1: Wrap de frango com salada<br />
                  R2: Hambúrguer caseiro sem pão com batata-doce assada
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Sábado</strong>
                <span>
                  R1: Ovos mexidos com tomate e queijo<br />
                  R2: Costelinha assada com repolho refogado
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Domingo</strong>
                <span>
                  R1: Tapioca com queijo e ovo<br />
                  R2: Peixe grelhado com arroz e salada
                </span>
              </div>
            </li>
          </ol>

          <p>
            Este cardápio pode — e deve — ser adaptado ao que você tem na despensa e ao que
            está na promoção da semana. Pra montar o seu{' '}
            <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a>{' '}
            e já gerar a lista de compras automática, o Mise faz isso.
          </p>

          {/* ERROS COMUNS */}
          <h2 id="erros">Erros comuns de quem está começando</h2>
          <p>
            A maior parte de quem desiste do jejum intermitente na primeira semana não desiste
            por fome. Desiste por falta de plano na hora em que a janela abre.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Compensar a janela fechada comendo demais na aberta</strong>
                <span>
                  Jejuar 16 horas não abre licença pra comer o dia inteiro em 8. A conta
                  calórica continua valendo — só muda a hora em que ela acontece.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Treinar pesado em jejum sem se adaptar antes</strong>
                <span>
                  As primeiras semanas pedem treino leve. O corpo ainda está aprendendo a
                  funcionar sem a refeição que você tirou da manhã.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Confundir sede com fome</strong>
                <span>
                  Parte da fome das primeiras horas de jejum pode ser sede.
                  Um copo de água resolve mais do que parece.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Achar que café com muito leite ainda é jejum</strong>
                <span>
                  Não é. Café com leite tem caloria suficiente pra quebrar o jejum — o corpo
                  não faz distinção entre "café da manhã" e "bebida que carrega proteína e gordura".
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Não ter nada pronto quando a janela abre</strong>
                <span>
                  Chegar com fome numa cozinha sem plano é a receita pra qualquer coisa virar
                  a primeira refeição do dia — inclusive o que não estava nos planos.
                </span>
              </div>
            </li>
          </ol>

          {/* LISTA DE COMPRAS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Mulher escrevendo em um caderno sobre a bancada da cozinha"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="lista" className="img-above">Lista de compras pra sustentar o jejum intermitente</h2>
          <p>
            O jejum intermitente não exige ingrediente especial. Exige ter em casa o que garante
            proteína e vegetal prontos na hora em que a janela abre — porque é exatamente essa
            hora que decide se o cardápio se mantém ou vira delivery.
          </p>
          <ul className="item-list">
            <li>Ovos, frango e uma proteína de peixe ou carne pra revezar durante a semana</li>
            <li>Iogurte natural e castanhas pro lanche entre as duas refeições</li>
            <li>Folhas e legumes que aguentam a semana — brócolis, abobrinha, cenoura</li>
            <li>Arroz integral, batata-doce ou aveia pro carboidrato de qualidade</li>
            <li>Azeite, abacate e um punhado de oleaginosas</li>
          </ul>
          <p>
            Quem conecta a{' '}
            <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a>{' '}
            ao que já tem na{' '}
            <a href="/pt/funcionalidades/despensa">despensa</a>{' '}
            evita comprar frango pra segunda-feira e descobrir na quinta que ainda tinha um pacote
            fechado no fundo do freezer. Se quiser ir além do jejum intermitente, o{' '}
            <a href="/pt/blog/cardapio-semanal-simples-caseiro">guia de cardápio semanal simples</a>{' '}
            mostra como montar a semana inteira sem decidir tudo de última hora.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre cardápio de jejum intermitente</h2>

          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Café da manhã quebra o jejum intermitente?</p>
              <p className="faq-a">
                Café preto sem açúcar <strong>não</strong> quebra o jejum — é basicamente água
                com sabor e cafeína. Café com leite, açúcar ou adoçante calórico quebra, porque
                entrega caloria antes da janela de alimentação abrir.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso treinar em jejum?</p>
              <p className="faq-a">
                Treino leve ou moderado em jejum funciona pra maioria das pessoas depois de um
                período de adaptação. Treino pesado costuma render mais perto da janela de
                alimentação ou logo depois da primeira refeição, principalmente pra quem está começando.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Jejum intermitente é seguro pra todo mundo?</p>
              <p className="faq-a">
                Não. <strong>Gestantes, lactantes, menores de 18 anos, pessoas com diabetes ou histórico de transtorno alimentar</strong> e quem usa insulina ou outros medicamentos que dependem do horário das refeições
                não devem começar sem acompanhamento médico ou nutricional.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto tempo pra ver resultado com jejum intermitente?</p>
              <p className="faq-a">
                Varia de pessoa pra pessoa, mas mudanças costumam aparecer nas primeiras{' '}
                <strong>2 a 4 semanas</strong> — desde que a janela de alimentação não vire
                compensação calórica pelo tempo em jejum.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Preciso contar caloria durante o jejum intermitente?</p>
              <p className="faq-a">
                Não é obrigatório, mas ajuda nas primeiras semanas pra calibrar o tamanho das
                refeições dentro da janela. Depois que você pega o jeito de montar o prato, a
                régua vira o olho.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual o melhor horário pra começar a janela de alimentação?</p>
              <p className="faq-a">
                O horário que encaixa na sua rotina de verdade. A maioria abre a janela ao
                meio-dia e fecha à noite, mas não existe horário universalmente certo — o que
                importa é manter a mesma janela na maioria dos dias.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra fazer jejum intermitente sem seguir uma dieta específica?</p>
              <p className="faq-a">
                Sim. O jejum intermitente é sobre <strong>horário</strong>, não sobre proibir um
                grupo de alimento. Funciona junto com o cardápio de sempre — o ajuste é na
                quantidade e no momento das refeições.
              </p>
            </li>
          </ul>

          {/* AUTHOR */}
          <div className="blog-author">
            <div className="blog-author-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Criador do Mise. Já tentou jejum intermitente e descobriu que o difícil não é
                não comer — é saber o que cozinhar quando a janela abre.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              Chega de decidir o cardápio às pressas.<br />
              <em>Usa o Mise.</em>
            </h2>
            <p>
              Monta o cardápio da semana, gera a lista de compras automática e sabe exatamente
              o que cozinhar quando a janela de alimentação abrir.
            </p>
            <div className="actions">
              <a
                href="https://listinha-puce.vercel.app"
                className="btn btn-on-dark btn-lg"
                target="_blank"
                rel="noopener"
              >
                Comece grátis
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <a href="#top" className="back-to-top" aria-label="Voltar ao topo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            Voltar ao topo
          </a>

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
          <span className="footer-copy">© 2026 Mise</span>
          <a href="/pt/blog" className="footer-link">Blog</a>
        </div>
      </footer>
    </>
  )
}
