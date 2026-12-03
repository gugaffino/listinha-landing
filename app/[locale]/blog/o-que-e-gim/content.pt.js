import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'O que é gim: tipos, como beber e como guardar em casa',
  description: 'Gim é destilado aromatizado com zimbro, base da gim-tônica. Veja os tipos, a diferença com a vodka, como usar na cozinha e como comprar e guardar bem.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
    },
  },
  openGraph: {
    title: 'O que é gim: tipos, como beber e como guardar em casa',
    description: 'Gim é destilado aromatizado com zimbro, base da gim-tônica. Veja os tipos, a diferença com a vodka, como usar na cozinha e como comprar e guardar bem.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
    images: [
      {
        url: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Três coquetéis de gim guarnecidos com rodelas de limão e flores sobre um balcão de bar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'O que é gim: tipos, como beber e como guardar em casa',
    description: 'Gim é destilado aromatizado com zimbro, base da gim-tônica. Veja os tipos, a diferença com a vodka, como usar na cozinha e como comprar e guardar bem.',
    images: ['https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Gim precisa ir na geladeira?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não precisa. Com cerca de 40% de teor alcoólico, o gim se conserva sozinho em temperatura ambiente, longe de luz direta e calor excessivo. Alguns bares gelam a garrafa pra servir mais frio, mas isso é escolha de sabor, não necessidade de conservação.',
      },
    },
    {
      '@type': 'Question',
      name: 'Gim vencido faz mal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Gim não vence no sentido de estragar ou ficar impróprio pro consumo — o teor alcoólico alto impede a proliferação de micro-organismos. O que acontece com o tempo, principalmente depois de aberto, é perda de aroma dos botânicos. Fica sem graça, não perigoso.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre gim e genebra (jenever)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Genebra (jenever) é a bebida holandesa que deu origem ao gim moderno. Tem base de malte mais presente, sabor mais robusto e lembra um destilado de grãos encorpado. O gim inglês, que se popularizou depois, é mais seco e com o zimbro em primeiro plano. São parentes, não a mesma bebida.',
      },
    },
    {
      '@type': 'Question',
      name: 'Gim tônica engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Uma dose de gim tem poucas calorias — a água tônica é que carrega o açúcar. Uma gim-tônica tradicional gira em torno de 150-180 calorias, a maior parte vindo da tônica comum. Trocar por tônica zero açúcar corta boa parte disso sem mudar o sabor principal.',
      },
    },
    {
      '@type': 'Question',
      name: 'Gim nacional é tão bom quanto importado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Em vários casos, sim — e às vezes é mais interessante. O gim nacional brasileiro cresceu muito na última década, com marcas usando botânicos locais que nenhum gim europeu consegue replicar. Preço também ajuda: custa menos da metade do que um importado de qualidade parecida.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso substituir gim por vodka numa receita de coquetel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende do drink. Num Negroni ou Martini, o zimbro do gim é o sabor principal — trocar por vodka muda completamente a bebida. Em drinks onde o destilado é só base neutra, como um simples drink com suco, a troca funciona melhor. Regra prática: se o gim é protagonista, não troca.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'O que é gim: tipos, como beber e como guardar em casa',
  description: 'Gim é destilado aromatizado com zimbro, base da gim-tônica. Veja os tipos, a diferença com a vodka, como usar na cozinha e como comprar e guardar bem.',
  image: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-03',
  dateModified: '2026-12-03',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'O que é gim', item: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim' },
  ],
}

