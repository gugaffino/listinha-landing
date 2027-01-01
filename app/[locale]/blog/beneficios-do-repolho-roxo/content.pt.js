import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Benefícios do repolho roxo: nutrientes, uso e como guardar',
  description: 'Repolho roxo tem antocianinas, vitamina C e fibra. Veja os benefícios reais, se é melhor cru ou refogado, como usar na cozinha e como guardar sem murchar.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-repolho-roxo',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-repolho-roxo',
      en: 'https://www.miseemcasa.com.br/en/blog/beneficios-do-repolho-roxo',
      es: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-repolho-roxo',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-repolho-roxo',
    },
  },
  openGraph: {
    title: 'Benefícios do repolho roxo: nutrientes, uso e como guardar',
    description: 'Repolho roxo tem antocianinas, vitamina C e fibra. Veja os benefícios reais, se é melhor cru ou refogado, como usar na cozinha e como guardar sem murchar.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-repolho-roxo',
    images: [
      {
        url: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Banca de feira com vegetais frescos e coloridos, incluindo folhas e legumes variados',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Benefícios do repolho roxo: nutrientes, uso e como guardar',
    description: 'Repolho roxo tem antocianinas, vitamina C e fibra. Veja os benefícios reais, se é melhor cru ou refogado, como usar na cozinha e como guardar sem murchar.',
    images: ['https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Repolho roxo tem carboidrato?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tem, mas pouco: cerca de 7g de carboidrato a cada 100g, a maior parte em forma de fibra. Uma xícara picada (cerca de 90g) tem menos de 30 calorias. Não é um vegetal que pesa na conta de carboidrato do dia, mesmo em dietas mais restritivas.',
      },
    },
    {
      '@type': 'Question',
      name: 'Repolho roxo é melhor cru ou refogado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende do que você quer. Cru, em salada ou picado fino, preserva mais vitamina C e mantém a textura crocante. Refogado ou cozido por pouco tempo, fica mais macio e o sabor amarga menos — mas perde parte da vitamina C no calor. Nenhum dos dois é "errado": cru pra quem curte crocância, refogado rápido pra quem acha cru difícil de mastigar ou de digerir.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo o repolho roxo dura na geladeira?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Inteiro e sem cortar, de 3 a 4 semanas na gaveta de legumes, embrulhado em plástico ou saco reutilizável. Cortado ou picado, dura de 4 a 6 dias num pote fechado. Ele aguenta mais tempo do que a maioria dos vegetais de folha — é uma das razões de ser bom pra quem faz mercado uma vez por semana.',
      },
    },
    {
      '@type': 'Question',
      name: 'Repolho roxo muda de cor quando cozido — isso é normal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, e é químico, não estragado. O pigmento antocianina muda de cor conforme o pH: fica mais azulado em água alcalina e mais rosado ou vermelho em água ácida. Um fiozinho de vinagre ou limão na água do cozimento mantém a cor roxa mais estável. Sem ácido, o repolho pode sair da panela azulado ou acinzentado — estranho de ver, mas seguro pra comer.',
      },
    },
    {
      '@type': 'Question',
      name: 'Repolho roxo e repolho verde têm os mesmos benefícios?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Quase. Os dois têm fibra, vitamina C e vitamina K em quantidades parecidas. A diferença é a antocianina, o pigmento responsável pela cor roxa e pelo antioxidante extra — o repolho verde não tem. Fora isso, escolha pelo que a receita pede ou pelo que tiver mais fresco na feira.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra congelar repolho roxo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Dá, mas a textura muda. Cru congelado fica murcho e aguado depois de descongelar — serve pra sopa e refogado, não pra salada. Antes de congelar, branqueie por 1-2 minutos em água fervente, esfrie em água gelada e seque bem. Assim dura até 10-12 meses no congelador.',
      },
    },
    {
      '@type': 'Question',
      name: 'Repolho roxo engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não — é um dos vegetais menos calóricos que existem, com menos de 30 calorias por xícara picada. O que engorda é o que vai junto: maionese em excesso na salada de repolho, ou muito óleo no refogado. O repolho em si ajuda a dar saciedade com poucas calorias, graças à fibra.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Benefícios do repolho roxo: nutrientes, uso e como guardar',
  description: 'Repolho roxo tem antocianinas, vitamina C e fibra. Veja os benefícios reais, se é melhor cru ou refogado, como usar na cozinha e como guardar sem murchar.',
  image: 'https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-repolho-roxo',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Benefícios do repolho roxo', item: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-repolho-roxo' },
  ],
}

