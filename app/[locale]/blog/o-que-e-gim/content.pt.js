import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'O que é gim: tipos, como servir e onde comprar no Brasil',
  description: 'Gim é uma bebida destilada aromatizada com zimbro e outros botânicos. Saiba o que é, os tipos como London Dry, como servir gim-tônica e como guardar em casa.',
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
    title: 'O que é gim: tipos, como servir e onde comprar no Brasil',
    description: 'Gim é uma bebida destilada aromatizada com zimbro e outros botânicos. Saiba o que é, os tipos como London Dry, como servir gim-tônica e como guardar em casa.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
    images: [
      {
        url: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Coquetéis com toques cítricos e ervas frescas servidos em taças — estilo gim-tônica',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'O que é gim: tipos, como servir e onde comprar no Brasil',
    description: 'Gim é uma bebida destilada aromatizada com zimbro e outros botânicos. Saiba o que é, os tipos como London Dry, como servir gim-tônica e como guardar em casa.',
    images: ['https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Gim e gin são a mesma bebida?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. "Gim" é a forma aportuguesada de "gin", o nome em inglês da mesma bebida destilada. No rótulo de garrafa nacional geralmente aparece "gim"; em importados e em cardápios de bar, "gin" é mais comum. É a mesma coisa, só muda a grafia.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre gim e vodca?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Vodca é destilada e filtrada para ficar o mais neutra possível, sem sabor dominante. Gim parte de uma base parecida, mas depois passa por uma nova destilação com zimbro e outros botânicos, que dão sabor marcante. Vodca é a tela em branco; gim já vem com personalidade.',
      },
    },
    {
      '@type': 'Question',
      name: 'Gim vence? Tem prazo de validade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na prática, não. Por ser uma bebida destilada com alto teor alcoólico, o gim não estraga como vinho ou cerveja. Fechado ou aberto, guardado longe de luz e calor, mantém qualidade por anos. Pode perder um pouco de aroma com o tempo, mas não "azeda".',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual o teor alcoólico do gim?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Varia entre 37,5% e 50% na maioria das garrafas vendidas no Brasil, com a maior parte na faixa de 40-43%. Versões "navy strength" chegam a 57% ou mais. A legislação europeia exige mínimo de 37,5% para um destilado levar o nome London Dry Gin.',
      },
    },
    {
      '@type': 'Question',
      name: 'Gim engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O gim puro tem cerca de 97 kcal em uma dose de 50ml, sem carboidrato e sem açúcar — é destilado, não sobra resíduo doce. Quem engorda o drinque é a água tônica comum, que carrega açúcar. Trocar por tônica zero corta a maior parte das calorias do gim-tônica.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como servir gim-tônica do jeito certo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Proporção clássica: 1 parte de gim para 2-3 partes de água tônica gelada. Coloque bastante gelo primeiro, depois o gim, depois a tônica — nessa ordem, para não perder gás. Finalize com uma casca de limão ou erva que combine com os botânicos do gim escolhido.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual gim escolher para começar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Um London Dry clássico e equilibrado é o ponto de partida mais seguro — sabor limpo, zimbro presente sem exagero, e combina com quase qualquer água tônica. Só depois de conhecer esse perfil vale migrar para um contemporâneo mais floral ou cítrico.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'O que é gim: tipos, como servir e onde comprar no Brasil',
  description: 'Gim é uma bebida destilada aromatizada com zimbro e outros botânicos. Saiba o que é, os tipos como London Dry, como servir gim-tônica e como guardar em casa.',
  image: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-30',
  dateModified: '2026-09-30',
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
            <time className="blog-date" dateTime="2026-09-30">30 set. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Gim: o que é, do zimbro ao copo de gim-tônica
          </h1>
          <p className="blog-desc">
            Todo mundo pede "um gim-tônica" no bar, poucos sabem explicar o que diferencia um London Dry de um contemporâneo — ou por que zimbro é obrigatório e vodca não conta como substituto. Aqui está o essencial sobre gim: o que é, os tipos, como servir e como não errar na compra.
          </p>

          <div className="answer-box">
            <p>
              <strong>Gim</strong> (do inglês <em>gin</em>) é uma bebida destilada de alta graduação alcoólica, feita a partir de álcool neutro de cereais e obrigatoriamente aromatizada com <strong>zimbro</strong> — sem ele, não é gim.
              Outros botânicos como casca cítrica, coentro e raiz de angélica completam o perfil de sabor.
              O teor alcoólico fica entre 37,5% e 50% na maioria das garrafas, e o uso mais comum no Brasil é o clássico gim-tônica.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Coquetéis com toques cítricos e ervas frescas servidos em taças — estilo gim-tônica"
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
              <li><a href="#vodca-diferenca">Gim ou vodca: qual a diferença</a></li>
              <li><a href="#zimbro-botanicos">Zimbro e botânicos: o que dá sabor ao gim</a></li>
              <li><a href="#tipos">Tipos de gim</a></li>
              <li><a href="#como-servir">Como servir: gim-tônica e outros drinques</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é gim</h2>

          <p>
            Gim é uma bebida destilada que começa como álcool neutro de cereais — geralmente cevada, milho ou trigo — e passa por uma segunda destilação junto com zimbro e outros botânicos. É esse segundo passo que transforma um álcool sem graça em algo com identidade. A regra é simples: sem zimbro, não é gim. Pode ter cem ingredientes diferentes na receita, mas o zimbro é o único obrigatório.
          </p>
          <p>
            A origem remonta à Holanda do século XVII, onde a bebida "jenever" era usada com fins medicinais antes de virar hábito de mesa. A versão que conhecemos hoje se firmou mesmo foi na Inglaterra, que adotou o destilado, simplificou a receita e o transformou num símbolo tão britânico quanto chá das cinco.
          </p>
          <p>
            No copo, o gim tem sabor seco, herbáceo e ligeiramente picante — resultado direto do zimbro, que lembra pinho e pimenta ao mesmo tempo. Não é uma bebida "doce" por padrão; a sensação de suavidade em alguns drinques vem do mixer, não do destilado em si.
          </p>
          <p>
            No mercado brasileiro, aparece em três faixas: nacional acessível (R$ 40-90), importado de entrada (R$ 100-180) e premium ou artesanal (acima de R$ 200). A diferença de preço reflete a qualidade dos botânicos e o processo de destilação, não necessariamente o teor alcoólico.
          </p>

          {/* GIM VS VODCA */}
          <h2 id="vodca-diferenca">Gim ou vodca: qual a diferença</h2>

          <p>
            A confusão é comum porque as duas bebidas nascem de processos parecidos: destilação de cereais, alto teor alcoólico, cor transparente. A diferença está no que acontece depois.
          </p>
          <p>
            Vodca é filtrada e retificada justamente para eliminar sabor — quanto mais neutra, melhor considerada tecnicamente. É a base sem personalidade, pensada para se misturar com qualquer coisa sem competir com o resto do drinque.
          </p>
          <p>
            Gim parte de uma base parecida, mas faz o caminho oposto: passa por uma nova destilação com zimbro e botânicos justamente para ganhar sabor marcante. Um gim-tônica tem gosto de gim. Uma vodca-tônica tem gosto de tônica. É essa a diferença prática na hora de escolher a garrafa.
          </p>
          <p>
            Regra rápida: se a receita pede uma base neutra que não interfira no sabor — como num drinque frutado — vodca resolve. Se o drinque conta com o perfil aromático da bebida-base, como no gim-tônica clássico, só gim entrega isso.
          </p>

          {/* ZIMBRO E BOTÂNICOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Copos de gim-tônica com gelo e frutas vermelhas em ambiente de bar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Mohamed Olwy / Pexels</p>
          </div>

          <h2 id="zimbro-botanicos" className="img-above">Zimbro e botânicos: o que dá sabor ao gim</h2>

          <p>
            Zimbro é o fruto de um arbusto conífero, parecido com uma pequena baga azulada. Sozinho, tem sabor resinoso, meio pinho, meio pimenta — forte demais para comer puro, mas perfeito quando destilado junto com álcool neutro. É o único ingrediente que toda receita de gim precisa ter por definição legal.
          </p>
          <p>
            Ao redor do zimbro, cada destilaria monta sua própria receita de botânicos: casca de laranja ou limão-siciliano para notas cítricas, coentro para toque terroso, raiz de angélica e de íris para fixar o aroma, canela ou cardamomo para especiaria. Algumas marcas usam 6 botânicos, outras chegam a 15 ou mais.
          </p>
          <p>
            É essa combinação de botânicos — não o zimbro isolado — que separa um gim floral de um cítrico, ou um clássico seco de um contemporâneo adocicado. Ler o rótulo antes de comprar já dá pista do perfil: se destaca "citrus", "floral" ou "spice forward", é ali que o sabor vai pesar mais.
          </p>
          <p>
            Na prática de compra: quem gosta de drinque mais herbáceo e seco procura zimbro em destaque. Quem prefere algo mais suave busca gins com laranja, pepino ou flores na lista de botânicos.
          </p>

          {/* TIPOS */}
          <h2 id="tipos">Tipos de gim</h2>

          <p>
            <strong>London Dry Gin.</strong> O tipo mais vendido e o ponto de partida mais seguro para quem está começando. Tem regras rígidas: todo sabor precisa vir da destilação com os botânicos, sem adição de aromas ou açúcar depois. Resultado é um gim seco, com zimbro em evidência e notas cítricas limpas.
          </p>
          <p>
            <strong>Old Tom Gin.</strong> Versão mais antiga e ligeiramente adocicada, comum antes do London Dry virar padrão. Quase sumiu no século XX, mas voltou como escolha de bartender para coquetéis clássicos que pedem um toque mais macio.
          </p>
          <p>
            <strong>Plymouth Gin.</strong> Produzido só numa destilaria na cidade de Plymouth, na Inglaterra — é praticamente uma denominação de origem. Perfil terroso, menos cítrico que o London Dry, com leve doçura de raízes.
          </p>
          <p>
            <strong>Gim contemporâneo ou botânico.</strong> Categoria que explodiu nos últimos anos: gins de pepino, lavanda, frutas vermelhas, rosa. O zimbro continua presente (é obrigatório), mas divide o protagonismo com outros botânicos. Boa parte dos gins nacionais artesanais brasileiros entra nessa categoria.
          </p>
          <p>
            <strong>Navy Strength.</strong> Mesma base de qualquer gim, mas com teor alcoólico bem mais alto — 57% ou mais. Nome vem da tradição da marinha britânica, que testava se a pólvora ainda disparava mesmo encharcada de gim; se disparasse, o teor estava "à prova de marinha".
          </p>
          <p>
            Sloe gin foge da lista porque, tecnicamente, não é gim puro — é um licor feito de gim infusionado com ameixas silvestres (sloe berries) e açúcar. Mais doce, mais encorpado, bom para beber puro ou em drinques que pedem menos amargor.
          </p>

          {/* COMO SERVIR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/24868933/pexels-photo-24868933.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Copo de gim-tônica com guarnição tropical sobre mesa de mármore"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Kadir Avşar / Pexels</p>
          </div>

          <h2 id="como-servir" className="img-above">Como servir: gim-tônica e outros drinques</h2>

          <p>
            Gim-tônica é o uso mais comum no Brasil, e a proporção clássica é simples: 1 parte de gim para 2-3 partes de água tônica gelada. Encha o copo de gelo primeiro — bastante gelo, não só três cubos — depois o gim, depois a tônica por último, escorrendo pela lateral pra não perder o gás.
          </p>
          <p>
            A guarnição não é decoração gratuita: ela reforça os botânicos já presentes no gim. Casca de limão-siciliano combina com gins cítricos. Pepino em fatias vai bem com gins mais florais. Alecrim ou zimbro fresco reforça um London Dry clássico. Regra prática: combine, não compita.
          </p>
          <p>
            Além do gim-tônica, o gim entra em coquetéis clássicos como Negroni (gim, Campari e vermute tinto, em partes iguais) e Martini (gim e vermute seco, quase sem diluição). Ambos pedem um gim mais neutro e seco — um London Dry cumpre bem.
          </p>
          <p>
            Se for organizar um jantar ou happy hour em casa, vale colocar o gim, a tônica e a guarnição direto na <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> antes de ir ao mercado — evita a surpresa de ter gim e faltar limão na hora do drinque.
          </p>

          {/* COMPRAR E GUARDAR */}
          <h2 id="comprar-guardar">Como comprar e guardar em casa</h2>

          <p>
            Gim está disponível em qualquer supermercado grande, adega ou loja de bebidas, geralmente ao lado de vodca e whisky. Marcas nacionais entregam bom custo-benefício para o dia a dia; importadas e artesanais valem a pena quando o objetivo é explorar perfis de sabor diferentes.
          </p>
          <p>
            Diferente de vinho, gim não precisa de cuidado especial. Guarde a garrafa em pé ou deitada, longe de luz solar direta e calor excessivo — um armário ou o <a href="/pt/funcionalidades/despensa">cantinho do bar na despensa</a> resolve. Não precisa de geladeira, embora servir gelado melhore o gim-tônica.
          </p>
          <p>
            Por ser destilado de alto teor alcoólico, o gim não estraga com o tempo, aberto ou fechado. Pode perder um pouco da intensidade aromática depois de muitos anos em aberto, mas não azeda nem desenvolve sabor ruim como acontece com bebidas fermentadas.
          </p>
          <p>
            Uma garrafa de 750ml rende cerca de 15 doses de 50ml — o suficiente para durar meses em uso casual, mesmo com um gim-tônica de vez em quando.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre gim</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Gim e gin são a mesma bebida?</p>
              <p className="faq-a">
                Sim. "Gim" é a forma aportuguesada de "gin". No rótulo nacional geralmente aparece "gim"; em importados e cardápios de bar, "gin" é mais comum. É a mesma bebida, só muda a grafia.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre gim e vodca?</p>
              <p className="faq-a">
                Vodca é filtrada para ficar neutra, sem sabor dominante. Gim passa por nova destilação com zimbro e botânicos, ganhando sabor marcante. Vodca é a base sem personalidade; gim já vem com identidade própria.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Gim vence? Tem prazo de validade?</p>
              <p className="faq-a">
                Na prática, não. Por ter alto teor alcoólico, o gim não estraga como vinho ou cerveja. Guardado longe de luz e calor, mantém qualidade por anos — aberto ou fechado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual o teor alcoólico do gim?</p>
              <p className="faq-a">
                Entre 37,5% e 50% na maioria das garrafas vendidas no Brasil, com a maioria entre 40-43%. Versões "navy strength" chegam a 57% ou mais.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Gim engorda?</p>
              <p className="faq-a">
                Puro, tem cerca de 97 kcal numa dose de 50ml, sem açúcar. Quem engorda o drinque é a água tônica comum. Trocar por tônica zero corta a maior parte das calorias do gim-tônica.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como servir gim-tônica do jeito certo?</p>
              <p className="faq-a">
                1 parte de gim para 2-3 partes de tônica gelada. Gelo primeiro e bastante, depois gim, depois tônica por último. Finalize com casca de limão ou erva que combine com os botânicos do gim.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual gim escolher para começar?</p>
              <p className="faq-a">
                Um London Dry clássico e equilibrado é o ponto de partida mais seguro — sabor limpo, zimbro presente sem exagero, combina com quase qualquer tônica. Depois disso, vale explorar um contemporâneo mais floral ou cítrico.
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
            <p className="blog-cta-title">Gim na despensa. Tônica e limão também. Lista pronta.</p>
            <p className="blog-cta-desc">
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem esquecer o que falta pro drinque.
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
