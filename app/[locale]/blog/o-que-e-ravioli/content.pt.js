import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Ravioli: o que é, diferença do nhoque e como cozinhar',
  description: 'Ravioli é uma massa italiana recheada em formato quadrado. Veja a diferença do nhoque e do tortellini, os recheios mais comuns e como cozinhar sem grudar.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-ravioli',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-ravioli',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
    },
  },
  openGraph: {
    title: 'Ravioli: o que é, diferença do nhoque e como cozinhar',
    description: 'Ravioli é uma massa italiana recheada em formato quadrado. Veja a diferença do nhoque e do tortellini, os recheios mais comuns e como cozinhar sem grudar.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
    images: [
      {
        url: 'https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Ovos, farinha e rolo de macarrão sobre mesa de madeira — ingredientes da massa fresca de ravioli',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ravioli: o que é, diferença do nhoque e como cozinhar',
    description: 'Ravioli é uma massa italiana recheada em formato quadrado. Veja a diferença do nhoque e do tortellini, os recheios mais comuns e como cozinhar sem grudar.',
    images: ['https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Ravioli e nhoque são a mesma coisa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Ravioli é massa de farinha e ovo recheada e fechada, cozida em água fervente. Nhoque não tem recheio nenhum — é uma massa de batata (ou abóbora, ou ricota) com farinha, moldada em bolinhas pequenas. São famílias diferentes de massa que só dividem a panela de água quente.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre ravioli e tortellini?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O recheio é parecido, mas o formato e a origem mudam. Ravioli é quadrado ou redondo, achatado, e vem de várias regiões da Itália. Tortellini é um anelzinho pequeno, dobrado e enrolado em volta do dedo, originário de Bologna e Modena — tradicionalmente recheado com carne e servido em caldo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ravioli fresco ou congelado: qual escolher?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Fresco tem massa mais fina e macia, mas dura só 2-3 dias na geladeira. Congelado dura meses no freezer e cozinha direto, sem descongelar — a massa é levemente mais grossa pra aguentar o congelamento. Pra uso cotidiano, congelado resolve. Pra ocasião especial, fresco vale o esforço.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo cozinha o ravioli?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ravioli fresco cozinha em 3-4 minutos — sobe à superfície quando está pronto. Congelado leva 6-9 minutos, direto do freezer pra água fervente, sem descongelar antes. O tempo exato varia por marca e espessura da massa, então confira a embalagem como referência.',
      },
    },
    {
      '@type': 'Question',
      name: 'Que molho combina com ravioli?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende do recheio. Ravioli de queijo ou abóbora combina com manteiga e sálvia, que é leve e não compete com o recheio. Ravioli de carne aguenta molho de tomate ou ragu. Regra prática: recheio delicado pede molho leve; recheio robusto aguenta molho encorpado.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra congelar ravioli caseiro?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Dá, e funciona bem. Espalhe o ravioli cru numa bandeja com farinha, sem encostar um no outro, e deixe no freezer por 1-2 horas. Só depois de duro transfira pra um saco ou pote — assim não gruda em bloco. Cozinha direto do freezer, sem descongelar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ravioli tem glúten?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O ravioli tradicional tem, porque a massa é feita de farinha de trigo e ovo. Existem versões sem glúten feitas com farinha de arroz, de milho ou mistura própria pra massa — a textura muda um pouco, fica mais quebradiça, mas o recheio é igual.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Ravioli: o que é, diferença do nhoque e como cozinhar',
  description: 'Ravioli é uma massa italiana recheada em formato quadrado. Veja a diferença do nhoque e do tortellini, os recheios mais comuns e como cozinhar sem grudar.',
  image: 'https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'O que é ravioli', item: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-ravioli' },
  ],
}