export default function GimPt() {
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
            <li className="breadcrumb-current" aria-current="page">O que é gim</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-03">03 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Gim: o destilado que virou moda de novo (e como usar direito)
          </h1>
          <p className="blog-desc">
            Todo bar tem uma carta de gim hoje em dia. Poucas pessoas sabem por que a garrafa cheia de mato no rótulo custa três vezes mais que a outra, e menos gente ainda sabe que gim não precisa ficar só no copo. Aqui está o essencial, sem enrolação de sommelier.
          </p>

          <div className="answer-box">
            <p>
              <strong>Gim</strong> é uma bebida destilada aromatizada com <strong>zimbro</strong> — sem essa baga, não é gim, é vodka com nome bonito.
              A base costuma ser álcool neutro de grãos, redestilado com um mix de botânicos que varia de marca pra marca.
              Serve puro, batido em coquetéis clássicos como Negroni e Martini, ou na receita mais popular do Brasil: a gim-tônica.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Três coquetéis de gim guarnecidos com rodelas de limão e flores sobre um balcão de bar"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Dasha Klimova / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é gim</a></li>
              <li><a href="#como-e-feito">Como o gim é feito</a></li>
              <li><a href="#tipos">Tipos de gim</a></li>
              <li><a href="#gim-vodka">Gim ou vodka: qual a diferença</a></li>
              <li><a href="#como-beber">Como beber gim</a></li>
              <li><a href="#na-cozinha">Gim na cozinha</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é gim</h2>

          <p>
            Gim é uma bebida destilada que precisa de uma coisa pra existir: zimbro. É a baga de uma conífera de sabor resinoso e levemente amargo, e ela é obrigatória por definição — sem zimbro em destaque, a bebida não pode se chamar gim, em nenhum país.
          </p>
          <p>
            A base é álcool neutro, normalmente destilado de grãos como cevada, milho ou trigo. Esse álcool passa por uma segunda destilação junto com o zimbro e outros botânicos: casca de laranja e limão, coentro, raiz de angélica, cardamomo, alcaçuz. A combinação exata é segredo de cada marca.
          </p>
          <p>
            O teor alcoólico fica entre 37,5% e 47% na maioria dos rótulos, com boa parte na faixa de 40-43%. Mais forte que vinho, mais suave que um destilado puro sem diluição.
          </p>
          <p>
            A história começa na Holanda do século 17, quando o precursor do gim — a genebra — nasceu como remédio, não como drink de happy hour. Soldados ingleses levaram o gosto pra casa depois de campanhas no continente, e a Inglaterra fez o resto: por volta de 1720, Londres bebia gim em quantidade suficiente pra virar crise social. No Brasil, a bebida virou modinha de bar por volta de 2015 e, diferente de outras modas, não saiu de moda.
          </p>

          {/* COMO É FEITO */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/68563/pexels-photo-68563.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Colheres de madeira com especiarias e botânicos aromáticos sobre uma mesa"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Miguel Á. Padriñán / Pexels</p>
          </div>

          <h2 id="como-e-feito" className="img-above">Como o gim é feito</h2>

          <p>
            O processo tem duas etapas. Primeiro, produz-se o álcool neutro — geralmente por fermentação e destilação de grãos, às vezes de uva ou batata. Esse líquido, por si só, quase não tem sabor.
          </p>
          <p>
            Depois vem a redestilação com botânicos. O método mais comum é colocar o zimbro e os outros ingredientes direto no alambique junto com o álcool, ou suspendê-los numa cesta de vapor pelo qual o álcool passa antes de condensar. O segundo método captura aromas mais delicados e é comum em gins mais florais.
          </p>
          <p>
            No Brasil, a produção de gim artesanal cresceu rápido na última década. Marcas nacionais usam botânicos que nenhum gim europeu tem à disposição — capim-limão, castanha, frutas tropicais — pra criar um perfil de sabor genuinamente brasileiro, não uma cópia do produto importado.
          </p>

          {/* TIPOS */}
          <h2 id="tipos">Tipos de gim</h2>

          <p>
            A prateleira de bebidas confunde qualquer pessoa que nunca comprou gim antes. Os principais estilos:
          </p>
          <ul className="item-list">
            <li><strong>London Dry Gin</strong> — o mais popular e mais vendido. Seco, sem açúcar adicionado depois da destilação, zimbro em primeiro plano. O nome não exige que seja feito em Londres — é um estilo, não uma origem geográfica.</li>
            <li><strong>Old Tom Gin</strong> — versão mais antiga e ligeiramente adocicada, quase desaparecida no século 20 e resgatada por bares de coquetelaria clássica.</li>
            <li><strong>Plymouth Gin</strong> — indicação geográfica protegida: só pode levar esse nome o gim feito na cidade de Plymouth, na Inglaterra. Sabor mais terroso e suave que o London Dry.</li>
            <li><strong>Navy Strength Gin</strong> — teor alcoólico mais alto, geralmente 57%, herança da tradição naval britânica de estocar gim forte o bastante pra não estragar a pólvora se a garrafa vazasse no navio.</li>
            <li><strong>Gin contemporâneo</strong> — categoria mais recente e mais comum entre marcas artesanais, onde outros botânicos (frutas, flores, especiarias) dividem o protagonismo com o zimbro, em vez de ficarem em segundo plano.</li>
          </ul>

          {/* GIM OU VODKA */}
          <h2 id="gim-vodka">Gim ou vodka: qual a diferença</h2>

          <p>
            As duas bebidas costumam sair da mesma base: álcool neutro de grãos. A diferença está no que acontece depois.
          </p>
          <p>
            A vodka é filtrada e trabalhada pra ficar o mais neutra e sem sabor possível — quanto mais limpa, melhor considerada. O gim faz o caminho contrário: pega esse mesmo álcool neutro e o transforma de propósito, infundindo com zimbro e outros botânicos até ganhar personalidade forte.
          </p>
          <p>
            Na prática do copo, isso importa. Vodka é tela em branco — combina com quase tudo porque não traz sabor próprio pra disputar espaço. Gim já chega com opinião formada. Um Negroni sem o amargor herbal do gim simplesmente deixa de ser Negroni.
          </p>

          {/* COMO BEBER */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Dois coquetéis vibrantes com frutas vermelhas e gelo sobre um balcão de bar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Mohamed Olwy / Pexels</p>
          </div>

          <h2 id="como-beber" className="img-above">Como beber gim</h2>

          <p>
            <strong>Gim-tônica.</strong> A receita mais pedida no Brasil. Proporção clássica: 1 parte de gim pra 2-3 partes de{' '}
            <a href="/pt/blog/o-que-e-agua-tonica">água tônica</a>, bastante gelo — cubos grandes derretem mais devagar e não diluem tão rápido — e uma guarnição que combine com os botânicos daquele gim específico: casca de limão pra um mais cítrico, pepino ou alecrim pra um mais herbal.
          </p>
          <p>
            <strong>Negroni.</strong> Partes iguais de gim, Campari e vermute tinto, servido com gelo e uma casca de laranja. Amargo, forte, direto ao ponto.
          </p>
          <p>
            <strong>Martini.</strong> Gim e vermute seco em proporção que varia do gosto de cada um — de 5:1 a praticamente só gim com uma lavada de vermute na taça — servido bem gelado, com azeitona ou casca de limão.
          </p>
          <p>
            <strong>Gin Fizz.</strong> Gim, suco de limão, xarope simple e água com gás, batido com gelo. Mais refrescante, menos amargo.
          </p>
          <p>
            Pedir "aquele gim ali, não sei qual" no balcão de um bar com carta grande costuma resultar num olhar de julgamento silencioso do bartender. Saber pelo menos o estilo já evita a cena.
          </p>

          {/* NA COZINHA */}
          <h2 id="na-cozinha">Gim na cozinha</h2>

          <p>
            Gim não é só coisa de copo. Os botânicos que dão sabor à bebida funcionam bem em preparos salgados e doces.
          </p>
          <p>
            <strong>Salmão marinado.</strong> Uma versão rápida de gravlax usa sal, açúcar, endro e uma dose de gim no lugar do vodka tradicional — o zimbro e a casca cítrica combinam bem com peixe gorduroso.
          </p>
          <p>
            <strong>Frutas maceradas.</strong> Morango ou melão com um fio de gim e um pouco de açúcar, deixados na geladeira por uma hora, ganham um perfume que a fruta sozinha não tem. Funciona bem como base de sobremesa simples.
          </p>
          <p>
            <strong>Redução pra molhos.</strong> Um pouco de gim flambado na frigideira, junto com manteiga e suco de limão, faz um molho rápido pra peixe grelhado — mesma lógica de usar vinho branco, com um toque herbal a mais.
          </p>

          {/* COMPRAR E GUARDAR */}
          <h2 id="comprar-guardar">Como comprar e guardar</h2>

          <p>
            Gim nacional de qualidade fica entre R$ 60 e R$ 150 na maioria dos supermercados e empórios. Rótulos importados premium passam facilmente de R$ 200-500. A diferença de preço nem sempre reflete diferença de qualidade pro seu copo — muito gim nacional compete de igual pra igual com importado bem mais caro.
          </p>
          <p>
            Não precisa refrigerar. Guarde a garrafa em pé, tampa bem fechada, longe de luz direta e calor — armário de cozinha ou bar em casa resolve. O teor alcoólico alto conserva a bebida sozinho; o que se perde com o tempo, principalmente depois de aberta, é intensidade de aroma. Vale organizar o canto do bar do mesmo jeito que você organiza o resto das{' '}
            <a href="/pt/funcionalidades">funcionalidades</a> da cozinha: um lugar fixo, fácil de achar sem precisar procurar.
          </p>
          <p>
            Uma garrafa de 750ml dá pra dezenas de gim-tônicas. Ela não estraga — o problema de garrafa que acaba é sempre outro: acabar rápido demais numa sexta-feira boa.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre gim</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Gim precisa ir na geladeira?</p>
              <p className="faq-a">
                Não precisa. Com cerca de 40% de teor alcoólico, o gim se conserva sozinho em temperatura ambiente, longe de luz direta e calor excessivo. Gelar antes de servir é escolha de sabor, não necessidade de conservação.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Gim vencido faz mal?</p>
              <p className="faq-a">
                Gim não vence no sentido de estragar — o teor alcoólico alto impede a proliferação de micro-organismos. O que acontece com o tempo, principalmente depois de aberto, é perda de aroma dos botânicos. Fica sem graça, não perigoso.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre gim e genebra (jenever)?</p>
              <p className="faq-a">
                Genebra é a bebida holandesa que deu origem ao gim moderno, com base de malte mais presente e sabor mais robusto. O gim inglês, popularizado depois, é mais seco e com o zimbro em primeiro plano. São parentes, não a mesma bebida.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Gim tônica engorda?</p>
              <p className="faq-a">
                Uma dose de gim tem poucas calorias — a água tônica é que carrega o açúcar. Uma gim-tônica tradicional gira em torno de 150-180 calorias. Trocar por tônica zero açúcar corta boa parte disso sem mudar o sabor principal.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Gim nacional é tão bom quanto importado?</p>
              <p className="faq-a">
                Em vários casos, sim. O gim nacional brasileiro cresceu muito na última década, com marcas usando botânicos locais que nenhum gim europeu consegue replicar, e custando menos da metade de um importado equivalente.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso substituir gim por vodka numa receita de coquetel?</p>
              <p className="faq-a">
                Depende do drink. Num Negroni ou Martini, o zimbro é o sabor principal — trocar por vodka muda a bebida por completo. Em drinks onde o destilado é só base neutra, a troca funciona melhor. Se o gim é protagonista, não troca.
              </p>
            </li>
          </ul>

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
                Fundador do Mise. Faz mercado toda semana e ainda esquece ingrediente às vezes.
                Construiu o app pra resolver a dor que ele mesmo tinha na cozinha.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Gim na despensa. Tônica também. Lista pronta pra sexta.</h2>
            <p>
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem esquecer o que acabou.
            </p>
            <div className="actions">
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
          <a href="/pt/blog" className="footer-link">Blog</a>
          <a href="/pt/funcionalidades" className="footer-link">Funcionalidades</a>
        </div>
      </footer>
    </>
  )
}
