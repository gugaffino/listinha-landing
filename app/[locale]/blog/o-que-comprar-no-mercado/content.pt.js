import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'O que comprar no mercado: lista essencial por categoria',
  description: 'Nem toda lista de compras muda toda semana. Veja os itens que sempre voltam ao carrinho, por categoria, e como escolher os frescos sem perder tempo no mercado.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/o-que-comprar-no-mercado',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-comprar-no-mercado',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-comprar-no-mercado',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-comprar-no-mercado',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-comprar-no-mercado',
    },
  },
  openGraph: {
    title: 'O que comprar no mercado: lista essencial por categoria',
    description: 'Nem toda lista de compras muda toda semana. Veja os itens que sempre voltam ao carrinho, por categoria, e como escolher os frescos sem perder tempo no mercado.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/o-que-comprar-no-mercado',
    images: [
      {
        url: 'https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Carrinho de compras em corredor colorido de supermercado, cheio de produtos variados',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'O que comprar no mercado: lista essencial por categoria',
    description: 'Nem toda lista de compras muda toda semana. Veja os itens que sempre voltam ao carrinho, por categoria, e como escolher os frescos sem perder tempo no mercado.',
    images: ['https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'O que nunca pode faltar na lista de compras?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cinco grupos cobrem a maior parte do carrinho em quase toda ida ao mercado: hortifruti fresco, uma proteína (carne, ovo ou feijão), um grão ou massa, um laticínio e um item de limpeza. Esses grupos não mudam mesmo quando o cardápio da semana muda — só o que entra dentro de cada um.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa a compra mensal de uma família pequena?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Uma compra mensal pra duas pessoas fica entre R$ 1.200 e R$ 1.800, segundo dados FIPE/IBGE de 2024. O valor varia com o quanto a família cozinha em casa, quantos itens são de marca própria e quanto sobra de desperdício no fim do mês.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre o que comprar toda semana e uma vez por mês?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Itens perecíveis — hortifruti, carne fresca, pão, laticínios — são compra semanal, porque estragam rápido. Grãos, enlatados, produtos de limpeza e higiene duram meses e cabem numa compra mensal maior, de preferência com desconto por quantidade.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como saber se a fruta ou verdura está fresca no mercado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use três sentidos: olhar a cor (sem manchas escuras ou murchamento), sentir o peso (deve parecer firme e denso pro tamanho) e cheirar quando possível (folhas e frutas maduras têm aroma, as murchas não têm nada). Evite embalagens plásticas que escondem o produto.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vale a pena ir ao mercado com fome?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Pesquisas de comportamento de compra mostram que ir com fome aumenta o número de itens por impulso — geralmente 3 a 5 produtos que não estavam na lista, quase sempre ultraprocessados. Comer algo antes, mesmo pequeno, corta esse efeito.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que comprar primeiro quando a despensa está zerada?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Comece pelos itens de maior durabilidade e uso diário: arroz, feijão, óleo, sal, açúcar e café. Depois complete com proteína e hortifruti da semana. Essa ordem garante que, mesmo com orçamento curto, a despensa sustenta refeições completas.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra economizar comprando sempre os mesmos itens?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Repetir uma base de itens reduz compra por impulso, porque sobra menos espaço mental pra decidir algo novo no corredor. Famílias que fazem lista regularmente gastam em média 27% a menos do que quem vai ao mercado "de cabeça".',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'O que comprar no mercado: lista essencial por categoria',
  description: 'Nem toda lista de compras muda toda semana. Veja os itens que sempre voltam ao carrinho, por categoria, e como escolher os frescos sem perder tempo no mercado.',
  image: 'https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/o-que-comprar-no-mercado',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'O que comprar no mercado', item: 'https://www.miseemcasa.com.br/pt/blog/o-que-comprar-no-mercado' },
  ],
}

export default function OQueComprarNoMercadoPt() {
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
            <li className="breadcrumb-current" aria-current="page">O que comprar no mercado</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-16">16 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            O que comprar no mercado mesmo sem saber o cardápio da semana
          </h1>
          <p className="blog-desc">
            Você entra sem lista, sai com três pacotes de biscoito e sem o feijão. Existe uma base de itens que se repete em quase toda ida ao mercado — e saber quais são economiza decisão, dinheiro e a segunda viagem no meio da semana.
          </p>

          <div className="answer-box">
            <p>
              Toda ida ao mercado tem uma base parecida: <strong>hortifruti fresco, uma proteína, um grão ou massa, um laticínio e um item de limpeza</strong>.
              Reconhecer esses cinco grupos — e o que olhar dentro de cada um — evita comprar errado e corta a visita de emergência no meio da semana.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Carrinho de compras em corredor colorido de supermercado, cheio de produtos variados"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Christian Naccarato / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#base-fixa">A base que se repete toda semana</a></li>
              <li><a href="#hortifruti">Hortifruti: o que olhar antes de colocar no carrinho</a></li>
              <li><a href="#proteina">Proteína, grão e ovo: o que garante o jantar</a></li>
              <li><a href="#laticinios">Laticínios e frios: o que dura menos</a></li>
              <li><a href="#despensa-limpeza">Despensa seca e limpeza: o que comprar 1x por mês</a></li>
              <li><a href="#regra-dos-3">A regra dos 3: como variar sem complicar</a></li>
              <li><a href="#erros">Erros que fazem você comprar errado</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* BASE FIXA */}
          <h2 id="base-fixa">A base que se repete toda semana</h2>

          <p>
            A maioria das listas de compras parece diferente toda semana, mas não é. Troca a receita, troca o tempero, troca a fruta da estação. O esqueleto embaixo continua igual: hortifruti, proteína, carboidrato, laticínio e um item de limpeza que sempre acaba antes do esperado.
          </p>
          <p>
            Só 38% dos brasileiros fazem lista de compras com regularidade — a maioria vai ao mercado "de cabeça", segundo pesquisa Nielsen de 2022. O resultado é gasto maior: quem compra sem lista gasta em média 27% a mais por ida ao mercado, porque decide no corredor em vez de decidir em casa. O post sobre{' '}
            <a href="/pt/blog/como-economizar-no-mercado">como economizar no mercado</a> detalha esse cálculo hábito por hábito.
          </p>
          <p>
            Saber de cor essa base de cinco grupos resolve metade do problema antes de sair de casa. A outra metade é saber escolher bem dentro de cada grupo — o que vem a seguir. Se quiser a lista inteira organizada por corredor do mercado, tem uma versão mais detalhada em{' '}
            <a href="/pt/blog/lista-de-compras-mercado">lista de compras mercado</a>.
          </p>

          {/* HORTIFRUTI */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Variedade colorida de legumes frescos expostos em banca de mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Muhamad Guruh Budi Hartono / Pexels</p>
          </div>

          <h2 id="hortifruti" className="img-above">Hortifruti: o que olhar antes de colocar no carrinho</h2>

          <p>
            Hortifruti é compra semanal, quase sem exceção. Fruta e verdura perdem textura e nutriente rápido — e comprar demais de uma vez só garante desperdício, não economia.
          </p>
          <p>
            Três sinais valem mais que qualquer regra geral: cor, peso e cheiro. Cor sem manchas escuras ou partes murchas. Peso firme e denso pro tamanho da peça — leve demais costuma ser oco por dentro. Cheiro quando dá pra sentir: folha e fruta madura têm aroma, a murcha não tem nada.
          </p>
          <p>
            Evite a bandeja já embalada em plástico quando puder escolher solto. A embalagem esconde o lado de baixo, e é exatamente aí que o produto costuma estar passado.
          </p>
          <ul className="item-list">
            <li><strong>Toda semana:</strong> folhas verdes, tomate, cebola, alho, fruta da estação</li>
            <li><strong>Dura mais, compra maior:</strong> batata, cenoura, abóbora, cebola e alho em quantidade</li>
            <li><strong>Última hora:</strong> salada pronta e fruta já descascada — mais cara, mas resolve um dia corrido</li>
          </ul>

          {/* PROTEÍNA */}
          <h2 id="proteina">Proteína, grão e ovo: o que garante o jantar</h2>

          <p>
            Esse é o grupo que decide se o jantar sai ou vira pedido de delivery. Feijão carioca custava entre R$ 7 e R$ 9 o quilo em São Paulo em 2024 — mais barato que quase qualquer proteína animal e rende dias de refeição.
          </p>
          <p>
            Ovo é o item mais flexível da despensa: vira proteína do café, do almoço e do jantar sem exigir plano nenhum. Carne e frango valem a compra em quantidade maior quando há congelador — fracionados em porções, viram semanas de refeição sem derreter o orçamento numa só ida ao mercado.
          </p>
          <p>
            Peixe é a exceção: compra de última hora, porque a qualidade cai rápido fora da geladeira do mercado. Se não vai cozinhar no mesmo dia ou no seguinte, prefira a versão congelada.
          </p>

          {/* LATICÍNIOS */}
          <h2 id="laticinios">Laticínios e frios: o que dura menos</h2>

          <p>
            Leite, queijo fresco e iogurte são os primeiros a vencer na geladeira — e os primeiros a sumir quando ninguém olha a data antes de comprar mais um.
          </p>
          <p>
            Regra simples: compre a quantidade que a casa realmente consome em uma semana, não a embalagem maior só porque custa menos por litro. Queijo de longa maturação (parmesão, tipo provolone) aguenta mais tempo fechado e vale comprar em porção maior. Queijo fresco e requeijão, não.
          </p>
          <p>
            Manteiga e margarina duram meses fechadas — podem entrar na compra mensal junto com a despensa seca, não precisam repetir toda semana.
          </p>

          {/* DESPENSA E LIMPEZA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7262983/pexels-photo-7262983.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Potes de vidro com grãos e alimentos secos organizados em prateleira de madeira"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Sarah Chai / Pexels</p>
          </div>

          <h2 id="despensa-limpeza" className="img-above">Despensa seca e limpeza: o que comprar 1x por mês</h2>

          <p>
            Arroz, feijão, massa, farinha, óleo, sal, açúcar e café não estragam em semanas. Por isso não fazem sentido numa lista semanal — só inflam o carrinho e escondem o que realmente importa comprar fresco.
          </p>
          <p>
            Produto de limpeza segue a mesma lógica: detergente, sabão em pó, desinfetante e papel higiênico duram meses fechados. Comprar em quantidade maior uma vez por mês, de preferência na promoção, sai mais barato do que repor um item de cada vez toda semana.
          </p>
          <p>
            A regra prática: se o prazo de validade passa de três meses, não precisa estar na lista semanal. Faz parte da reposição mensal, separada do resto.
          </p>

          {/* REGRA DOS 3 */}
          <h2 id="regra-dos-3">A regra dos 3: como variar sem complicar</h2>

          <p>
            Pra fugir do arroz-com-ovo todo dia sem virar projeto de cardápio, uma regra simples ajuda: cada refeição principal tem uma proteína, um carboidrato e um vegetal — só isso.
          </p>
          <p>
            Dentro de cada categoria, o item muda à vontade. Proteína pode ser ovo, frango, feijão ou peixe. Carboidrato pode ser arroz, batata ou macarrão. Vegetal pode ser o que estiver mais fresco e barato naquela semana. A estrutura é fixa, o conteúdo é livre — e é isso que evita decidir do zero toda noite.
          </p>
          <p>
            Essa mesma lógica facilita a compra: em vez de pensar em pratos específicos, você pensa em slots pra preencher. Compra dois tipos de proteína, dois carboidratos e três ou quatro vegetais da estação, e a semana se resolve sozinha. Quem já monta um{' '}
            <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> antes de ir ao mercado converte esses slots direto em itens da lista, sem adivinhar no corredor.
          </p>

          {/* ERROS */}
          <h2 id="erros">Erros que fazem você comprar errado</h2>

          <p>
            Ir com fome é o clássico: a pessoa sai de casa pensando em feijão e volta com três pacotes de biscoito e sem o feijão. Estudos de comportamento de compra mostram 3 a 5 itens de impulso por ida ao mercado quando a fome entra na equação — quase sempre ultraprocessado, quase nunca planejado.
          </p>
          <p>
            Comprar sem checar a despensa é o segundo erro mais comum. Resultado: três potes de sal em casa e nenhum arroz. Olhar o armário antes de sair custa dois minutos e evita comprar em dobro o que já tem.
          </p>
          <p>
            O terceiro erro é tratar toda compra como se fosse igual. Misturar hortifruti semanal com despensa mensal numa única lista corrida faz o carrinho virar um cabo de guerra entre o que precisa ser fresco e o que só precisa estar lá. Separar os dois — mesmo que seja em duas colunas do mesmo papel — resolve isso.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre o que comprar no mercado</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">O que nunca pode faltar na lista de compras?</p>
              <p className="faq-a">
                Cinco grupos cobrem a maior parte do carrinho em quase toda ida ao mercado: hortifruti fresco, uma proteína, um grão ou massa, um laticínio e um item de limpeza. Eles não mudam mesmo quando o cardápio muda — só o que entra dentro de cada um.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto custa a compra mensal de uma família pequena?</p>
              <p className="faq-a">
                Uma compra mensal pra duas pessoas fica entre R$ 1.200 e R$ 1.800, segundo dados FIPE/IBGE de 2024. O valor varia com o quanto a família cozinha em casa e quanto sobra de desperdício no fim do mês.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre o que comprar toda semana e uma vez por mês?</p>
              <p className="faq-a">
                Itens perecíveis — hortifruti, carne fresca, laticínios — são compra semanal. Grãos, enlatados e produtos de limpeza duram meses e cabem numa compra mensal maior, de preferência com desconto por quantidade.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como saber se a fruta ou verdura está fresca no mercado?</p>
              <p className="faq-a">
                Olhe a cor, sem manchas escuras ou murchamento. Sinta o peso — deve parecer firme e denso pro tamanho. Cheire quando der: fruta madura e folha fresca têm aroma, a murcha não tem nada.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Vale a pena ir ao mercado com fome?</p>
              <p className="faq-a">
                Não. Ir com fome aumenta o número de itens por impulso — geralmente 3 a 5 produtos fora da lista, quase sempre ultraprocessados. Comer algo antes, mesmo pequeno, corta esse efeito.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que comprar primeiro quando a despensa está zerada?</p>
              <p className="faq-a">
                Comece pelo que dura mais e se usa todo dia: arroz, feijão, óleo, sal, açúcar e café. Depois complete com proteína e hortifruti da semana.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra economizar comprando sempre os mesmos itens?</p>
              <p className="faq-a">
                Sim. Repetir uma base de itens reduz compra por impulso, porque sobra menos espaço mental pra decidir algo novo no corredor. Quem faz lista regularmente gasta em média 27% a menos do que quem vai ao mercado de cabeça.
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
            <h2>A base da lista já pronta. O resto é só preencher o que faltou.</h2>
            <p>
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> separando o que é semanal do que é mensal.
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

          <p>
            A lista muda de nome toda semana. A base dentro dela, quase nunca.
          </p>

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
