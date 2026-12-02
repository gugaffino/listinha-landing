import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Chalota: o que é, a diferença pra cebola e como usar',
  description: 'Chalota é uma hortaliça da família da cebola, com sabor mais suave e doce. Veja a diferença pra cebola comum, os benefícios, como usar e onde comprar no Brasil.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/chalota',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/chalota',
      en: 'https://www.miseemcasa.com.br/en/blog/chalota',
      es: 'https://www.miseemcasa.com.br/es/blog/chalota',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/chalota',
    },
  },
  openGraph: {
    title: 'Chalota: o que é, a diferença pra cebola e como usar',
    description: 'Chalota é uma hortaliça da família da cebola, com sabor mais suave e doce. Veja a diferença pra cebola comum, os benefícios, como usar e onde comprar no Brasil.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/chalota',
    images: [
      {
        url: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Hortaliças frescas variadas expostas em banca de feira — mesma família de vegetais da chalota',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chalota: o que é, a diferença pra cebola e como usar',
    description: 'Chalota é uma hortaliça da família da cebola, com sabor mais suave e doce. Veja a diferença pra cebola comum, os benefícios, como usar e onde comprar no Brasil.',
    images: ['https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Chalota é a mesma coisa que cebola?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Botanicamente, sim — a chalota é uma variedade da mesma espécie da cebola comum (Allium cepa), não uma planta diferente. Na prática de cozinha, porém, elas se comportam diferente: a chalota é menor, cresce em buquês como o alho, tem sabor mais suave e adocicado e custa mais caro. Por isso vale tratá-la como um ingrediente à parte, mesmo sendo parente próxima.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso substituir chalota por cebola numa receita?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pode, na maioria dos casos. Use cerca de metade da quantidade de cebola roxa ou branca picada fininha, já que o sabor da cebola é mais forte. O resultado muda um pouco — perde a doçura e a sutileza que a chalota traz — mas funciona em refogados, molhos e ensopados. Em vinagretes ou pratos crus, onde a chalota é protagonista, a troca fica mais perceptível.',
      },
    },
    {
      '@type': 'Question',
      name: 'Chalota é mais cara que a cebola comum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, bem mais. É um item de nicho no Brasil, vendido em quantidade menor e com produção local restrita, o que empurra o preço pra cima. Enquanto a cebola comum custa poucos reais o quilo, a chalota costuma sair várias vezes mais cara. Por isso a maioria usa em pouca quantidade, como tempero de acabamento, e não como base de refogado do dia a dia.',
      },
    },
    {
      '@type': 'Question',
      name: 'Chalota engorda mais que a cebola?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Por peso, a chalota tem mais calorias e açúcar que a cebola comum — cerca de 72 kcal por 100g contra 40 kcal da cebola. Mas a quantidade usada numa receita é pequena, geralmente uma ou duas unidades picadas. Nessa escala, a diferença calórica é irrelevante perto do impacto de outros ingredientes do prato.',
      },
    },
    {
      '@type': 'Question',
      name: 'Onde comprar chalota no Brasil?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Supermercados maiores costumam ter no setor de hortifruti, geralmente em rede ou bandeja pequena, perto das cebolas e do alho. Feiras livres e empórios especializados em geral têm mais regularidade que supermercado de bairro. Se não encontrar, vale perguntar no hortifruti — muitos repõem por encomenda quando o cliente pede direto.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como guardar chalota para durar mais?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Igual à cebola: lugar seco, arejado e longe de luz direta, fora da geladeira. Não guarde perto de batata — a batata solta umidade que apodrece a chalota mais rápido. Guardada assim, dura de três a quatro semanas. Depois de cortada, guarde na geladeira em pote fechado e use em até três dias.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Chalota: o que é, a diferença pra cebola e como usar',
  description: 'Chalota é uma hortaliça da família da cebola, com sabor mais suave e doce. Veja a diferença pra cebola comum, os benefícios, como usar e onde comprar no Brasil.',
  image: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-14',
  dateModified: '2026-09-14',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/chalota',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Chalota', item: 'https://www.miseemcasa.com.br/pt/blog/chalota' },
  ],
}

