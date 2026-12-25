import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Leite de coco é saudável: benefícios, calorias e uso',
  description: 'Leite de coco tem ferro, potássio e gordura boa (MCT), mas é calórico e rico em gordura saturada. Veja o que a ciência confirma e como usar com moderação.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/leite-de-coco-e-saudavel',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/leite-de-coco-e-saudavel',
      en: 'https://www.miseemcasa.com.br/en/blog/leite-de-coco-e-saudavel',
      es: 'https://www.miseemcasa.com.br/es/blog/leite-de-coco-e-saudavel',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/leite-de-coco-e-saudavel',
    },
  },
  openGraph: {
    title: 'Leite de coco é saudável: benefícios, calorias e uso',
    description: 'Leite de coco tem ferro, potássio e gordura boa (MCT), mas é calórico e rico em gordura saturada. Veja o que a ciência confirma e como usar com moderação.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/leite-de-coco-e-saudavel',
    images: [
      {
        url: 'https://images.pexels.com/photos/4294735/pexels-photo-4294735.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Leite de coco fresco em jarra de vidro ao lado de coco ralado e metades de coco — preparo caseiro de leite de coco',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leite de coco é saudável: benefícios, calorias e uso',
    description: 'Leite de coco tem ferro, potássio e gordura boa (MCT), mas é calórico e rico em gordura saturada. Veja o que a ciência confirma e como usar com moderação.',
    images: ['https://images.pexels.com/photos/4294735/pexels-photo-4294735.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Leite de coco e água de coco são a mesma coisa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Água de coco é o líquido natural de dentro do coco verde — baixa caloria, rica em potássio, quase sem gordura. Leite de coco é extraído da polpa branca madura, prensada com água — bem mais calórico e gorduroso. São dois produtos diferentes que moram na mesma prateleira do mercado.',
      },
    },
    {
      '@type': 'Question',
      name: 'Leite de coco engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende da quantidade. Uma ou duas colheres numa moqueca dividida em quatro porções não pesa quase nada na conta calórica. Beber a lata inteira como se fosse água de coco, todo dia, é outra história — a versão enlatada tem entre 180 e 230 kcal a cada 100ml.',
      },
    },
    {
      '@type': 'Question',
      name: 'Leite de coco tem colesterol?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. É um produto 100% vegetal, então não contém colesterol — colesterol só existe em alimentos de origem animal. Tem, sim, bastante gordura saturada na forma de triglicerídeos de cadeia média (MCT), que o corpo processa de forma diferente da gordura saturada de origem animal, mas que ainda assim pede moderação.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra substituir leite de coco por leite de vaca nas receitas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Em receitas salgadas e doces, sim, na mesma proporção — o sabor muda, mas a textura funciona bem. Nutricionalmente não são equivalentes: leite de vaca tem bem mais proteína e menos gordura. Para quem tem intolerância à lactose ou segue dieta vegana, leite de coco é uma troca sólida; para quem busca só reduzir calorias, não é a melhor escolha.',
      },
    },
    {
      '@type': 'Question',
      name: 'Por que o leite de coco separa dentro da lata?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É normal, não estragou. A parte gorda sobe e fica sólida ou cremosa em cima, o líquido mais fino fica embaixo. Basta misturar bem antes de usar. Se a lata estiver gelada, essa separação fica ainda mais visível — e é justamente essa parte de cima, mais densa, que vira "creme de coco" em receitas doces.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quem tem intolerância à lactose pode tomar leite de coco?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Leite de coco não tem lactose nem a proteína do leite de vaca, então é seguro para quem tem intolerância à lactose ou alergia à proteína do leite. Vale ler o rótulo das versões de caixinha, que às vezes levam espessantes e açúcar adicionado.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre leite de coco de lata e de caixinha?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O de lata é mais concentrado e gorduroso — ideal para cozinhar moqueca, curry e ensopados. O de caixinha (tipo tetra pak) é diluído com mais água, pensado para beber puro ou em vitaminas, e costuma levar estabilizantes como goma guar para não separar na prateleira.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Leite de coco é saudável: benefícios, calorias e uso',
  description: 'Leite de coco tem ferro, potássio e gordura boa (MCT), mas é calórico e rico em gordura saturada. Veja o que a ciência confirma e como usar com moderação.',
  image: 'https://images.pexels.com/photos/4294735/pexels-photo-4294735.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/leite-de-coco-e-saudavel',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Leite de coco', item: 'https://www.miseemcasa.com.br/pt/blog/leite-de-coco-e-saudavel' },
  ],
}

