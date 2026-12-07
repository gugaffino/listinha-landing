import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Polpa de tomate: o que é e qual a diferença do extrato',
  description: 'Polpa de tomate não é a mesma coisa que extrato ou molho. Veja a diferença entre os três, como usar na receita certa, fazer em casa e guardar depois de aberta.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/polpa-de-tomate',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/polpa-de-tomate',
      en: 'https://www.miseemcasa.com.br/en/blog/polpa-de-tomate',
      es: 'https://www.miseemcasa.com.br/es/blog/polpa-de-tomate',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/polpa-de-tomate',
    },
  },
  openGraph: {
    title: 'Polpa de tomate: o que é e qual a diferença do extrato',
    description: 'Polpa de tomate não é a mesma coisa que extrato ou molho. Veja a diferença entre os três, como usar na receita certa, fazer em casa e guardar depois de aberta.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/polpa-de-tomate',
    images: [
      {
        url: 'https://images.pexels.com/photos/6611594/pexels-photo-6611594.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Potes de vidro com conservas caseiras organizados em estante de madeira — armazenamento de polpa de tomate',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Polpa de tomate: o que é e qual a diferença do extrato',
    description: 'Polpa de tomate não é a mesma coisa que extrato ou molho. Veja a diferença entre os três, como usar na receita certa, fazer em casa e guardar depois de aberta.',
    images: ['https://images.pexels.com/photos/6611594/pexels-photo-6611594.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Polpa de tomate é a mesma coisa que extrato de tomate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. A polpa é o tomate batido ou passado, com consistência líquida e sabor suave. O extrato é a polpa cozida por horas até reduzir — vira uma pasta espessa e concentrada, geralmente vendida em lata ou bisnaga. Usar extrato no lugar de polpa sem diluir deixa o prato salgado e concentrado demais.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre polpa, purê e molho de tomate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Polpa e purê são praticamente a mesma coisa na prática brasileira — tomate passado, sem casca e sem semente, com pouco ou nenhum tempero. O molho de tomate já vem pronto para comer: tem cebola, alho, ervas, às vezes açúcar, e normalmente mais sal. A polpa é a base neutra. O molho é o prato quase terminado.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como usar polpa de tomate numa receita que pede molho?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Refogue cebola e alho no azeite, acrescente a polpa, sal, uma pitada de açúcar para cortar a acidez e as ervas que a receita pedir. Deixe reduzir por 10-15 minutos em fogo baixo. Em 15 minutos você tem o molho que a receita queria, só que com o sal e o tempero no ponto que você escolheu.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá para fazer polpa de tomate em casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Escalde os tomates em água fervente por 1 minuto, passe para água com gelo, retire a pele e as semente, bata no liquidificador ou passe na peneira. Cozinhe por 5-10 minutos para engrossar um pouco. Congela bem em porções — e sai mais barato que a versão pronta quando o tomate está em promoção.',
      },
    },
    {
      '@type': 'Question',
      name: 'Polpa de tomate aberta dura quanto tempo na geladeira?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'De 3 a 5 dias em pote de vidro fechado na geladeira. Depois disso, a acidez do tomate já não garante segurança. Se abriu e sabe que não vai usar tudo, congele o restante em porções — em cubos de gelo ou potes pequenos — e use direto do freezer na próxima receita.',
      },
    },
    {
      '@type': 'Question',
      name: 'Polpa de tomate engorda ou tem muita caloria?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Sem açúcar ou óleo adicionado, a polpa fica perto de 20-30 calorias por 100g — próximo do tomate fresco, porque é majoritariamente água e fibra. O que muda a conta é o que você acrescenta depois: açúcar, óleo em excesso ou um molho industrializado com mais sal e conservantes.',
      },
    },
    {
      '@type': 'Question',
      name: 'Onde comprar polpa de tomate boa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Qualquer supermercado tem, na seção de enlatados e conservas, em lata, caixinha ou pote de vidro. Leia o rótulo: a melhor opção tem só tomate e, no máximo, ácido cítrico como conservante. Marcas com açúcar ou sal nos primeiros ingredientes já estão mais perto de um molho do que de uma polpa.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Polpa de tomate: o que é e qual a diferença do extrato',
  description: 'Polpa de tomate não é a mesma coisa que extrato ou molho. Veja a diferença entre os três, como usar na receita certa, fazer em casa e guardar depois de aberta.',
  image: 'https://images.pexels.com/photos/6611594/pexels-photo-6611594.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/polpa-de-tomate',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Polpa de tomate', item: 'https://www.miseemcasa.com.br/pt/blog/polpa-de-tomate' },
  ],
}