export default function ChalotaPt() {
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
            <li className="breadcrumb-current" aria-current="page">Chalota</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-14">14 set. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Chalota: por que ela custa mais caro que a cebola comum, e quando vale a pena
          </h1>
          <p className="blog-desc">
            Toda receita chique de restaurante francês pede chalota picadinha. Ninguém explica direito o que ela tem de diferente da cebola de todo dia — nem por que custa o triplo do preço na feira. Aqui vai o essencial: o que é, quando ela realmente faz diferença no prato e quando a cebola comum resolve igual.
          </p>

          <div className="answer-box">
            <p>
              <strong>Chalota</strong> é uma hortaliça da mesma espécie da cebola (<em>Allium cepa</em>), mas de uma variedade diferente — menor, com casca cor de cobre e polpa levemente roxa.
              Cresce em buquês, como o alho, e tem sabor mais suave, doce e um pouco parecido com alho.
              É mais cara e mais delicada que a cebola comum, o que faz sentido usar quando o prato precisa de sutileza — não em qualquer refogado do dia a dia.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Hortaliças frescas variadas expostas em banca de feira — mesma família de vegetais da chalota"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Muhamad Guruh Budi Hartono / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é chalota</a></li>
              <li><a href="#diferenca-cebola">Chalota ou cebola: qual a diferença</a></li>
              <li><a href="#nomes-confusos">Chalota, cebolinha, échalote: a confusão de nomes</a></li>
              <li><a href="#beneficios">Benefícios e valor nutricional</a></li>
              <li><a href="#como-usar">Como usar chalota na cozinha</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/33214226/pexels-photo-33214226.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Vegetais frescos expostos em prateleira de supermercado — hortaliças da família allium, a mesma da chalota"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: 阿凯 AARONK / Pexels</p>
          </div>

          <h2 id="o-que-e" className="img-above">O que é chalota</h2>

          <p>
            Chalota (<em>Allium cepa</em> var. <em>aggregatum</em>) é uma hortaliça da mesma espécie botânica da cebola comum — não é uma planta diferente, é uma variedade dela. A confusão de achar que é "prima" da cebola é tão comum que virou quase senso comum, mas cebola e chalota compartilham a mesma origem genética.
          </p>
          <p>
            O que muda é a forma de crescer e o resultado final. Enquanto a cebola cresce como um bulbo único, a chalota cresce em buquês — parecido com o{' '}
            <a href="/pt/blog/o-que-e-alho">alho</a>, que se divide em vários dentes dentro da mesma cabeça. Cada bulbo de chalota é pequeno, alongado, com casca fina cor de cobre ou bronze e polpa branca com veios roxos por dentro.
          </p>
          <p>
            O sabor é onde a diferença realmente aparece. É mais suave que a cebola comum, mais doce, com um toque que lembra alho sem ser picante. Onde a cebola domina o prato, a chalota se mistura — some no fundo do sabor em vez de gritar por cima dos outros ingredientes.
          </p>
          <p>
            No Brasil, aparece principalmente em receitas de origem francesa — molhos, vinagretes, manteigas compostas — e em pratos do sudeste asiático, onde a chalota frita crocante é quase um tempero à parte. Fora desses contextos, ainda é pouco usada no dia a dia da cozinha brasileira.
          </p>

          {/* DIFERENÇA CEBOLA */}
          <h2 id="diferenca-cebola">Chalota ou cebola: qual a diferença</h2>

          <p>
            Além do sabor, três coisas separam a chalota da cebola na prática: tamanho, textura e preço. A chalota é bem menor — do tamanho de um dente de alho grande — e mais firme, com menos água na composição. Isso faz ela dourar mais rápido na panela e caramelizar com mais facilidade, sem soltar tanto líquido quanto a cebola.
          </p>
          <p>
            O preço é a diferença que mais pesa no bolso. É um produto de nicho por aqui, com produção local menor e pouca oferta em supermercado de bairro. O resultado é um preço por quilo várias vezes maior que o da cebola comum — o tipo de ingrediente que você compra em pequena quantidade, não em rede de cinco quilos.
          </p>
          <p>
            Essa combinação de preço alto e sabor sutil explica por que a chalota raramente substitui a cebola no refogado de arroz e feijão de todo dia. Ela entra quando o prato precisa de um sabor mais fino — um molho, uma vinagrete, um acabamento — não como base de tempero do cotidiano.
          </p>

          {/* NOMES CONFUSOS */}
          <h2 id="nomes-confusos">Chalota, cebolinha, échalote: a confusão de nomes</h2>

          <p>
            O nome "chalota" já causa confusão sozinho. Em francês é <em>échalote</em>, e é comum ver a grafia afrancesada em cardápio de restaurante ou receita traduzida — "échalote picada", "molho de échalote". É a mesma hortaliça, só o nome em outro idioma.
          </p>
          <p>
            A confusão mais séria é com a cebolinha (cebola-verde, cebolinha-de-cabeça, "spring onion" em inglês). São plantas diferentes: a cebolinha é colhida jovem, antes de formar um bulbo maduro, e tem talo verde comestível junto com um bulbo pequeno e branco. A chalota é colhida madura, como a cebola, e não tem a parte verde da cebolinha.
          </p>
          <p>
            Regra prática: se a receita pede pra picar o talo verde junto, é cebolinha. Se pede só o bulbo, maduro e seco por fora, é chalota. Confundir as duas muda o resultado — a cebolinha tem sabor mais fresco e leve, a chalota é mais concentrada e doce depois de cozida.
          </p>

          {/* BENEFÍCIOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Pessoa picando vegetais frescos na cozinha durante o preparo de uma receita"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Amina Filkins / Pexels</p>
          </div>

          <h2 id="beneficios" className="img-above">Benefícios e valor nutricional</h2>

          <p>
            Por peso, a chalota tem mais nutrientes concentrados que a cebola comum — o que faz sentido, já que tem menos água na composição. Cem gramas de chalota têm cerca de 72 kcal, contra 40 kcal da cebola amarela. Também carrega mais carboidrato e mais açúcar natural, o que explica o sabor mais doce — perfil parecido com o que acontece na{' '}
            <a href="/pt/blog/beneficios-da-cebola-roxa">cebola roxa</a>, outra parente próxima da família allium.
          </p>
          <ul className="item-list">
            <li><strong>Quercetina</strong> — antioxidante presente em toda a família allium, em concentração ainda maior na chalota que na cebola comum</li>
            <li><strong>Vitamina B6</strong> — envolvida no metabolismo de proteína e na produção de neurotransmissores</li>
            <li><strong>Manganês</strong> — mineral usado na formação óssea e no metabolismo energético</li>
            <li><strong>Folato</strong> — presente em quantidade modesta, mas relevante somado a outras fontes da dieta</li>
          </ul>
          <p>
            A ressalva de sempre vale aqui: ninguém come 100g de chalota numa refeição. A quantidade usada numa receita normal é de uma a duas unidades pequenas, picadas. Nessa escala, o ganho nutricional é simbólico — o valor real da chalota está no sabor que ela entrega, não numa tabela nutricional.
          </p>

          {/* COMO USAR */}
          <h2 id="como-usar">Como usar chalota na cozinha</h2>

          <p>
            Chalota entra melhor em preparos onde o sabor de cebola crua ou levemente cozida precisa ser sutil, não protagonista.
          </p>
          <p>
            <strong>Vinagretes e molhos frios.</strong> Pique bem fininho e misture direto com vinagre, mostarda e azeite. O sabor suave não domina a salada como a cebola crua faria. É o uso mais clássico da chalota — quase toda vinagrete de restaurante francês leva.
          </p>
          <p>
            <strong>Molhos com manteiga.</strong> Refogada em manteiga até ficar translúcida, vira base de molhos como o beurre blanc. Doura rápido por ter pouca água — fique de olho pra não passar do ponto e queimar.
          </p>
          <p>
            <strong>Chalota frita crocante.</strong> Fatiada bem fina e frita em óleo até dourar, vira uma cobertura crocante clássica da culinária do sudeste asiático — usada sobre arroz, sopa e legumes salteados. Guardada em pote fechado, dura dias.
          </p>
          <p>
            <strong>Carnes e assados.</strong> Cortada em quatro ou oito partes, aguenta bem forno alto sem desmanchar como a cebola picada faria. Combina bem com frango assado e vegetais de forno.
          </p>
          <p>
            <strong>Quando não compensa usar.</strong> No refogado de base de arroz, feijão e a maioria dos ensopados do dia a dia, a cebola comum faz o mesmo trabalho por uma fração do preço. Guarde a chalota pros pratos em que a sutileza realmente aparece.
          </p>

          {/* COMPRAR E GUARDAR */}
          <h2 id="comprar-guardar">Como comprar e guardar chalota</h2>

          <p>
            Chalota aparece no setor de hortifruti de supermercados maiores, geralmente em bandeja pequena ou rede, perto da cebola e do alho. Feiras livres e empórios especializados costumam ter com mais regularidade do que o mercado de bairro.
          </p>
          <p>
            Na hora de escolher, prefira bulbos firmes, sem partes moles nem brotando. A casca deve estar seca e intacta — casca úmida ou com mofo é sinal de que já passou do ponto.
          </p>
          <p>
            Guarde do mesmo jeito que guarda cebola: lugar seco, arejado, longe de luz direta e fora da geladeira. Evite deixar perto de batata — a umidade que a batata solta apodrece a chalota mais rápido. Guardada certo, dura de três a quatro semanas.
          </p>
          <p>
            Depois de cortada, vai pra geladeira em pote fechado e dura até três dias. Na{' '}
            <a href="/pt/funcionalidades/despensa">despensa</a>, chalota fica junto com cebola e alho, num cantinho arejado e fora da luz direta.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre chalota</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Chalota é a mesma coisa que cebola?</p>
              <p className="faq-a">
                Botanicamente sim — é uma variedade da mesma espécie da cebola comum, não uma planta diferente. Na cozinha, porém, ela se comporta diferente: menor, cresce em buquês como o alho, sabor mais suave e adocicado, e custa mais caro.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso substituir chalota por cebola numa receita?</p>
              <p className="faq-a">
                Sim, na maioria dos casos. Use cerca de metade da quantidade de cebola picada fininha, já que o sabor dela é mais forte. Muda um pouco a sutileza do prato, mas funciona bem em refogados, molhos e ensopados.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Chalota é mais cara que a cebola comum?</p>
              <p className="faq-a">
                Sim, bem mais. É um item de nicho no Brasil, com oferta menor e produção local restrita. Costuma custar várias vezes mais que a cebola comum por quilo — por isso a maioria usa em pouca quantidade, como tempero de acabamento.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Chalota engorda mais que a cebola?</p>
              <p className="faq-a">
                Por peso, tem mais calorias e açúcar — cerca de 72 kcal por 100g contra 40 kcal da cebola. Mas como a quantidade usada numa receita é pequena, a diferença calórica real é insignificante.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Onde comprar chalota no Brasil?</p>
              <p className="faq-a">
                Supermercados maiores costumam ter no hortifruti, perto da cebola e do alho. Feiras livres e empórios especializados têm mais regularidade que o mercado de bairro. Vale perguntar se não encontrar — muitos repõem por encomenda.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como guardar chalota para durar mais?</p>
              <p className="faq-a">
                Igual à cebola: lugar seco, arejado, longe de luz e fora da geladeira. Não guarde perto de batata. Assim, dura de três a quatro semanas. Depois de cortada, guarde na geladeira em pote fechado e use em até três dias.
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
            <p className="blog-cta-title">Chalota na despensa. Cebola também. Lista pronta pra quando faltar.</p>
            <p className="blog-cta-desc">
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem esquecer o que acabou.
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