export default function RepolhoRoxoPt() {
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
            <li className="breadcrumb-current" aria-current="page">Benefícios do repolho roxo</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2027-01-01">1 jan. 2027</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Repolho roxo: o que ele tem de bom e como aproveitar na cozinha
          </h1>
          <p className="blog-desc">
            Fica lindo na feira, ninguém sabe muito bem o que fazer com ele além de salada, e acaba esquecido na gaveta até murchar. Repolho roxo aguenta semanas na geladeira, custa pouco e rende mais do que parece. Aqui está o que ele tem de verdade e como usar sem desperdiçar metade.
          </p>

          <div className="answer-box">
            <p>
              <strong>Repolho roxo</strong> é rico em antocianinas — o pigmento que dá a cor roxa e funciona como antioxidante — além de vitamina C, vitamina K e fibra, com menos de 30 calorias por xícara picada.
              Cru, preserva mais vitamina C; refogado por pouco tempo, fica mais macio e menos amargo.
              Guardado inteiro na geladeira, dura de 3 a 4 semanas sem perder qualidade.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Banca de feira com vegetais frescos e coloridos, incluindo folhas e legumes variados"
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
              <li><a href="#o-que-e">O que é o repolho roxo</a></li>
              <li><a href="#beneficios">Benefícios com evidência</a></li>
              <li><a href="#cru-ou-refogado">Cru ou refogado: qual é melhor</a></li>
              <li><a href="#como-usar">Como usar na cozinha</a></li>
              <li><a href="#como-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/33214226/pexels-photo-33214226.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Vegetais verdes frescos borrifados com água em gôndola de supermercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: 阿凯 AARONK / Pexels</p>
          </div>

          <h2 id="o-que-e" className="img-above">O que é o repolho roxo</h2>

          <p>
            Repolho roxo (<em>Brassica oleracea</em> var. <em>capitata f. rubra</em>) é a versão roxa do repolho comum — mesma espécie, mesma família das crucíferas que inclui brócolis, couve-flor e couve. A diferença toda está no pigmento: onde o repolho verde tem clorofila, o roxo tem antocianinas, o mesmo tipo de composto que colore uva, berinjela e beterraba.
          </p>
          <p>
            A cor não é só estética. Antocianina é um antioxidante da família dos flavonoides, e quanto mais intenso o roxo, maior costuma ser a concentração — é o mesmo pigmento por trás dos <a href="/pt/blog/beneficios-da-cebola-roxa">benefícios da cebola roxa</a>, da uva e da berinjela. Repolho roxo tem mais dela do que quase qualquer outro vegetal comum de feira — é por isso que ele aparece tanto em listas de "superalimento", mesmo sendo, na prática, só um repolho.
          </p>
          <p>
            O sabor é parecido com o do repolho verde — levemente adocicado cru, com um fundo picante que lembra mostarda — mas um pouco mais firme e com mastigação mais resistente. É essa textura que faz muita gente comprar, picar fininho pra salada e parar por aí, sem saber que ele aguenta muito mais do que isso.
          </p>
          <p>
            No Brasil, aparece o ano inteiro em feiras e supermercados, geralmente mais barato que o repolho verde por ser menos procurado. Uma cabeça média (cerca de 900g-1kg) rende bastante: dá pra várias refeições de uma unidade só, o que ajuda quem faz mercado pensando na semana inteira.
          </p>

          {/* BENEFÍCIOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12955498/pexels-photo-12955498.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Close-up de vegetais frescos, incluindo alface e beterraba, em banca de feira"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Atlantic Ambience / Pexels</p>
          </div>

          <h2 id="beneficios" className="img-above">Benefícios com evidência</h2>

          <p>
            Repolho roxo não é remédio, mas entrega nutrientes de verdade por um custo calórico baixo. Os pontos com mais respaldo em pesquisa nutricional:
          </p>
          <p>
            <strong>Antioxidante.</strong> As antocianinas neutralizam radicais livres e estão associadas, em estudos observacionais, a menor risco de inflamação crônica. É o principal motivo do repolho roxo ter mais compostos bioativos do que o verde, apesar de serem quase idênticos em outros nutrientes.
          </p>
          <p>
            <strong>Vitamina C.</strong> Uma xícara crua (cerca de 90g) cobre boa parte da necessidade diária de vitamina C — mais, inclusive, do que a mesma quantidade de repolho verde. Isso ajuda na imunidade e na absorção de ferro de outros alimentos comidos na mesma refeição.
          </p>
          <p>
            <strong>Vitamina K.</strong> Importante pra coagulação do sangue e saúde óssea. Quem toma anticoagulante (tipo varfarina) deve manter consumo estável de vegetais ricos em vitamina K, incluindo o repolho roxo, e conversar com o médico sobre a dose — não porque o vegetal seja perigoso, mas porque a vitamina K interage com o remédio.
          </p>
          <p>
            <strong>Fibra e saciedade.</strong> Com poucas calorias e bastante fibra, ajuda a segurar a fome sem pesar na conta calórica do dia. É um vegetal fácil de usar pra dar volume num prato sem virar o prato em si.
          </p>
          <p>
            A ressalva de sempre: estudos com doses concentradas de antocianina usam extrato, não repolho na salada. O consumo regular do vegetal inteiro contribui como parte de uma alimentação variada — não troca remédio, nem resolve sozinho nenhum problema de saúde.
          </p>

          {/* CRU OU REFOGADO */}
          <h2 id="cru-ou-refogado">Cru ou refogado: qual é melhor</h2>

          <p>
            A pergunta mais comum sobre repolho roxo não é "é saudável", é "como faço isso virar comida que eu coma de novo". A resposta muda com o preparo.
          </p>
          <p>
            Cru, fatiado bem fino, preserva mais vitamina C — que se degrada com calor — e mantém a textura crocante que combina bem com salada de repolho, tacos e bowls. É também a forma mais rápida: sem fogão, sem panela, só faca e uma tábua.
          </p>
          <p>
            Refogado ou cozido por pouco tempo (5-8 minutos), o repolho roxo fica mais macio e o gosto picante suaviza — fica mais parecido com repolho verde cozido. Perde parte da vitamina C no processo, mas ganha em digestibilidade: quem sente o cru pesado no estômago geralmente se dá melhor com ele cozido.
          </p>
          <p>
            Nenhum dos dois é superior em todo contexto. Cru pra quem curte crocância e quer aproveitar a vitamina C ao máximo. Cozido rápido pra quem quer o repolho mais suave, ou pra variar o <a href="/pt/funcionalidades/cardapio-semanal">cardápio da semana</a> sem repetir sempre a mesma salada.
          </p>

          {/* COMO USAR */}
          <h2 id="como-usar">Como usar repolho roxo na cozinha</h2>

          <p>
            Repolho roxo entra em mais receitas do que a reputação de "ingrediente de salada" sugere.
          </p>
          <p>
            <strong>Salada clássica.</strong> Fatiado bem fino, com cenoura ralada, limão, um fio de azeite e sal. Deixa descansar 10 minutos antes de servir — o ácido amolece um pouco a fibra e o sabor fica mais redondo.
          </p>
          <p>
            <strong>Refogado rápido.</strong> Fatiado, na frigideira com alho, um fio de óleo e sal, 5-8 minutos em fogo médio. Vai bem como acompanhamento de carne, frango ou peixe — e aceita cominho ou pimenta-do-reino sem perder a identidade.
          </p>
          <p>
            <strong>Picles caseiro.</strong> Fatiado fininho, coberto com vinagre, água, açúcar e sal numa proporção simples (1:1:pouco:pouco), descansa na geladeira por pelo menos 1 hora. Fica crocante, ácido, e dura semanas num pote fechado. Ótimo pra dar acidez a sanduíche e taco.
          </p>
          <p>
            <strong>Sopas e caldos.</strong> Picado grosseiro, entra bem em sopas de legume ou caldo verde alternativo — o calor prolongado amolece bastante e a cor tinge o caldo de um tom arroxeado interessante.
          </p>
          <p>
            <strong>Tacos e bowls.</strong> Cru e fatiado fino como topping, junto com abacate, milho e molho de iogurte. A crocância e a cor fazem o prato parecer mais trabalhado do que realmente é.
          </p>

          {/* COMO GUARDAR */}
          <h2 id="como-guardar">Como comprar e guardar</h2>

          <p>
            Na hora de comprar, procure uma cabeça firme e pesada pro tamanho, com folhas bem fechadas e sem partes murchas ou escurecidas na base. Quanto mais firme ao apertar levemente, mais fresco.
          </p>
          <p>
            Inteiro e sem cortar, o repolho roxo é um dos vegetais que mais dura na geladeira: de 3 a 4 semanas na gaveta de legumes, embrulhado em plástico ou num saco reutilizável. É um dos poucos itens de feira que você pode comprar "pra semana toda" sem risco real de desperdício.
          </p>
          <p>
            Depois de cortado ou picado, a contagem muda: dura de 4 a 6 dias num pote fechado na geladeira. Se picar uma cabeça inteira de uma vez, planeje usar em mais de uma refeição na mesma semana — ele não perde tudo de uma vez, mas perde crocância com o tempo.
          </p>
          <p>
            Na <a href="/pt/funcionalidades/despensa">despensa digital</a>, vale registrar o repolho roxo junto com outros vegetais de geladeira — assim ele aparece na tela antes de murchar, em vez de ser redescoberto na gaveta depois de três semanas esquecido atrás da alface.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre repolho roxo</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Repolho roxo tem carboidrato?</p>
              <p className="faq-a">
                Tem, mas pouco: cerca de 7g a cada 100g, a maior parte em fibra. Uma xícara picada tem menos de 30 calorias — não pesa na conta do dia, mesmo em dietas restritivas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Repolho roxo é melhor cru ou refogado?</p>
              <p className="faq-a">
                Cru preserva mais vitamina C e a textura crocante. Refogado fica mais macio e menos amargo, mas perde parte da vitamina no calor. Nenhum dos dois é errado — depende do que você procura no prato.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto tempo o repolho roxo dura na geladeira?</p>
              <p className="faq-a">
                Inteiro, de 3 a 4 semanas na gaveta de legumes. Cortado ou picado, de 4 a 6 dias num pote fechado. É um dos vegetais que mais aguenta tempo sem murchar.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Repolho roxo muda de cor quando cozido — isso é normal?</p>
              <p className="faq-a">
                Sim. A antocianina reage ao pH: fica azulada em água alcalina e mais rosada em água ácida. Um fio de vinagre ou limão no cozimento mantém o roxo estável.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Repolho roxo e repolho verde têm os mesmos benefícios?</p>
              <p className="faq-a">
                Quase. Ambos têm fibra, vitamina C e vitamina K parecidas. A diferença é a antocianina do roxo, que o verde não tem — fora isso, escolha pelo que estiver mais fresco.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra congelar repolho roxo?</p>
              <p className="faq-a">
                Dá, mas a textura muda e fica melhor pra sopa do que pra salada depois de descongelado. Branqueie por 1-2 minutos antes de congelar e ele dura até 10-12 meses.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Repolho roxo engorda?</p>
              <p className="faq-a">
                Não — tem menos de 30 calorias por xícara picada. O que engorda é o acompanhamento: maionese em excesso na salada ou muito óleo no refogado.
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
            <h2>Repolho roxo na despensa. Sem murchar esquecido na gaveta.</h2>
            <p>
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem comprar o que já tem em casa.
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
          <p className="footer-copy">© 2027 Mise. Feito com cuidado no Brasil.</p>
          <a href="/pt/blog" className="footer-link">Blog</a>
          <a href="/pt/funcionalidades" className="footer-link">Funcionalidades</a>
        </div>
      </footer>
    </>
  )
}