export default function RavioliPt() {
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
            <li className="breadcrumb-current" aria-current="page">O que é ravioli</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-21">21 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ravioli: a massa recheada que não é nhoque nem tortellini
          </h1>
          <p className="blog-desc">
            Todo mundo chama de "ravioli" qualquer massa quadradinha recheada que aparece no prato. Nem sempre é ravioli. Aqui está a diferença real entre ravioli, nhoque e tortellini, os recheios que funcionam de verdade e como cozinhar sem transformar o jantar numa sopa de massa estourada.
          </p>

          <div className="answer-box">
            <p>
              <strong>Ravioli</strong> é uma massa fresca italiana feita de farinha e ovo, recheada e fechada em formato quadrado ou redondo, cozida em água fervente e servida com molho.
              A massa é o envelope; o recheio é o motivo de existir — queijo, carne, abóbora ou folhas verdes, dependendo da região da Itália.
              Não confunda com nhoque, que não tem recheio, nem com tortellini, que é menor e em formato de anel.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/7489007/pexels-photo-7489007.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Ovos, farinha e rolo de macarrão sobre mesa de madeira — ingredientes da massa fresca de ravioli"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Gustavo Fring / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é ravioli</a></li>
              <li><a href="#diferenca">Ravioli, nhoque e tortellini: qual a diferença</a></li>
              <li><a href="#recheios">Recheios: o que vai dentro do ravioli</a></li>
              <li><a href="#fresco-congelado">Fresco, seco ou congelado: qual escolher</a></li>
              <li><a href="#como-cozinhar">Como cozinhar ravioli sem errar</a></li>
              <li><a href="#molho">Molho: o que combina com ravioli</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37332211/pexels-photo-37332211.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mãos misturando ovos e farinha numa tigela para preparar massa fresca"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Gu Ko / Pexels</p>
          </div>

          <h2 id="o-que-e" className="img-above">O que é ravioli</h2>

          <p>
            Ravioli é uma massa italiana fresca, feita de farinha e ovo, recheada e selada em formato quadrado — às vezes redondo, dependendo da faca ou do cortador usado. A borda ondulada que você vê em muita embalagem não é decoração: ela sela melhor e evita que o recheio escape na fervura.
          </p>
          <p>
            A origem do nome é debatida. Uma teoria liga "raviolo" a "rava", nabo em dialeto genovês — não porque leve nabo no recheio, mas porque a palavra virou sinônimo de "qualquer coisa pequena embrulhada" em algumas regiões da Itália. O prato em si é mais velho que qualquer certeza sobre a etimologia.
          </p>
          <p>
            A massa é diferente da massa seca de pacote. Espaguete e penne industrializados costumam ser só sêmola de trigo e água. A massa de ravioli leva ovo, o que deixa ela mais macia, mais elástica e capaz de ser aberta fininha sem rasgar — justamente pra poder envolver um recheio.
          </p>
          <p>
            Bora? A ideia de massa recheada não é exclusividade italiana. Pierogi polonês, gyoza japonês, jiaozi chinês e pelmeni russo seguem a mesma lógica: massa fina em volta de um recheio, fervida ou grelhada. Cada cultura chegou na mesma solução pra um problema parecido — como fazer um recheio render mais e durar mais.
          </p>

          {/* DIFERENÇA */}
          <h2 id="diferenca">Ravioli, nhoque e tortellini: qual a diferença</h2>

          <p>
            As três aparecem juntas no cardápio de restaurante italiano e é fácil misturar os nomes. Mas são famílias diferentes de massa, com origem e técnica próprias.
          </p>
          <p>
            <strong>Nhoque não tem recheio.</strong> É feito de batata cozida amassada, ou abóbora, ou ricota, misturada com farinha e moldada em bolinhas pequenas — ovais, com aquela marca de garfo. Não existe "nhoque recheado" tradicional. Se tem recheio dentro, já é outra massa.
          </p>
          <p>
            <strong>Tortellini é menor e redondo, dobrado em anel.</strong> Vem de Bologna e Modena, tradicionalmente recheado com carne — presunto, mortadela, parmesão — e servido clássico em caldo de carne, não com molho. O formato lembra um umbigo, e tem até lenda local sobre isso.
          </p>
          <p>
            <strong>Ravioli é o guarda-chuva mais largo.</strong> Quadrado ou redondo, achatado, com bordas seladas e recheio que varia por região — de queijo e espinafre no norte a abóbora em Mantova. Se a massa recheada que você está vendo não é um anel pequeno nem uma bolinha sem recheio, é provavelmente um ravioli.
          </p>

          {/* RECHEIOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/34278817/pexels-photo-34278817.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Tábua com variedade de queijos frescos, usados em recheios de massas recheadas"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Justin Agyarko / Pexels</p>
          </div>

          <h2 id="recheios" className="img-above">Recheios: o que vai dentro do ravioli</h2>

          <p>
            O recheio é o motivo de a massa existir, não um complemento. Os quatro clássicos cobrem praticamente tudo que você vai encontrar pronto ou vai querer fazer em casa.
          </p>
          <p>
            <strong>Ricota e espinafre.</strong> O mais comum em supermercado e o mais seguro pra quem não sabe o que vai gostar. Leve, levemente salgado, combina com manteiga e sálvia ou um molho de tomate simples.
          </p>
          <p>
            <strong>Carne.</strong> Carne moída refogada com cebola e parmesão, às vezes com um toque de noz-moscada. Pede molho mais encorpado — tomate, ragu, ou um bolonhesa se não estiver com pressa.
          </p>
          <p>
            <strong>Abóbora.</strong> Mais comum na receita tradicional de Mantova, no norte da Itália. Doce e terroso, combina de propósito com manteiga derretida e um fiapo de sálvia — o contraste é parte da graça.
          </p>
          <p>
            <strong>Queijo e presunto, ou quatro queijos.</strong> Versão mais encorpada, geralmente com mais sal. Combina bem com molho branco ou simplesmente manteiga, porque o recheio já carrega sabor suficiente sozinho.
          </p>

          {/* FRESCO, SECO OU CONGELADO */}
          <h2 id="fresco-congelado">Fresco, seco ou congelado: qual escolher</h2>

          <p>
            A prateleira do mercado costuma oferecer três versões, e cada uma resolve uma situação diferente.
          </p>
          <p>
            <strong>Fresco</strong> vem na seção refrigerada, com massa mais fina e macia. Dura 2-3 dias na geladeira depois de aberto, cozinha em 3-4 minutos. É a opção pra quando você vai usar em até dois dias e quer a textura mais delicada.
          </p>
          <p>
            <strong>Congelado</strong> tem massa levemente mais grossa — precisa aguentar o congelamento sem rasgar. Dura meses no freezer, cozinha direto sem descongelar, em 6-9 minutos. É a opção pro dia a dia: sempre tem uma embalagem guardada pra quando a <a href="/pt/funcionalidades/cardapio-semanal">semana aperta</a> e o jantar precisa sair rápido.
          </p>
          <p>
            <strong>Seco</strong> (tipo tortellini industrializado de pacote, sem refrigeração) existe mas é menos comum pra ravioli especificamente. Dura meses na despensa sem geladeira, mas a textura da massa fica mais firme — nunca chega perto da versão fresca.
          </p>

          {/* COMO COZINHAR */}
          <h2 id="como-cozinhar">Como cozinhar ravioli sem errar</h2>

          <p>
            Ravioli não é macarrão comum, e tratar igual é o erro mais frequente de quem cozinha pela primeira vez.
          </p>
          <p>
            <strong>Água com sal, fervura suave — não violenta.</strong> Uma fervura muito forte joga o ravioli contra a panela e as paredes, e a massa recheada não aguenta o impacto repetido tão bem quanto um espaguete liso. Baixe o fogo pra manter só bolhas moderadas.
          </p>
          <p>
            <strong>Não lote a panela.</strong> Ravioli precisa de espaço pra boiar livre. Cozinhe em lotes se a panela for pequena — amontoado, um gruda no outro e a massa que está embaixo cozinha mais que a de cima.
          </p>
          <p>
            <strong>Pronto é quando sobe.</strong> Fresco sobe à superfície em 3-4 minutos. Congelado, direto do freezer, leva 6-9 minutos. Retire um e corte ao meio se tiver dúvida — a massa deve estar macia por igual, sem núcleo cru.
          </p>
          <p>
            <strong>Escorra com cuidado.</strong> Escumadeira em vez de despejar tudo no escorredor. Jogar com força quebra a borda selada e o recheio sai direto pra água — triste destino pra um recheio que você passou tempo fazendo.
          </p>

          {/* MOLHO */}
          <h2 id="molho">Molho: o que combina com ravioli</h2>

          <p>
            A regra é simples: recheio delicado pede molho leve, recheio robusto aguenta molho pesado. Inverter isso é o jeito mais rápido de desperdiçar um bom recheio.
          </p>
          <p>
            <strong>Manteiga e sálvia</strong> é o combo clássico pra ricota, espinafre e abóbora. Derrete manteiga até dourar levemente, joga folhas de sálvia, e regue por cima — sem afogar.
          </p>
          <p>
            <strong>Molho de tomate ou ragu</strong> funciona com recheio de carne, que tem corpo suficiente pra não sumir embaixo de um molho mais pesado.
          </p>
          <p>
            <strong>Creme de leite ou molho branco leve</strong> combina com queijo e presunto, sem competir com o sal que o recheio já traz.
          </p>

          {/* COMPRAR E GUARDAR */}
          <h2 id="comprar-guardar">Como comprar e guardar</h2>

          <p>
            Ravioli pronto está na seção de massas frescas ou no congelador de qualquer supermercado grande. Preço médio: R$ 15-30 por 400-500g, variando por recheio e marca — os de queijo e presunto tendem a custar mais que os de ricota e espinafre.
          </p>
          <p>
            Fresco, guarde na embalagem original ou num pote fechado, consumindo em até 2-3 dias. Congelado, mantenha no freezer até a data de validade e nunca descongele antes de cozinhar — a massa amolece e gruda.
          </p>
          <p>
            Se fizer em casa, espalhe o ravioli cru numa bandeja com farinha, sem um encostar no outro, e congele por 1-2 horas antes de juntar tudo num saco. Esse passo evita que a massa vire um bloco único difícil de separar depois. Na <a href="/pt/funcionalidades/despensa">despensa</a>, mantenha o registro de quando comprou — massa recheada não é item pra esquecer no fundo do freezer por seis meses.
          </p>
          <p>
            Se a sua cozinha gira em torno de receitas que usam ricota fresca, vale ler sobre <a href="/pt/blog/o-que-e-ricota">o que é ricota</a> — um dos recheios mais comuns de ravioli e também um dos mais fáceis de errar na hora de escolher no mercado. E se você gosta de guardar as combinações que funcionaram, um <a href="/pt/blog/caderno-de-receitas">caderno de receitas</a> evita que aquele molho perfeito de sálvia vire lembrança vaga do mês passado.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre ravioli</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Ravioli e nhoque são a mesma coisa?</p>
              <p className="faq-a">
                Não. Ravioli é massa recheada e selada, cozida em água fervente. Nhoque não tem recheio — é massa de batata (ou abóbora, ou ricota) moldada em bolinhas. Dividem a mesma panela, não a mesma técnica.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre ravioli e tortellini?</p>
              <p className="faq-a">
                O recheio é parecido, mas o formato muda. Ravioli é quadrado ou redondo e achatado. Tortellini é um anelzinho pequeno, dobrado em volta do dedo, de Bologna e Modena, tradicionalmente servido em caldo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Ravioli fresco ou congelado: qual escolher?</p>
              <p className="faq-a">
                Fresco é mais macio mas dura só 2-3 dias na geladeira. Congelado dura meses e cozinha direto, sem descongelar. Pra dia a dia, congelado resolve. Pra ocasião especial, fresco compensa o esforço.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto tempo cozinha o ravioli?</p>
              <p className="faq-a">
                Fresco cozinha em 3-4 minutos e sobe à superfície quando pronto. Congelado leva 6-9 minutos, direto do freezer. Confira a embalagem, porque o tempo muda por marca e espessura da massa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Que molho combina com ravioli?</p>
              <p className="faq-a">
                Depende do recheio. Queijo ou abóbora combina com manteiga e sálvia. Carne aguenta molho de tomate ou ragu. Recheio leve pede molho leve; recheio robusto aguenta molho pesado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra congelar ravioli caseiro?</p>
              <p className="faq-a">
                Dá. Espalhe cru numa bandeja com farinha, sem encostar um no outro, e congele por 1-2 horas antes de juntar num saco. Assim não vira um bloco só. Cozinha direto do freezer.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Ravioli tem glúten?</p>
              <p className="faq-a">
                O tradicional tem, porque a massa leva farinha de trigo e ovo. Existem versões sem glúten com farinha de arroz ou milho — a textura fica mais quebradiça, mas o recheio é igual.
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
            <h2>Ravioli congelado na despensa. Molho decidido. Lista pronta.</h2>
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
