import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Cardápio de jejum intermitente: guia prático de 7 dias',
  description: 'Cardápio de jejum intermitente pra quem cozinha em casa: o que comer na janela de 8h, o que evitar, exemplo de 7 dias e lista de compras pronta pra copiar.',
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
    title: 'Cardápio de jejum intermitente: guia prático de 7 dias',
    description: 'Cardápio de jejum intermitente pra quem cozinha em casa: o que comer na janela de 8h, o que evitar, exemplo de 7 dias e lista de compras pronta pra copiar.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Potes de vidro com milho, azeitonas, tomate e lentilhas organizados para as refeições da semana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cardápio de jejum intermitente: guia prático de 7 dias',
    description: 'Cardápio de jejum intermitente pra quem cozinha em casa: o que comer na janela de 8h, o que evitar, exemplo de 7 dias e lista de compras pronta pra copiar.',
    images: ['https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'O jejum intermitente 16:8 funciona pra quem cozinha em casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Funciona melhor pra quem cozinha em casa do que pra quem depende de restaurante, porque dá pra controlar exatamente o que entra nas duas refeições da janela. O ponto de atenção é planejar: com menos refeições no dia, cada uma precisa render — proteína, gordura boa e vegetal, não só carboidrato rápido.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que posso beber durante as 16 horas de jejum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Água, café puro (sem açúcar ou leite) e chá sem adoçante não quebram o jejum, porque têm zero ou quase zero caloria. Água com gás também vale. O problema começa com qualquer coisa que tenha caloria — leite, açúcar, adoçante calórico, suco, refrigerante.',
      },
    },
    {
      '@type': 'Question',
      name: 'Café com adoçante quebra o jejum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende do adoçante. Estévia e sucralose puras, em quantidade normal, têm efeito calórico e glicêmico insignificante e a maioria dos protocolos considera aceitável. Açúcar, mel ou adoçantes com maltodextrina têm caloria real e quebram o jejum. Na dúvida, café puro é a escolha mais segura.',
      },
    },
    {
      '@type': 'Question',
      name: 'Jejum intermitente emagrece mesmo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Emagrece se o resultado for déficit calórico ao longo da semana — o jejum ajuda porque reduz o número de refeições em que dá pra exagerar. Não é mágica metabólica: comer o dobro nas duas refeições da janela anula o efeito. Funciona como ferramenta de organização, não como atalho.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso treinar em jejum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Treino leve a moderado (caminhada, musculação leve, mobilidade) costuma ser tranquilo em jejum, especialmente perto do fim da janela de jejum. Treino de alta intensidade ou muito longo pode pedir ajuste — treinar logo antes da primeira refeição costuma funcionar melhor do que no meio do jejum mais prolongado.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quem não deve fazer jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Gestantes, lactantes, pessoas com histórico de transtorno alimentar, diabéticos em uso de insulina e crianças não devem fazer jejum intermitente sem acompanhamento médico. Quem tem qualquer condição de saúde controlada por medicação também deve conversar com um profissional antes de mudar o padrão de refeições.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo leva pra o corpo se acostumar ao jejum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A maioria das pessoas relata os primeiros 3-5 dias como os mais difíceis, com fome forte no fim da manhã. Depois de 1-2 semanas de rotina consistente, o apetite costuma se ajustar ao novo horário. Começar com uma janela mais larga (10-12h) e apertar aos poucos ajuda na adaptação.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cardápio de jejum intermitente: guia prático de 7 dias',
  description: 'Cardápio de jejum intermitente pra quem cozinha em casa: o que comer na janela de 8h, o que evitar, exemplo de 7 dias e lista de compras pronta pra copiar.',
  image: 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-28',
  dateModified: '2026-09-28',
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
            <time className="blog-date" dateTime="2026-09-28">28 set. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Jejum intermitente: cardápio de 7 dias pra não improvisar toda manhã
          </h1>
          <p className="blog-desc">
            Pular o café da manhã é a parte fácil. O difícil é chegar ao meio-dia sem ideia do que vai comer nas duas refeições que sobraram. Aqui está um cardápio de jejum intermitente pronto, sem contagem de macro e sem discurso de coach — só o que comer, quando comer e o que colocar na lista.
          </p>

          <div className="answer-box">
            <p>
              <strong>Jejum intermitente</strong> é um padrão alimentar que alterna um período sem comer com uma janela pra refeições — o protocolo mais comum é o <strong>16:8</strong>: 16 horas de jejum e 8 horas de janela, geralmente entre meio-dia e 20h.
              Dentro dessa janela cabem normalmente duas refeições principais.
              O cardápio abaixo cobre os 7 dias da semana com exemplos prontos pra copiar.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Potes de vidro com milho, azeitonas, tomate e lentilhas organizados para as refeições da semana"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é jejum intermitente na prática</a></li>
              <li><a href="#o-que-comer">O que comer (e evitar) na janela alimentar</a></li>
              <li><a href="#cardapio">Cardápio de 7 dias</a></li>
              <li><a href="#lista">Lista de compras da semana</a></li>
              <li><a href="#erros">Erros que atrapalham o jejum</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é jejum intermitente na prática</h2>

          <p>
            Jejum intermitente não define o que você come. Define quando. O protocolo mais popular é o 16:8: você passa 16 horas sem comer e concentra as refeições numa janela de 8 horas — geralmente das 12h às 20h, encaixando o fim do jantar antes de dormir e o início do jejum durante a noite, que já é sem comer mesmo.
          </p>
          <p>
            Na prática, isso quer dizer pular o café da manhã e comer duas refeições principais: uma por volta do meio-dia, outra no fim da tarde ou começo da noite. Quem prefere treinar cedo costuma adiantar a janela — 10h às 18h, por exemplo. O horário importa menos do que a consistência.
          </p>
          <p>
            A parte que ninguém avisa: pular o café da manhã é fácil depois da primeira semana. O que continua difícil é decidir, todo santo dia, o que vai nas duas refeições que restaram. Com menos refeições, cada uma carrega mais peso — errar o almoço não tem jantar de sobra pra compensar.
          </p>
          <p>
            Pesquisa da Nielsen (Brasil, 2022) mostra que 62% dos brasileiros fazem mercado sem lista nenhuma. Juntando isso com um jejum que reduz suas refeições de cinco pra duas, a fadiga de decisão dobra de tamanho. Este cardápio resolve isso antes de você abrir a geladeira com fome.
          </p>

          {/* O QUE COMER */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mesa com fatias de maçã, tabela de calorias e copo de água — controle da janela alimentar do jejum"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Spencer Stone / Pexels</p>
          </div>

          <h2 id="o-que-comer" className="img-above">O que comer (e evitar) na janela alimentar</h2>

          <p>
            Com duas refeições no lugar de três ou quatro, cada prato precisa segurar fome por mais tempo. Proteína e gordura boa fazem esse trabalho melhor do que carboidrato refinado sozinho.
          </p>

          <ul className="item-list">
            <li><strong>Proteínas</strong> — ovo, frango, carne, peixe, queijo, iogurte natural. A base de saciedade de cada refeição.</li>
            <li><strong>Gorduras boas</strong> — azeite, abacate, castanhas, sementes. Seguram fome até a próxima janela.</li>
            <li><strong>Vegetais e fibras</strong> — folhas, legumes, verduras. Volume no prato sem exagerar em caloria.</li>
            <li><strong>Carboidratos de verdade</strong> — arroz, batata-doce, feijão, em quantidade moderada. Combustível, não vilão.</li>
            <li><strong>Água, café e chá sem açúcar</strong> — únicos líquidos que não quebram o jejum fora da janela.</li>
          </ul>

          <p>
            O que sai do prato durante o jejum não é o açúcar em si — é qualquer coisa que tenha caloria fora da janela. Café com leite, suco, refrigerante, bala, chiclete com açúcar: tudo isso quebra o jejum, mesmo em quantidade pequena.
          </p>
          <p>
            Dentro da janela, a única restrição real é não repetir o erro clássico: compensar 16 horas sem comer com um prato gigante que dobra a fome da refeição seguinte. Fibra e proteína no início da refeição ajudam a não fazer isso.
          </p>

          {/* CARDÁPIO 7 DIAS */}
          <h2 id="cardapio">Cardápio de 7 dias</h2>

          <p>
            O cardápio abaixo usa a janela das 12h às 20h, com duas refeições por dia. Ajuste o horário pra sua rotina — o que importa é manter as 8 horas de janela e repetir os mesmos ingredientes em formatos diferentes, pra não gastar tempo nem dinheiro extra no mercado.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Segunda-feira</strong>
                <span>
                  Refeição 1 (12h): Frango grelhado, arroz e salada de folhas<br />
                  Refeição 2 (19h30): Omelete de queijo com abacate
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Terça-feira</strong>
                <span>
                  Refeição 1 (12h): Carne moída, feijão e abobrinha refogada<br />
                  Refeição 2 (19h30): Iogurte natural com castanhas e ovo cozido
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Quarta-feira</strong>
                <span>
                  Refeição 1 (12h): Tilápia grelhada, batata-doce e brócolis<br />
                  Refeição 2 (19h30): Wrap de frango desfiado com salada
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Quinta-feira</strong>
                <span>
                  Refeição 1 (12h): Frango ao curry com arroz<br />
                  Refeição 2 (19h30): Omelete de espinafre com queijo
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Sexta-feira</strong>
                <span>
                  Refeição 1 (12h): Carne assada, feijão e couve refogada<br />
                  Refeição 2 (19h30): Salada de atum com azeite e ovo
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Sábado</strong>
                <span>
                  Refeição 1 (12h): Hambúrguer caseiro sem pão com salada<br />
                  Refeição 2 (19h30): Peixe assado com legumes no forno
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Domingo</strong>
                <span>
                  Refeição 1 (12h): Frango assado, arroz e vagem<br />
                  Refeição 2 (19h30): Omelete de tomate e queijo
                </span>
              </div>
            </li>
          </ol>

          <p>
            Troque qualquer proteína por outra que você já tem em casa — o formato importa mais do que o ingrediente exato. Pra montar esse cardápio direto no app e já gerar a lista de compras da semana, o{' '}
            <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> do Mise faz isso automaticamente.
          </p>

          {/* LISTA DE COMPRAS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mulher escrevendo lista de compras num caderno sobre a bancada da cozinha"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="lista" className="img-above">Lista de compras da semana</h2>

          <p>
            A lista abaixo cobre os sete dias do cardápio acima, pra uma pessoa. Dobre as quantidades se for pra duas.
          </p>

          <ul className="item-list">
            <li><strong>Proteínas</strong> — frango (1kg), carne moída (500g), tilápia (2 filés), atum em lata (2 latas), ovos (1 dúzia), peixe pra assar (2 filés)</li>
            <li><strong>Laticínios</strong> — queijo, iogurte natural</li>
            <li><strong>Carboidratos</strong> — arroz, feijão, batata-doce, pão de wrap</li>
            <li><strong>Vegetais</strong> — folhas verdes, brócolis, couve, vagem, abobrinha, tomate</li>
            <li><strong>Extras</strong> — abacate, castanhas, azeite, curry em pó</li>
          </ul>

          <p>
            Pra não esquecer o que já tem em casa antes de sair comprando tudo de novo, confira a{' '}
            <a href="/pt/funcionalidades/despensa">despensa</a> no Mise e transforme só o que falta numa{' '}
            <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> — sem duplicar arroz que já está no armário.
          </p>

          {/* ERROS */}
          <h2 id="erros">Erros que atrapalham o jejum</h2>

          <p>
            A maioria dos tropeços no jejum intermitente não é sobre força de vontade. É sobre planejamento — as mesmas decisões de sempre, só que com menos tempo pra tomá-las.
          </p>

          <ul className="item-list">
            <li><strong>Quebrar o jejum com café adoçado</strong> — o açúcar entra na conta mesmo em uma colher.</li>
            <li><strong>Chegar com fome extrema na primeira refeição</strong> — resultado quase sempre é exagero no prato e mal-estar depois.</li>
            <li><strong>Treinar pesado sem ajustar horário</strong> — treino intenso no fim do jejum prolongado costuma pesar mais do que ajudar.</li>
            <li><strong>Não ter nada pronto na despensa</strong> — decidir o cardápio com fome é receita pra pedir delivery.</li>
            <li><strong>Mudar a janela todo dia</strong> — o corpo se adapta a rotina, não a horário aleatório.</li>
          </ul>

          <p>
            A janela de 8 horas não é rígida como parece no papel. O que faz diferença de verdade é repetir o mesmo horário dia após dia — o resto se ajusta sozinho depois de uma ou duas semanas.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre jejum intermitente</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">O jejum intermitente 16:8 funciona pra quem cozinha em casa?</p>
              <p className="faq-a">
                Funciona melhor do que pra quem depende de restaurante, porque dá pra controlar exatamente o que entra nas duas refeições da janela. O ponto de atenção é planejar: com menos refeições, cada uma precisa render — proteína, gordura boa e vegetal, não só carboidrato rápido.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que posso beber durante as 16 horas de jejum?</p>
              <p className="faq-a">
                Água, café puro e chá sem adoçante não quebram o jejum, porque têm zero ou quase zero caloria. Água com gás também vale. O problema começa com qualquer coisa que tenha caloria — leite, açúcar, adoçante calórico, suco, refrigerante.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Café com adoçante quebra o jejum?</p>
              <p className="faq-a">
                Depende do adoçante. Estévia e sucralose puras, em quantidade normal, têm efeito calórico insignificante e a maioria dos protocolos considera aceitável. Açúcar e mel têm caloria real e quebram o jejum. Na dúvida, café puro é a escolha mais segura.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Jejum intermitente emagrece mesmo?</p>
              <p className="faq-a">
                Emagrece se o resultado for déficit calórico ao longo da semana — o jejum ajuda porque reduz o número de refeições em que dá pra exagerar. Não é mágica metabólica: comer o dobro nas duas refeições da janela anula o efeito.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso treinar em jejum?</p>
              <p className="faq-a">
                Treino leve a moderado costuma ser tranquilo em jejum, especialmente perto do fim da janela de jejum. Treino de alta intensidade pode pedir ajuste — treinar logo antes da primeira refeição costuma funcionar melhor.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quem não deve fazer jejum intermitente?</p>
              <p className="faq-a">
                Gestantes, lactantes, pessoas com histórico de transtorno alimentar, diabéticos em uso de insulina e crianças não devem fazer jejum intermitente sem acompanhamento médico. Quem tem condição de saúde controlada por medicação também deve consultar um profissional antes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto tempo leva pra o corpo se acostumar ao jejum?</p>
              <p className="faq-a">
                A maioria relata os primeiros 3-5 dias como os mais difíceis, com fome forte no fim da manhã. Depois de 1-2 semanas de rotina consistente, o apetite costuma se ajustar. Começar com janela mais larga (10-12h) e apertar aos poucos ajuda.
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
            <p className="blog-cta-title">Cardápio da semana pronto. Lista de compras também.</p>
            <p className="blog-cta-desc">
              Com o Mise, você monta o <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> e a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sai sozinha, cruzando com o que já tem na despensa.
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
