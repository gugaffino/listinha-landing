import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Chalota: o que é, diferença da cebola e como usar na cozinha',
  description: 'Chalota é uma hortaliça da família da cebola, só que menor, mais suave e bem mais cara. Veja a diferença real, como substituir na receita e como guardar.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-chalota',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-chalota',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
    },
  },
  openGraph: {
    title: 'Chalota: o que é, diferença da cebola e como usar na cozinha',
    description: 'Chalota é uma hortaliça da família da cebola, só que menor, mais suave e bem mais cara. Veja a diferença real, como substituir na receita e como guardar.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
    images: [
      {
        url: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Banca de mercado com variedade colorida de legumes e hortaliças frescas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chalota: o que é, diferença da cebola e como usar na cozinha',
    description: 'Chalota é uma hortaliça da família da cebola, só que menor, mais suave e bem mais cara. Veja a diferença real, como substituir na receita e como guardar.',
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
        text: 'Não, mas são parentes próximas. Chalota (Allium cepa var. aggregatum) e cebola comum são da mesma família botânica, mas a chalota é menor, mais alongada, se divide em gomos como o alho e tem sabor mais suave e levemente adocicado. A cebola comum é mais pungente e mais barata.',
      },
    },
    {
      '@type': 'Question',
      name: 'Chalota substitui cebola na receita, na mesma quantidade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Quase na mesma, mas não exatamente igual. Como a chalota é mais suave, a troca costuma ser de duas chalotas médias para cada cebola pequena. Em receitas cruas, como vinagrete, a troca vale o esforço. Em refogado grande de feijão ou arroz, o custo não compensa o ganho de sabor.',
      },
    },
    {
      '@type': 'Question',
      name: 'Chalota é a mesma coisa que cebolinha?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Cebolinha (ou cebolinha-verde) é a parte verde e fina de uma cebola jovem, usada picada por cima do prato. Chalota é um bulbo inteiro, roxo-acobreado, usado como a cebola comum — picada, refogada ou crua. Os nomes parecidos causam confusão, mas são ingredientes diferentes.',
      },
    },
    {
      '@type': 'Question',
      name: 'Por que a chalota é mais cara que a cebola?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Produção menor e colheita mais trabalhosa. A chalota rende menos por pé plantado que a cebola comum, e cada bulbo precisa ser descascado em gomos individuais. No Brasil, ainda é um nicho de hortifruti e empório, não de produção em larga escala — o que mantém o preço mais alto.',
      },
    },
    {
      '@type': 'Question',
      name: 'Pode comer chalota crua?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, e é onde ela mais brilha. Crua, a chalota picada fica ótima em vinagrete, molho de salada e ceviche, porque o sabor é mais suave que o da cebola crua e não domina o prato. É a forma mais comum de usá-la em receitas que pedem esse ingrediente especificamente.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como guardar chalota pra durar mais?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Em local seco, escuro e ventilado — fora da geladeira, igual à cebola e ao alho. Nunca em saco plástico fechado, que retém umidade e apodrece o bulbo mais rápido. Guardada assim, dura de 3 a 4 semanas. Depois de cortada, vai pra geladeira em pote fechado por até 3 dias.',
      },
    },
    {
      '@type': 'Question',
      name: 'Onde comprar chalota no Brasil?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Hortifrutis maiores, empórios e feiras com produtores especializados costumam ter. Supermercado de bairro, raramente. Se não achar com esse nome, procure por "echalote" — é a mesma coisa com grafia alternativa, mais comum em embalagem importada.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Chalota: o que é, diferença da cebola e como usar na cozinha',
  description: 'Chalota é uma hortaliça da família da cebola, só que menor, mais suave e bem mais cara. Veja a diferença real, como substituir na receita e como guardar.',
  image: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-30',
  dateModified: '2026-11-30',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Chalota', item: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-chalota' },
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
            <time className="blog-date" dateTime="2026-11-30">30 nov. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Chalota: a prima discreta da cebola que muda o sabor de um prato
          </h1>
          <p className="blog-desc">
            Pequena, com casca roxo-acobreada e preço que surpreende no caixa do hortifruti. A chalota aparece numa receita chique, alguém pergunta "isso não é cebola?" e a resposta é mais interessante do que parece. Aqui está o que ela é, quando vale trocar e quanto isso pesa na lista de compras.
          </p>

          <div className="answer-box">
            <p>
              <strong>Chalota</strong> (<em>Allium cepa</em> var. <em>aggregatum</em>) é uma hortaliça da mesma família da cebola e do alho, só que menor, mais alongada e com casca arroxeada.
              Seu sabor é mais suave e levemente adocicado, com uma acidez que a cebola comum não tem.
              Pode substituir a cebola na maioria das receitas — a diferença fica no preço, bem mais alto por quilo.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Banca de mercado com variedade colorida de legumes e hortaliças frescas"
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
              <li><a href="#substituir">Chalota substitui cebola e alho?</a></li>
              <li><a href="#beneficios">Benefícios e valor nutricional</a></li>
              <li><a href="#como-usar">Como usar na cozinha</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12955498/pexels-photo-12955498.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Legumes frescos variados, incluindo alface e beterraba, expostos em banca de mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Atlantic Ambience / Pexels</p>
          </div>

          <h2 id="o-que-e" className="img-above">O que é chalota</h2>

          <p>
            Chalota é uma hortaliça da família <em>Allium</em>, a mesma do alho, da cebola e do alho-poró. Botanicamente é <em>Allium cepa</em> var. <em>aggregatum</em> — uma variante que forma bulbos pequenos e alongados em vez do bulbo redondo e grande da cebola comum. A origem é disputada entre Ásia Central e a região mediterrânea, mas o nome em português vem do francês <em>échalote</em>, o que já entrega onde ela ganhou fama culinária.
          </p>
          <p>
            O bulbo se divide em dois ou três gomos por dentro, parecido com um dente de alho gigante. A casca é fina, de cor cobre-arroxeada, e a carne interna tem um tom levemente roxo perto das camadas externas. Em peso, uma chalota média equivale a um terço de uma cebola pequena — o que já avisa que a embalagem no mercado vai ter várias unidades pequenas, não um bulbo só.
          </p>
          <p>
            No Brasil, quase nenhuma família cresce comprando chalota no mercado da esquina. Ela aparece na receita que alguém trouxe de um curso de gastronomia, na vinagrete chique que o primo fez depois de assistir um programa de culinária, e depois some da lista por um ano. Isso não é falta de qualidade do ingrediente — é falta de hábito, porque ela não é parte da cesta básica como a cebola é.
          </p>
          <p>
            O sabor é a característica que justifica o nicho: mais suave, mais adocicado, com uma acidez sutil que lembra levemente o alho sem a pungência dele. É esse perfil que faz chefs preferirem chalota em pratos onde a cebola comum falaria mais alto do que deveria.
          </p>

          {/* DIFERENÇA DA CEBOLA */}
          <h2 id="diferenca-cebola">Chalota ou cebola: qual a diferença</h2>

          <p>
            A primeira diferença é visual. Chalota é pequena e alongada, com casca cobre-arroxeada fina. Cebola comum é redonda, maior, e a casca varia entre marrom-clara, branca ou roxa, dependendo da variedade. Lado a lado, ninguém confunde — o problema é quando aparece só uma, sozinha, na gaveta de legumes.
          </p>
          <p>
            A segunda é o sabor. A cebola comum crua pode ser agressiva, com aquela pungência que irrita os olhos antes de chegar ao prato. A chalota crua é mais suave, levemente adocicada, com uma nota ácida que a torna agradável mesmo sem cozinhar — por isso aparece tanto em vinagrete e molho frio.
          </p>
          <p>
            A terceira diferença é a que mais pesa na decisão de compra: preço. Cebola comum costuma custar entre R$ 5 e R$ 9 o quilo em supermercado. Chalota, quando encontrada, costuma sair entre R$ 30 e R$ 50 o quilo — produção menor e processo de colheita mais trabalhoso explicam boa parte da conta.
          </p>
          <p>
            Regra prática: cebola comum resolve o refogado do dia a dia, o feijão, o arroz, a base de quase tudo. Chalota entra quando o prato precisa de um sabor mais delicado e a quantidade usada é pequena — vinagrete, molho de manteiga, acompanhamento fino. Trocar uma pela outra em grande quantidade não faz sentido financeiro nem de sabor. Se o que você busca é só uma cebola com sabor mais marcante sem pagar o preço da chalota, a <a href="/pt/blog/beneficios-da-cebola-roxa">cebola roxa</a> já resolve boa parte do recado.
          </p>

          {/* SUBSTITUIR */}
          <h2 id="substituir">Chalota substitui cebola e alho? Como trocar</h2>

          <p>
            Substitui cebola, com ajuste. Como o sabor da chalota é mais suave, a conversão prática é de duas chalotas médias para cada cebola pequena — não é uma troca 1 para 1 perfeita, mas funciona bem na maioria das receitas que pedem cebola picada ou cebola refogada em quantidade moderada.
          </p>
          <p>
            Já com <a href="/pt/blog/o-que-e-alho">alho</a> a história é diferente. Chalota não substitui alho porque o perfil de sabor não é o mesmo — falta a pungência característica que o alho traz. Receita que pede alho picado continua precisando de alho. A chalota resolve a parte da cebola, não a do alho.
          </p>
          <p>
            Vale a troca quando o prato é pequeno em quantidade e grande em protagonismo de sabor: vinagrete, molho de salada, finalização de um risoto, acompanhamento de carne grelhada. Não vale a troca em preparo de grande volume — feijão da semana, arroz de todo dia, sopa grande. Ali, o custo sobe e o ganho de sabor se perde no meio de outros ingredientes.
          </p>

          {/* BENEFÍCIOS */}
          <h2 id="beneficios">Benefícios e valor nutricional</h2>

          <p>
            Chalota é baixa em calorias e, como toda a família <em>Allium</em>, contém compostos de enxofre e flavonoides — entre eles a quercetina, um antioxidante estudado por possível ação anti-inflamatória. Também tem uma quantidade modesta de vitamina C e fibras.
          </p>
          <p>
            A ressalva honesta: as quantidades usadas numa receita são pequenas — uma ou duas chalotas picadas num molho não entregam dose relevante de nenhum nutriente isolado. O valor real dela é de sabor, não de suplemento. Trate como tempero bom, não como alimento funcional.
          </p>

          {/* COMO USAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Pessoa cortando legumes na cozinha enquanto prepara uma refeição"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Amina Filkins / Pexels</p>
          </div>

          <h2 id="como-usar" className="img-above">Como usar chalota na cozinha</h2>

          <p>
            <strong>Crua, em vinagrete.</strong> Pique bem fino, misture com vinagre, azeite, sal e mostarda. Deixe descansar 10 minutos antes de servir — o vinagre suaviza ainda mais o sabor cru. É o uso mais comum e o que melhor aproveita a doçura da chalota.
          </p>
          <p>
            <strong>Confit em fogo baixo.</strong> Corte em fatias finas e cozinhe lentamente em manteiga ou azeite, fogo baixo, por 20-25 minutos, até caramelizar. Vira uma base de sabor pra carne, purê ou torrada. Paciência é o ingrediente principal aqui — fogo alto queima antes de caramelizar.
          </p>
          <p>
            <strong>Frita e crocante.</strong> Fatias bem finas, fritas rapidamente em óleo neutro até dourar, viram uma finalização crocante pra sopa, salada ou arroz. Escorra bem em papel toalha — o excesso de óleo estraga a crocância em minutos.
          </p>
          <p>
            <strong>Molhos clássicos.</strong> É a base tradicional do <em>beurre blanc</em> e de reduções de vinho para acompanhar carne e peixe. Picada fina, refogada rapidamente no vinho antes de entrar a manteiga, sem deixar dourar demais.
          </p>
          <p>
            Uma vantagem prática pouco falada: chalota solta menos daquele vapor que arde o olho na hora de picar, comparado à cebola comum. Não é motivo pra trocar toda cebola do dia a dia, mas ajuda sim quando a receita pede quantidade maior.
          </p>
          <p>
            Se chalota confit entrar no <a href="/pt/funcionalidades/cardapio-semanal">cardápio da semana</a> uma vez, vale fazer em dobro — ela aguenta uns dias na geladeira e resolve prato chique com pouco esforço no dia seguinte.
          </p>

          {/* COMPRAR E GUARDAR */}
          <h2 id="comprar-guardar">Como comprar e guardar</h2>

          <p>
            Chalota ainda é item de nicho no Brasil. Hortifrutis grandes, empórios e feiras com produtores especializados costumam ter. Supermercado de bairro, raramente — vale ligar antes de ir atrás dela com pressa.
          </p>
          <p>
            Na hora de escolher, procure bulbos firmes, casca seca e intacta, sem brotação verde saindo da ponta. Chalota mole ou com mancha escura já passou do ponto. Preço típico fica entre R$ 30 e R$ 50 o quilo, mas varia bastante por região e sazonalidade.
          </p>
          <p>
            Pra guardar: lugar seco, escuro e ventilado, longe da geladeira — igual cebola e alho. Nunca em saco plástico fechado, que prende umidade e apodrece o bulbo rápido. Guardada certa, dura de 3 a 4 semanas inteira. Já cortada, vai pra geladeira em pote fechado e aguenta até 3 dias.
          </p>
          <p>
            Como o uso costuma ser em pequena quantidade por receita, comprar pouco e guardar bem rende mais do que comprar muito e perder a metade antes de usar. Na <a href="/pt/funcionalidades/despensa">despensa</a>, ela fica junto com cebola e alho, fora da área refrigerada.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre chalota</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Chalota é a mesma coisa que cebola?</p>
              <p className="faq-a">
                Não, mas são parentes próximas. As duas são da mesma família botânica, mas a chalota é menor, mais alongada, se divide em gomos como o alho e tem sabor mais suave e levemente adocicado. A cebola comum é mais pungente e mais barata.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Chalota substitui cebola na receita, na mesma quantidade?</p>
              <p className="faq-a">
                Quase na mesma, mas não exatamente igual. Como a chalota é mais suave, a troca costuma ser de duas chalotas médias para cada cebola pequena. Em receita crua, como vinagrete, a troca vale o esforço. Em refogado grande, o custo não compensa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Chalota é a mesma coisa que cebolinha?</p>
              <p className="faq-a">
                Não. Cebolinha é a parte verde e fina de uma cebola jovem, usada picada por cima do prato. Chalota é um bulbo inteiro, roxo-acobreado, usado como a cebola comum — picada, refogada ou crua. Os nomes parecidos causam confusão, mas são ingredientes diferentes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Por que a chalota é mais cara que a cebola?</p>
              <p className="faq-a">
                Produção menor e colheita mais trabalhosa. A chalota rende menos por pé plantado que a cebola comum, e cada bulbo precisa ser descascado em gomos individuais. No Brasil ainda é um nicho de hortifruti e empório, o que mantém o preço mais alto.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Pode comer chalota crua?</p>
              <p className="faq-a">
                Sim, e é onde ela mais brilha. Crua, a chalota picada fica ótima em vinagrete, molho de salada e ceviche, porque o sabor é mais suave que o da cebola crua e não domina o prato.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como guardar chalota pra durar mais?</p>
              <p className="faq-a">
                Em local seco, escuro e ventilado — fora da geladeira, igual à cebola e ao alho. Nunca em saco plástico fechado, que retém umidade e apodrece o bulbo mais rápido. Guardada assim, dura de 3 a 4 semanas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Onde comprar chalota no Brasil?</p>
              <p className="faq-a">
                Hortifrutis maiores, empórios e feiras com produtores especializados costumam ter. Se não achar com esse nome, procure por "echalote" — é a mesma coisa com grafia alternativa, mais comum em embalagem importada.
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
                Fundador do Mise. Comprou chalota uma vez achando que era cebola pequena e só descobriu a diferença no fogão.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              Chalota na despensa.<br />
              <em>Cebola também, sem briga.</em>
            </h2>
            <p>
              Com o Mise, você sabe o que já tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem comprar dobrado do que já tinha em casa.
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
