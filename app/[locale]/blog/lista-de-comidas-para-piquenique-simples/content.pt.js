import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de comidas para piquenique simples: o que levar',
  description: 'Lista de comidas para piquenique simples por categoria, com quantidade por pessoa e dica de isopor pra nada estragar no calor de verão. Sem receita chique.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/lista-de-comidas-para-piquenique-simples',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-comidas-para-piquenique-simples',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-comidas-para-piquenique-simples',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-comidas-para-piquenique-simples',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-comidas-para-piquenique-simples',
    },
  },
  openGraph: {
    title: 'Lista de comidas para piquenique simples: o que levar',
    description: 'Lista de comidas para piquenique simples por categoria, com quantidade por pessoa e dica de isopor pra nada estragar no calor de verão. Sem receita chique.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/lista-de-comidas-para-piquenique-simples',
    images: [
      {
        url: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mulher anotando lista de piquenique em caderno sobre a bancada da cozinha',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de comidas para piquenique simples: o que levar',
    description: 'Lista de comidas para piquenique simples por categoria, com quantidade por pessoa e dica de isopor pra nada estragar no calor de verão. Sem receita chique.',
    images: ['https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quanto de comida levar por pessoa num piquenique?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Uma conta prática é 300-350g de comida sólida por pessoa quando o piquenique substitui uma refeição, ou 150-200g se for só um lanche da tarde. Some mais 1-2 frutas e um item doce por pessoa. Pra bebida, calcule 750ml por pessoa — mais no calor.',
      },
    },
    {
      '@type': 'Question',
      name: 'Que comida aguenta ficar fora da geladeira num piquenique?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pão, queijo curado, embutidos, frutas inteiras, biscoitos e bolos secos aguentam bem algumas horas fora do gelo. O problema são maionese, cremes e molhos à base de ovo ou laticínio fresco — esses precisam ficar isolados no isopor o tempo inteiro, não só no transporte.',
      },
    },
    {
      '@type': 'Question',
      name: 'Isopor ou bolsa térmica: qual escolher pro piquenique?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Isopor rígido mantém o gelo sólido por mais tempo e segura melhor em dia de sol direto. Bolsa térmica é mais prática pra levar na mochila ou no transporte público, mas perde o frio mais rápido. Pra piquenique de meio-dia inteiro, isopor. Pra lanche rápido de 1-2 horas, a bolsa resolve.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que nunca pode faltar na cesta de piquenique?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Saca-rolhas ou abridor, guardanapo, sacola pro lixo e toalha ou lona pra sentar. São os quatro itens que não têm comida nenhuma mas decidem se o piquenique funciona. Esquecer qualquer um deles vira o momento em que alguém tem que voltar correndo pra casa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra fazer piquenique sem cesta e toalha chique?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Dá, e a maioria dos piqueniques reais acontece assim. Uma mochila, uma bolsa de mercado grande e um pano qualquer de casa cumprem a mesma função. O que importa é a lista de comida e o isolamento térmico — a estética da cesta é opcional.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo a comida pode ficar fora no calor sem estragar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A regra geral é 2 horas fora da geladeira em temperatura ambiente, e apenas 1 hora se a temperatura passar de 32°C — o que é comum em piquenique de verão ao sol direto. Depois disso, o risco de contaminação sobe mesmo que o alimento pareça normal.',
      },
    },
    {
      '@type': 'Question',
      name: 'Que bebida levar além de água num piquenique?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Suco natural ou chá gelado em garrafa térmica aguentam bem o calor sem precisar de gelo extra. Refrigerante e bebida em lata viajam fácil mas pesam no isopor. Se tiver bebida alcoólica, leve separada do gelo que toca a comida e seja a última coisa a abrir.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de comidas para piquenique simples: o que levar',
  description: 'Lista de comidas para piquenique simples por categoria, com quantidade por pessoa e dica de isopor pra nada estragar no calor de verão. Sem receita chique.',
  image: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/lista-de-comidas-para-piquenique-simples',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de piquenique', item: 'https://www.miseemcasa.com.br/pt/blog/lista-de-comidas-para-piquenique-simples' },
  ],
}