export default function PolpaDeTomatePt() {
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
            <li className="breadcrumb-current" aria-current="page">Polpa de tomate</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-07">07 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Polpa de tomate: para que serve e qual é a diferença do extrato
          </h1>
          <p className="blog-desc">
            Todo mundo tem uma lata ou caixinha na despensa. Poucas pessoas sabem dizer, na hora, se aquilo é polpa, extrato, purê ou molho — e a receita sai diferente dependendo da resposta. Aqui está a diferença prática, sem rodeio.
          </p>

          <div className="answer-box">
            <p>
              <strong>Polpa de tomate</strong> é o tomate batido ou passado, sem casca e sem semente, com pouco ou nenhum tempero adicionado.
              É uma base neutra — não um molho pronto.
              Diferente do <strong>extrato</strong>, que é mais concentrado, e do <strong>molho</strong>, que já vem temperado, a polpa deixa você no controle do sal e do resto da receita.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/6611594/pexels-photo-6611594.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Potes de vidro com conservas caseiras organizados em estante de madeira — armazenamento de polpa de tomate"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Dale Jackson / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é polpa de tomate</a></li>
              <li><a href="#diferenca">Polpa, extrato, purê e molho: qual a diferença</a></li>
              <li><a href="#nutricao">Vale a pena pelo licopeno</a></li>
              <li><a href="#como-usar">Como usar na cozinha</a></li>
              <li><a href="#caseira">Como fazer polpa em casa</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/10054918/pexels-photo-10054918.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Tomates frescos, azeite de oliva e moedor de pimenta sobre mesa de cozinha — ingredientes para preparar molho de tomate"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ron Lach / Pexels</p>
          </div>

          <h2 id="o-que-e" className="img-above">O que é polpa de tomate</h2>

          <p>
            Polpa de tomate é o resultado de passar o tomate maduro — sem casca e sem semente — por um processo simples de cozimento e trituração. O produto final é líquido, de cor vermelha viva, com sabor de tomate puro e pouco ou nenhum tempero adicionado.
          </p>
          <p>
            No Brasil, aparece em lata, caixinha tipo Tetra Pak e pote de vidro. É um dos itens mais vendidos da seção de enlatados, mas também um dos mais confundidos com o vizinho de prateleira: o extrato.
          </p>
          <p>
            A composição ideal é curta. Tomate e, no máximo, ácido cítrico como conservante natural. Algumas marcas adicionam açúcar ou sal — não é defeito, mas já desloca o produto um pouco na direção de um molho pronto. Vale ler o rótulo antes de decidir qual levar.
          </p>
          <p>
            A cena clássica: a receita pede polpa, a despensa só tem extrato, e o prato sai concentrado e salgado demais porque ninguém diluiu nada. O contrário também acontece — quem usa polpa pensando que é extrato reclama que o molho ficou "fraco". Não ficou fraco. É outro produto.
          </p>

          {/* DIFERENÇA */}
          <h2 id="diferenca">Polpa, extrato, purê e molho: qual a diferença</h2>

          <p>
            Os quatro vêm do mesmo tomate, mas em pontos diferentes de concentração e tempero. Entender isso evita o erro mais comum de quem cozinha com produtos de tomate em casa.
          </p>
          <p>
            <strong>Polpa.</strong> Tomate batido ou passado, consistência líquida, sabor suave. Pouco ou nenhum tempero. É a base neutra deste artigo.
          </p>
          <p>
            <strong>Purê.</strong> Na prática brasileira, quase sinônimo de polpa. A legislação histórica nunca separou os dois com muita clareza — um estudo do Instituto Adolfo Lutz já notou isso nos anos 1990. Se o rótulo diz purê ou polpa, trate como a mesma coisa.
          </p>
          <p>
            <strong>Extrato.</strong> A polpa cozida por horas até perder boa parte da água. Vira uma pasta espessa, escura e concentrada, geralmente vendida em lata pequena ou bisnaga. Usar extrato sem diluir em água ou caldo deixa qualquer receita salgada e grudenta.
          </p>
          <p>
            <strong>Molho de tomate.</strong> É a polpa já temperada — cebola, alho, ervas, às vezes açúcar, e em geral bem mais sal. É um prato quase pronto, não um ingrediente de base. Quando a receita pede "molho" e você só tem polpa, o ajuste é simples: tempere você mesmo.
          </p>
          <p>
            Regra prática para o dia a dia: se a receita pede molho e você tem polpa, refogue cebola e alho antes de adicionar. Se pede polpa e você tem extrato, dilua em água ou caldo até voltar à consistência líquida. Em qualquer dos dois casos, provar e ajustar o sal no final resolve o resto.
          </p>

          {/* NUTRIÇÃO / LICOPENO */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/35567499/pexels-photo-35567499.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Potes de vidro com conservas artesanais alinhados em estante rústica de madeira"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yasin Onuş / Pexels</p>
          </div>

          <h2 id="nutricao" className="img-above">Vale a pena pelo licopeno</h2>

          <p>
            Tomate em qualquer forma é majoritariamente água e fibra. Sem açúcar ou óleo adicionado, a polpa fica perto de 20-30 calorias por 100g — próximo do tomate fresco. O que muda a conta é o que entra depois: açúcar, excesso de óleo ou um molho industrializado com mais sal.
          </p>
          <p>
            O licopeno é o pigmento que dá a cor vermelha ao tomate e tem efeito antioxidante estudado. A parte curiosa: cozinhar o tomate aumenta a quantidade de licopeno disponível para o corpo absorver, em vez de destruir o benefício como aconteceria com outras vitaminas sensíveis ao calor.
          </p>
          <p>
            A combinação que funciona melhor é tomate cozido com um pouco de <a href="/pt/blog/azeite-de-oliva">azeite de oliva</a> — o licopeno é lipossolúvel, então a gordura ajuda a absorção. É basicamente o motivo pelo qual molho de tomate refogado em azeite não é só sabor. É química básica de cozinha funcionando a seu favor.
          </p>
          <p>
            Não é remédio nem suplemento. É um ingrediente barato que, usado com regularidade, entra numa alimentação razoável sem exigir nenhuma mudança de hábito forçada.
          </p>

          {/* COMO USAR */}
          <h2 id="como-usar">Como usar polpa de tomate na cozinha</h2>

          <p>
            A polpa entra em qualquer prato que peça uma base de tomate — a vantagem é que você decide o tempero, não a fábrica.
          </p>
          <p>
            <strong>Molho de macarrão.</strong> Refogue cebola e <a href="/pt/blog/o-que-e-alho">alho</a> no azeite, acrescente a polpa, sal e uma pitada de açúcar para cortar a acidez. Deixe reduzir 10-15 minutos em fogo baixo. Manjericão ou orégano no final.
          </p>
          <p>
            <strong>Refogados e ensopados.</strong> Entra junto com a carne ou o feijão, no início do cozimento, pra dar corpo e cor ao caldo. Funciona bem em carne de panela, feijoada e caldos mais grossos.
          </p>
          <p>
            <strong>Sopas.</strong> Uma xícara de polpa dilui bem em caldo de legumes ou de carne. Dá acidez e cor sem precisar de tomate fresco picado.
          </p>
          <p>
            <strong>Pizza caseira.</strong> Tempere a polpa com alho, orégano e um fio de azeite antes de espalhar na massa. Fica mais barato e mais simples do que comprar molho de pizza pronto.
          </p>
          <p>
            Dica de rotina: congele a polpa que sobrar em forminhas de gelo ou potes pequenos. Na hora de cozinhar, é só tirar a quantidade certa do freezer — sem abrir uma lata nova pra usar só a metade.
          </p>

          {/* CASEIRA */}
          <h2 id="caseira">Como fazer polpa de tomate em casa</h2>

          <p>
            Dá pra fazer em casa com tomate maduro, principalmente quando está em promoção ou sobrando da feira.
          </p>
          <p>
            Escalde os tomates em água fervente por 1 minuto, transfira para água com gelo, e a pele solta fácil com a mão. Corte, retire as semente, e bata no liquidificador — ou passe numa peneira se preferir sem nenhum pedaço.
          </p>
          <p>
            Cozinhe em fogo médio por 5-10 minutos para engrossar levemente e concentrar o sabor. Não precisa de sal nem tempero nesse ponto — isso fica pra hora de usar.
          </p>
          <p>
            Congela bem por até 3 meses, em porções do tamanho que você costuma usar numa receita. Quando o quilo do tomate cai no mercado, vale fazer um lote maior e guardar — sai mais barato do que comprar pronto.
          </p>

          {/* COMPRAR E GUARDAR */}
          <h2 id="comprar-guardar">Como comprar e guardar na despensa</h2>

          <p>
            Qualquer supermercado tem polpa de tomate na seção de enlatados e conservas. Preço típico: R$ 3-7 por embalagem de 300-520g, dependendo da marca e da embalagem.
          </p>
          <p>
            Leia o rótulo antes de decidir. A melhor opção tem só tomate e, no máximo, ácido cítrico. Marcas com açúcar ou sal logo no início da lista de ingredientes já estão mais perto de um molho temperado do que de uma polpa neutra.
          </p>
          <p>
            Fechada, a lata ou caixinha dura meses na <a href="/pt/funcionalidades/despensa">despensa</a>, junto com os outros enlatados. Depois de aberta, vai pra geladeira em pote de vidro fechado e dura 3-5 dias. Se não for usar tudo nesse prazo, congele o restante em porções.
          </p>
          <p>
            Vale colocar polpa de tomate como item fixo no <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> — é a base de molho, sopa e refogado em pelo menos três ou quatro jantares de uma semana comum.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre polpa de tomate</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Polpa de tomate é a mesma coisa que extrato de tomate?</p>
              <p className="faq-a">
                Não. A polpa é líquida e de sabor suave. O extrato é a polpa cozida por horas até reduzir numa pasta espessa e concentrada. Usar extrato no lugar de polpa sem diluir deixa o prato salgado e concentrado demais.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre polpa, purê e molho de tomate?</p>
              <p className="faq-a">
                Polpa e purê são praticamente a mesma coisa na prática brasileira. O molho já vem pronto para comer, com cebola, alho, ervas e mais sal. A polpa é a base neutra; o molho é o prato quase terminado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como usar polpa de tomate numa receita que pede molho?</p>
              <p className="faq-a">
                Refogue cebola e alho no azeite, acrescente a polpa, sal, uma pitada de açúcar e as ervas que a receita pedir. Deixe reduzir 10-15 minutos. Em 15 minutos você tem o molho, com o tempero no ponto que você escolheu.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá para fazer polpa de tomate em casa?</p>
              <p className="faq-a">
                Sim. Escalde os tomates, retire pele e semente, bata ou passe na peneira e cozinhe por 5-10 minutos para engrossar. Congela bem em porções e sai mais barato quando o tomate está em promoção.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Polpa de tomate aberta dura quanto tempo na geladeira?</p>
              <p className="faq-a">
                De 3 a 5 dias em pote de vidro fechado. Depois disso a acidez do tomate não garante mais segurança. Se não vai usar tudo, congele o restante em porções pequenas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Polpa de tomate engorda ou tem muita caloria?</p>
              <p className="faq-a">
                Não. Sem açúcar ou óleo adicionado, fica perto de 20-30 calorias por 100g, próximo do tomate fresco. O que muda a conta é o que você acrescenta depois.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Onde comprar polpa de tomate boa?</p>
              <p className="faq-a">
                Em qualquer supermercado, na seção de enlatados. Leia o rótulo: a melhor opção tem só tomate e, no máximo, ácido cítrico como conservante.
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
            <h2>Polpa de tomate na despensa. Cebola e alho na lista. Jantar resolvido.</h2>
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