export default function LeiteDeCocoPt() {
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
            <li className="breadcrumb-current" aria-current="page">Leite de coco</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-25">25 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Leite de coco: o que é, se é saudável e como usar na cozinha
          </h1>
          <p className="blog-desc">
            Mora na mesma prateleira da água de coco, mas não tem nada a ver com ela. É a base da moqueca, do curry e de meia dúzia de vitaminas veganas — e também é bem mais calórico do que a maioria imagina. Aqui está o que a ciência confirma sobre leite de coco, sem exagero de benefício e sem demonizar a lata.
          </p>

          <div className="answer-box">
            <p>
              <strong>Leite de coco</strong> é saudável com moderação: tem ferro, potássio e gordura boa na forma de triglicerídeos de cadeia média (MCT), mas também é calórico e rico em gordura saturada.
              A versão enlatada tem entre <strong>180 e 230 kcal a cada 100ml</strong> — quase o dobro do leite integral de vaca.
              Não substitui o leite comum em proteína, mas é uma alternativa sólida pra quem tem intolerância à lactose ou segue dieta vegana.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/4294735/pexels-photo-4294735.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Leite de coco fresco em jarra de vidro ao lado de coco ralado e metades de coco — preparo caseiro de leite de coco"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Tijana Drndarski / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é leite de coco</a></li>
              <li><a href="#agua-coco-diferenca">Leite de coco ou água de coco: qual a diferença</a></li>
              <li><a href="#e-saudavel">Leite de coco é saudável? O que diz a ciência</a></li>
              <li><a href="#calorias-engorda">Calorias e leite de coco engorda?</a></li>
              <li><a href="#como-usar">Como usar na cozinha</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é leite de coco</h2>

          <p>
            Leite de coco é o líquido extraído da polpa branca madura do coco, ralada e prensada com água quente, depois coada. Não é o líquido que já vem naturalmente dentro do coco — essa é a água de coco, um produto completamente diferente que explico no próximo tópico.
          </p>
          <p>
            É ingrediente central na culinária do litoral nordestino: moqueca, vatapá, bobó de camarão e caruru não existem sem ele. Também aparece forte na cozinha tailandesa, indiana e indonésia, em curries e sopas. A gordura do leite de coco é o que dá liga e corpo a esses pratos — sem ele, moqueca vira só peixe ensopado com tristeza.
          </p>
          <p>
            No processo industrial, a primeira prensagem da polpa ralada gera um líquido mais concentrado e gorduroso — às vezes vendido separadamente como "creme de coco". As prensagens seguintes, com mais água, resultam num leite mais diluído. O que chega às prateleiras do supermercado costuma ser uma mistura padronizada dessas prensagens.
          </p>
          <p>
            No mercado brasileiro aparece em três formatos: lata (mais gorduroso, feito pra cozinhar), caixinha tipo tetra pak (mais diluído, pensado pra beber puro ou em vitaminas) e pó, que você reconstitui com água.
          </p>

          {/* ÁGUA DE COCO VS LEITE DE COCO */}
          <h2 id="agua-coco-diferenca">Leite de coco ou água de coco: qual a diferença</h2>

          <p>
            A confusão é comum porque os dois produtos ficam lado a lado na mesma gôndola e têm nome parecido. Quem pega a lata errada no mercado só percebe na hora de abrir — e descobre que o que ia virar vitamina leve virou uma bomba calórica.
          </p>
          <p>
            Água de coco é o líquido que já existe naturalmente dentro do coco verde, antes de amadurecer. Tem cerca de 19 kcal a cada 100ml, é rica em potássio e outros eletrólitos, e quase não tem gordura. É basicamente uma bebida isotônica natural.
          </p>
          <p>
            Leite de coco não existe pronto dentro do coco — ele precisa ser feito, prensando a polpa branca madura com água. O resultado é um líquido opaco, cremoso, com 180-230 kcal a cada 100ml na versão enlatada e bastante gordura. São parentes só no nome.
          </p>
          <p>
            Regra prática: se a receita pede "leite de coco" pra moqueca, curry ou um bolo, é a versão gorda da lata ou da caixinha. Se você quer só se hidratar depois do treino, é água de coco que você procura — e nenhuma lata de leite de coco serve pra isso.
          </p>

          {/* É SAUDÁVEL */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37332211/pexels-photo-37332211.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mãos quebrando ovos numa tigela com vegetais e farinha, preparando um prato caseiro — tipo de receita em que o leite de coco costuma entrar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Gu Ko / Pexels</p>
          </div>

          <h2 id="e-saudavel" className="img-above">Leite de coco é saudável? O que diz a ciência</h2>

          <p>
            A resposta curta é: depende da quantidade e do que você compara. Leite de coco não é veneno nem milagre — é um ingrediente gorduroso com alguns pontos a favor e outros que pedem atenção.
          </p>
          <p>
            <strong>A favor:</strong> boa parte da gordura do leite de coco vem na forma de triglicerídeos de cadeia média (MCT), que o fígado processa de forma mais rápida do que a gordura saturada de cadeia longa da manteiga ou da carne gorda — viram energia disponível quase na hora, em vez de ficar armazenados. O ácido láurico, presente em boa quantidade, mostra propriedade antimicrobiana em estudos de laboratório, mas a evidência em humanos consumindo comida (não suplemento concentrado) ainda é limitada.
          </p>
          <p>
            <strong>Nutrientes:</strong> tem potássio, ferro, magnésio e manganês em quantidades moderadas. Por ser 100% vegetal, não tem colesterol — colesterol só existe em alimento de origem animal. Em compensação, tem bem menos proteína do que o leite de vaca: cerca de 2g a cada 100ml, contra 3-3,5g do leite integral.
          </p>
          <p>
            <strong>O que pede ressalva:</strong> é rico em gordura saturada pros padrões recomendados por órgãos de saúde como OMS e American Heart Association, que sugerem moderar esse tipo de gordura na dieta. Boa parte das alegações mais ousadas sobre leite de coco — "emagrece", "fortalece a imunidade", "melhora a pele" — vem de estudos com óleo de coco concentrado ou com dose muito maior do que qualquer receita usa, não com o leite diluído que vai na panela. Vale tratar com o mesmo ceticismo que qualquer promessa de alimento milagroso.
          </p>

          {/* CALORIAS E ENGORDA */}
          <h2 id="calorias-engorda">Calorias e leite de coco engorda?</h2>

          <p>
            Número concreto: leite de coco enlatado integral tem entre 180 e 230 kcal a cada 100ml, com cerca de 20g de gordura — a maior parte na forma de MCT — e só 2g de proteína. É quase o dobro das 60 kcal do leite integral de vaca na mesma quantidade.
          </p>
          <p>
            Engordar depende de quantidade e contexto, não do ingrediente isolado. Uma ou duas colheres de sopa numa moqueca que rende quatro porções diluem a caloria de forma que praticamente não pesa na conta do dia. O problema é tratar a lata como bebida — virar meio litro de leite de coco achando que é água de coco "saudável e leve", que é exatamente o erro descrito lá em cima.
          </p>
          <p>
            Quem está de olho em caloria ou colesterol deve usar com moderação, principalmente a versão de lata. Quem só quer cozinhar uma moqueca de vez em quando não precisa se preocupar com a conta — o problema nunca foi a colher na panela, foi a lata inteira bebida puro no copo.
          </p>

          {/* COMO USAR */}
          <h2 id="como-usar">Como usar leite de coco na cozinha</h2>

          <p>
            Leite de coco entra fácil no <a href="/pt/funcionalidades/cardapio-semanal">cardápio da semana</a> porque resolve textura e sabor em pratos que já fazem parte da rotina de quem cozinha.
          </p>
          <p>
            <strong>Moqueca e bobó de camarão.</strong> O clássico. Entra no fim do cozimento, depois do refogado de peixe ou camarão, junto com dendê e pimentão. Ferve pouco pra não talhar.
          </p>
          <p>
            <strong>Curry e sopas.</strong> Dissolve bem em caldo quente. Funciona com frango, legumes, grão-de-bico — qualquer coisa que peça um molho cremoso com especiaria. Use a versão de lata, mais concentrada.
          </p>
          <p>
            <strong>Vitaminas e smoothies veganos.</strong> A versão de caixinha, mais diluída, substitui leite comum em vitamina de banana, mamão ou abacate. Fica mais cremoso do que com água, mais leve do que com leite de lata.
          </p>
          <p>
            <strong>Sobremesas e cremes.</strong> A parte sólida que sobe na lata gelada funciona como chantilly vegano, batida com um pouco de açúcar. Também substitui creme de leite em receitas de mousse e pudim vegano.
          </p>
          <p>
            <strong>Arroz de coco.</strong> Troque parte da água do cozimento por leite de coco — metade água, metade leite, mais ou menos. Fica perfumado e vai bem com peixe e frutos do mar.
          </p>

          {/* COMPRAR E GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7262983/pexels-photo-7262983.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Coleção de potes de vidro com diferentes alimentos secos organizados em prateleira de madeira"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Sarah Chai / Pexels</p>
          </div>

          <h2 id="comprar-guardar" className="img-above">Como comprar e guardar leite de coco</h2>

          <p>
            Pra cozinhar — moqueca, curry, arroz — prefira a lata, mais gorda e concentrada. Pra beber puro ou bater vitamina, a caixinha tipo tetra pak é mais leve e prática, mas vale ler o rótulo: muitas versões levam espessante (goma guar é o mais comum) e, às vezes, açúcar adicionado que não precisa estar ali.
          </p>
          <p>
            Preço médio no Brasil: lata de 200ml fica entre R$ 4 e R$ 7; caixinha de 1 litro, entre R$ 8 e R$ 14. Marca não costuma fazer diferença grande de qualidade — o que importa é checar a lista de ingredientes e evitar versão com muito aditivo.
          </p>
          <p>
            Lata fechada dura meses em temperatura ambiente, geralmente 1-2 anos conforme a validade impressa. Depois de aberta, vai pra geladeira e dura 3-4 dias. Se sobrar e não for usar logo, congele em forma de gelo — descongela só a quantidade que precisa na próxima receita.
          </p>
          <p>
            Separar dentro da lata é normal: a parte gorda sobe e fica mais densa, o líquido mais fino fica embaixo. Misture bem antes de usar. Na <a href="/pt/funcionalidades/despensa">despensa</a>, a lata fica tranquila junto com outros enlatados — é só lembrar de repor quando acabar, o que o Mise faz sozinho se você marcar o item como comprado no <a href="/pt/blog/lista-de-compras-mercado">dia do mercado</a>.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre leite de coco</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Leite de coco e água de coco são a mesma coisa?</p>
              <p className="faq-a">
                Não. Água de coco é o líquido natural de dentro do coco verde — baixa caloria, rica em potássio, quase sem gordura. Leite de coco é extraído da polpa branca madura, prensada com água — bem mais calórico e gorduroso. São dois produtos diferentes que moram na mesma prateleira do mercado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Leite de coco engorda?</p>
              <p className="faq-a">
                Depende da quantidade. Uma ou duas colheres numa moqueca dividida em quatro porções não pesa quase nada na conta calórica. Beber a lata inteira como se fosse água de coco, todo dia, é outra história — a versão enlatada tem entre 180 e 230 kcal a cada 100ml.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Leite de coco tem colesterol?</p>
              <p className="faq-a">
                Não. É um produto 100% vegetal, então não contém colesterol — colesterol só existe em alimento de origem animal. Tem bastante gordura saturada na forma de MCT, que o corpo processa de forma diferente, mas que ainda assim pede moderação.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra substituir leite de coco por leite de vaca nas receitas?</p>
              <p className="faq-a">
                Em receitas salgadas e doces, sim, na mesma proporção — o sabor muda, mas a textura funciona. Nutricionalmente não são equivalentes: leite de vaca tem mais proteína e menos gordura. Para quem tem{' '}
                <a href="/pt/blog/o-que-e-queijo-cottage">intolerância à lactose</a> ou segue dieta vegana, é uma troca sólida.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Por que o leite de coco separa dentro da lata?</p>
              <p className="faq-a">
                É normal, não estragou. A parte gorda sobe e fica sólida ou cremosa em cima, o líquido mais fino fica embaixo. Basta misturar bem antes de usar. Gelada, essa separação fica ainda mais visível — e é essa parte de cima que vira "creme de coco" em receitas doces.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quem tem intolerância à lactose pode tomar leite de coco?</p>
              <p className="faq-a">
                Sim. Leite de coco não tem lactose nem a proteína do leite de vaca, então é seguro pra quem tem intolerância ou alergia à proteína do leite. Vale ler o rótulo das versões de caixinha, que às vezes levam espessante e açúcar adicionado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre leite de coco de lata e de caixinha?</p>
              <p className="faq-a">
                O de lata é mais concentrado e gorduroso — ideal pra cozinhar moqueca, curry e ensopados. O de caixinha é diluído com mais água, pensado pra beber puro ou em vitaminas, e costuma levar estabilizante como goma guar pra não separar na prateleira.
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
            <h2>Leite de coco na lista. Moqueca sem parar no meio pra ir ao mercado.</h2>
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