export default function PiqueniquePt() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de piquenique</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-03">3 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Lista de piquenique: o que levar sem exagerar na cesta
          </h1>
          <p className="blog-desc">
            Todo piquenique tem o mesmo momento: a toalha estendida, a cesta aberta, e alguém pergunta onde está o abridor de garrafa. Essa lista resolve isso antes de acontecer — o que comprar por categoria, quanto levar por pessoa e como guardar sem nada estragar no calor.
          </p>

          <div className="answer-box">
            <p>
              Uma <strong>lista de piquenique simples</strong> cobre quatro grupos: comida que não precisa de prato nem talher, bebida com isolamento térmico, louça descartável ou lavável e os itens de logística que ninguém lembra até precisar deles.
              Pra 4 pessoas em um piquenique que substitui uma refeição, a conta gira em torno de <strong>1,2-1,4kg de comida sólida e 3 litros de bebida</strong>.
              Ajuste pra cima se o sol estiver forte — todo mundo bebe mais água do que planeja.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mulher anotando lista de piquenique em caderno sobre a bancada da cozinha"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-levar">O que levar pra um piquenique sem exagerar</a></li>
              <li><a href="#lista-por-categoria">Lista de comida por categoria</a></li>
              <li><a href="#bebida-isopor">Bebida e isopor: o que não pode faltar</a></li>
              <li><a href="#o-que-esquece">Louça, guardanapo e o que todo mundo esquece</a></li>
              <li><a href="#quantidade-por-pessoa">Quanto comprar: quantidade por pessoa</a></li>
              <li><a href="#guardar-transportar">Como guardar e transportar sem estragar no calor</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE LEVAR */}
          <h2 id="o-que-levar">O que levar pra um piquenique sem exagerar</h2>

          <p>
            Piquenique costuma virar um de dois extremos. Ou a pessoa produz um cardápio inteiro com três saladas e uma torta que não sobrevive à viagem, ou sai de casa com o que achou na geladeira e descobre no parque que esqueceu o abridor de garrafa. Os dois erram pelo mesmo motivo: decidir a comida sem decidir a logística junto.
          </p>
          <p>
            O jeito mais simples de evitar isso é tratar o piquenique como uma compra, não como uma receita. Você não precisa cozinhar nada especial — só decidir o que vai na cesta antes de sair, numa lista organizada por categoria. É a mesma lógica de qualquer <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a>: separar por grupo evita esquecer item e evita comprar duplicado.
          </p>
          <p>
            Esta lista cobre os quatro grupos que fazem um piquenique funcionar: comida de mão, bebida com isolamento térmico, louça e o conjunto de itens pequenos que ninguém lembra até o momento exato em que precisa.
          </p>

          {/* LISTA POR CATEGORIA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7543099/pexels-photo-7543099.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Pães frescos empilhados, prontos para rechear e levar no piquenique"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Daniel Dan / Pexels</p>
          </div>

          <h2 id="lista-por-categoria" className="img-above">Lista de comida por categoria</h2>

          <p>
            A regra de ouro do piquenique é simples: se precisa de prato, faca e garfo pra comer sentado numa mesa, não é prato de piquenique. A comida certa se come com a mão, em pé ou sentado na toalha, sem derramar nem precisar de talher.
          </p>

          <h3>Pra comer com a mão</h3>
          <ul className="item-list">
            <li><strong>Sanduíche natural</strong> — embrulhado em papel-alumínio, aguenta bem o transporte</li>
            <li><strong>Pão de queijo ou coxinha</strong> — assados, não os que precisam fritar na hora</li>
            <li><strong>Tábua de queijo e embutido curado</strong> — não precisa de gelo intenso, só sombra</li>
            <li><strong>Espetinho de fruta ou queijo</strong> — porção individual, nada de prato</li>
            <li><strong>Torta salgada em fatias ou mini-quiches</strong> — já cortados antes de saírem de casa</li>
          </ul>

          <h3>Frutas que viajam bem</h3>
          <ul className="item-list">
            <li><strong>Uva, morango e cereja</strong> — já lavados em potinho fechado</li>
            <li><strong>Banana e maçã</strong> — casca protege, dispensa potinho</li>
            <li><strong>Melancia e melão em cubos</strong> — num pote com tampa, não na casca</li>
            <li><strong>Tangerina</strong> — descasca com a mão, zero sujeira na toalha</li>
          </ul>

          <h3>Doce que não derrete</h3>
          <ul className="item-list">
            <li><strong>Brownie ou cookie</strong> — aguentam calor melhor que qualquer coisa com creme</li>
            <li><strong>Barra de cereal ou granola</strong> — resolve sem precisar de embalagem extra</li>
            <li><strong>Bolo de fubá ou pão de ló</strong> — corta em fatias e embrulha individual</li>
          </ul>

          <p>
            Note o que não está na lista: salada com maionese, sobremesa com chantili, qualquer coisa que precisa ficar gelada o tempo inteiro pra não virar risco. Isso não quer dizer que você não pode levar — só que precisa ficar isolado no isopor do início ao fim, nunca solto na cesta.
          </p>

          {/* BEBIDA E ISOPOR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8880742/pexels-photo-8880742.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Bebida gelada com cubos de gelo em copo — hidratação pro piquenique no calor"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ron Lach / Pexels</p>
          </div>

          <h2 id="bebida-isopor" className="img-above">Bebida e isopor: o que não pode faltar</h2>

          <p>
            Água é o item que todo mundo subestima. A conta certa é pelo menos 750ml de água por pessoa, dobrando se o piquenique for ao sol direto por mais de duas horas. Suco natural e chá gelado em garrafa térmica aguentam o calor sem depender de gelo extra — já vêm frios de casa.
          </p>
          <p>
            Refrigerante e bebida em lata viajam fácil, mas pesam no isopor e competem por espaço com a comida que realmente precisa de gelo. Se o piquenique incluir bebida alcoólica, leve separada do compartimento que toca a comida — e deixe pra abrir por último, depois que todo mundo já comeu.
          </p>
          <p>
            Isopor rígido com gelo em cubo (não gelo seco, que pode queimar o que tocar) segura temperatura por mais tempo que bolsa térmica em dia de sol forte. Pra um lanche rápido de uma ou duas horas, a bolsa resolve. Pra um piquenique que vai virar o almoço inteiro, isopor é a escolha certa.
          </p>

          {/* O QUE ESQUECE */}
          <h2 id="o-que-esquece">Louça, guardanapo e o que todo mundo esquece</h2>

          <p>
            Saca-rolhas é o parafuso allen do piquenique: ninguém pensa nele até o segundo exato em que precisa e descobre que ficou na gaveta de casa. A lista abaixo cobre os itens que não aparecem em nenhuma receita, mas decidem se o piquenique funciona.
          </p>
          <ul className="item-list">
            <li><strong>Saca-rolhas ou abridor de garrafa</strong></li>
            <li><strong>Guardanapo de papel</strong> — mais do que você acha que vai precisar</li>
            <li><strong>Pratinho e copo descartável ou de plástico reutilizável</strong></li>
            <li><strong>Sacola extra pro lixo</strong> — deixa o parque do jeito que você encontrou</li>
            <li><strong>Toalha ou lona pra sentar</strong></li>
            <li><strong>Protetor solar e repelente</strong></li>
            <li><strong>Lenço umedecido ou álcool em gel</strong></li>
          </ul>
          <p>
            Se o piquenique for pra uma ocasião específica, como aniversário no parque, a lógica de planejar com antecedência é a mesma de qualquer <a href="/pt/blog/lista-de-aniversario-o-que-comprar">lista de aniversário</a> — decidir tudo antes de sair de casa, não no meio do evento.
          </p>

          {/* QUANTIDADE POR PESSOA */}
          <h2 id="quantidade-por-pessoa">Quanto comprar: quantidade por pessoa</h2>

          <p>
            Quantidade de piquenique muda com o tipo de ocasião: lanche da tarde pede menos do que um piquenique que substitui o almoço inteiro. A tabela abaixo cobre os dois cenários pra um adulto.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Lanche rápido</th>
                <th>Refeição completa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Comida sólida</td>
                <td>150-200g</td>
                <td>300-350g</td>
              </tr>
              <tr>
                <td>Fruta</td>
                <td>1 unidade</td>
                <td>1-2 unidades</td>
              </tr>
              <tr>
                <td>Doce</td>
                <td>1 porção</td>
                <td>1 porção</td>
              </tr>
              <tr>
                <td>Bebida</td>
                <td>500ml</td>
                <td>750ml-1L</td>
              </tr>
            </tbody>
          </table>

          <p>
            Se o piquenique já é a refeição da semana no seu <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a>, vale pensar nele como qualquer outro almoço planejado — só muda o lugar onde você come, não a lógica de quanto comprar.
          </p>

          {/* GUARDAR E TRANSPORTAR */}
          <h2 id="guardar-transportar">Como guardar e transportar sem estragar no calor</h2>

          <p>
            A regra prática de segurança alimentar é 2 horas fora da geladeira em temperatura ambiente, e só 1 hora se passar de 32°C — comum em dia de piquenique de verão ao sol. Depois desse prazo, o risco de contaminação sobe mesmo que a comida pareça normal na aparência e no cheiro.
          </p>
          <p>
            Na prática: monte o isopor por camada, com os itens que precisam de mais frio no fundo, perto do gelo, e os que toleram temperatura ambiente por cima. Mantenha o isopor fechado e na sombra — abrir e fechar toda hora derrete o gelo mais rápido do que parece.
          </p>
          <p>
            Decidir o que vai na cesta antes de sair evita o destino mais comum de comida de piquenique esquecida no sol: o lixo. Não é detalhe pequeno — o Brasil desperdiça cerca de 46 milhões de toneladas de alimento por ano (Embrapa, 2023), e parte começa exatamente em decisões assim, pequenas e feitas na pressa da porta.
          </p>
          <p>
            Saber o que já tem em casa antes de sair pra comprar evita levar comida duplicada ou esquecer algo que já estava na <a href="/pt/funcionalidades/despensa">despensa</a>. É a mesma vantagem de qualquer lista bem planejada: menos decisão de última hora, menos coisa sobrando ou faltando.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre lista de piquenique</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Quanto de comida levar por pessoa num piquenique?</p>
              <p className="faq-a">
                Uma conta prática é 300-350g de comida sólida por pessoa quando o piquenique substitui uma refeição, ou 150-200g se for só um lanche da tarde. Some mais 1-2 frutas e um item doce por pessoa. Pra bebida, calcule 750ml por pessoa — mais no calor.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Que comida aguenta ficar fora da geladeira num piquenique?</p>
              <p className="faq-a">
                Pão, queijo curado, embutidos, frutas inteiras, biscoitos e bolos secos aguentam bem algumas horas fora do gelo. O problema são maionese, cremes e molhos à base de ovo ou laticínio fresco — esses precisam ficar isolados no isopor o tempo inteiro, não só no transporte.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Isopor ou bolsa térmica: qual escolher pro piquenique?</p>
              <p className="faq-a">
                Isopor rígido mantém o gelo sólido por mais tempo e segura melhor em dia de sol direto. Bolsa térmica é mais prática pra levar na mochila, mas perde o frio mais rápido. Pra piquenique de meio-dia inteiro, isopor. Pra lanche rápido de 1-2 horas, a bolsa resolve.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que nunca pode faltar na cesta de piquenique?</p>
              <p className="faq-a">
                Saca-rolhas ou abridor, guardanapo, sacola pro lixo e toalha ou lona pra sentar. São os quatro itens que não têm comida nenhuma mas decidem se o piquenique funciona. Esquecer qualquer um deles vira o momento em que alguém tem que voltar correndo pra casa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra fazer piquenique sem cesta e toalha chique?</p>
              <p className="faq-a">
                Dá, e a maioria dos piqueniques reais acontece assim. Uma mochila, uma bolsa de mercado grande e um pano qualquer de casa cumprem a mesma função. O que importa é a lista de comida e o isolamento térmico — a estética da cesta é opcional.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto tempo a comida pode ficar fora no calor sem estragar?</p>
              <p className="faq-a">
                A regra geral é 2 horas fora da geladeira em temperatura ambiente, e apenas 1 hora se a temperatura passar de 32°C — comum em piquenique de verão ao sol direto. Depois disso, o risco de contaminação sobe mesmo que o alimento pareça normal.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Que bebida levar além de água num piquenique?</p>
              <p className="faq-a">
                Suco natural ou chá gelado em garrafa térmica aguentam bem o calor sem precisar de gelo extra. Refrigerante e bebida em lata viajam fácil mas pesam no isopor. Se tiver bebida alcoólica, leve separada do gelo que toca a comida e seja a última coisa a abrir.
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
            <h2>Lista pronta antes de sair de casa. Cesta, sem drama.</h2>
            <p>
              Com o Mise, você sabe o que já tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> do piquenique sem esquecer nada.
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
