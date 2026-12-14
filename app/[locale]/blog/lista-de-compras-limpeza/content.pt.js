import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'
import CopyButton from '../../../../components/CopyButton'

export const metadata = {
  title: 'Lista de compras de limpeza: o que não pode faltar em casa',
  description: 'Lista de compras de limpeza por categoria: banheiro, cozinha, multiuso e roupa. Quanto custa por mês, o que você compra em dobro e como guardar sem bagunça.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-limpeza',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-limpeza',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-limpeza',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-limpeza',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-limpeza',
    },
  },
  openGraph: {
    title: 'Lista de compras de limpeza: o que não pode faltar em casa',
    description: 'Lista de compras de limpeza por categoria: banheiro, cozinha, multiuso e roupa. Quanto custa por mês, o que você compra em dobro e como guardar sem bagunça.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-limpeza',
    images: [
      {
        url: 'https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Carrinho de compras vazio em corredor de supermercado — hora de montar a lista de produtos de limpeza',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras de limpeza: o que não pode faltar em casa',
    description: 'Lista de compras de limpeza por categoria: banheiro, cozinha, multiuso e roupa. Quanto custa por mês, o que você compra em dobro e como guardar sem bagunça.',
    images: ['https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quais produtos de limpeza nunca podem faltar em casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os essenciais cobrem 4 áreas: banheiro (água sanitária, desinfetante, limpador de vaso), cozinha (detergente, esponja, desengordurante), multiuso (álcool 70%, pano multiuso, luva de borracha) e roupa (sabão em pó ou líquido, amaciante). Com esses quatro grupos cobertos, qualquer sujeira do dia a dia tem resposta.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa a lista de compras de limpeza por mês?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para uma pessoa morando sozinha, entre R$ 60 e R$ 100 por mês. Para um casal, entre R$ 100 e R$ 150. Para uma família de 4 pessoas, entre R$ 180 e R$ 260. O valor varia conforme o tamanho da casa e se há pets ou crianças pequenas em casa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como separar a lista de limpeza da lista do mercado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A forma mais simples é manter uma categoria própria dentro do mesmo app ou caderno — não uma lista separada que você esquece de abrir. O problema nunca foi ter duas listas. Foi misturar tudo numa coluna só e perder de vista o que já tem meio cheio em casa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra substituir vários produtos por um multiuso só?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Parcialmente. Um bom multiuso resolve bancada, fogão e azulejo. Ele não substitui água sanitária no banheiro, sabão em pó na roupa, nem desengordurante em gordura pesada de panela. Reduz a quantidade de frascos, mas não zera as outras três categorias.',
      },
    },
    {
      '@type': 'Question',
      name: 'Com que frequência comprar produtos de limpeza?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Itens de consumo rápido — detergente, sabão em pó, esponja, saco de lixo — entram na compra mensal. Itens concentrados — água sanitária, desinfetante, cera — duram mais e entram a cada 2-3 meses. Comprar os dois juntos todo mês é a origem do estoque de frasco pela metade.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como organizar os produtos de limpeza embaixo da pia?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use uma cesta ou organizador removível — facilita tirar tudo pra limpar o fundo do armário. Agrupe por área (cozinha, banheiro, roupa) em vez de por tipo de produto. Frascos de spray ficam de pé na frente; os de reposição grande, no fundo. Etiquetar o que é concentrado evita diluir errado.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras de limpeza: o que não pode faltar em casa',
  description: 'Lista de compras de limpeza por categoria: banheiro, cozinha, multiuso e roupa. Quanto custa por mês, o que você compra em dobro e como guardar sem bagunça.',
  image: 'https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-14',
  dateModified: '2026-12-14',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-limpeza',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de compras de limpeza', item: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-limpeza' },
  ],
}

const copyText = `LISTA DE COMPRAS DE LIMPEZA

BANHEIRO
Água sanitária
Desinfetante
Limpador de vaso sanitário
Álcool em gel
Esponja de banheiro
Rodo pequeno

COZINHA
Detergente
Esponja de aço
Esponja multiuso
Sabão em barra ou líquido
Desengordurante
Saco de lixo

MULTIUSO E GERAL
Álcool 70%
Limpador multiuso
Pano multiuso
Pano de chão
Luva de borracha
Desinfetante de piso

ROUPA
Sabão em pó ou líquido
Amaciante
Tira-manchas
Alvejante sem cloro
Sabão em barra pra manchas`

export default function LimpezaPt() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de compras de limpeza</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-14">14 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            A lista de limpeza que organiza a casa sem comprar em dobro
          </h1>
          <p className="blog-desc">
            Tem casa com quatro desinfetantes pela metade e zero sabão em pó. Isso não é falta de lista — é lista errada. Quando limpeza entra misturada com hortifruti e mercearia, ninguém lembra o que já tem atrás da pia. Aqui está a lista separada por categoria, com preço e o jeito de guardar sem bagunça.
          </p>

          <div className="answer-box">
            <p>
              <strong>Lista de compras de limpeza</strong> completa cobre 4 áreas: banheiro, cozinha, multiuso e roupa — entre 20 e 26 itens, variando com o tamanho da casa.
              O erro mais comum não é esquecer produto. É comprar esponja nova quando já tem cinco embaixo da pia e ficar sem detergente, que ninguém notou que tinha acabado.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Carrinho de compras vazio em corredor de supermercado — hora de montar a lista de produtos de limpeza"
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
              <li><a href="#por-que-separar">Por que separar limpeza do resto da lista</a></li>
              <li><a href="#lista-por-categoria">A lista completa por categoria</a></li>
              <li><a href="#compra-dobrada">O que você compra em dobro sem perceber</a></li>
              <li><a href="#quanto-custa">Quanto custa por mês</a></li>
              <li><a href="#produtos-vencem">Produto de limpeza também vence</a></li>
              <li><a href="#como-guardar">Como guardar sem virar bagunça</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* POR QUE SEPARAR */}
          <h2 id="por-que-separar">Por que separar limpeza do resto da lista</h2>

          <p>
            Lista de compras genérica trata limpeza como item avulso no meio de hortifruti e mercearia. O resultado é previsível: o detergente aparece na lista só quando a garrafa já está seca na pia, nunca antes. Ninguém planeja limpeza — só reage quando falta.
          </p>
          <p>
            Separar por categoria muda esse padrão. Em vez de lembrar item por item, você revisa uma área de cada vez: olha o armário do banheiro, confere o que falta, anota. Depois faz o mesmo na cozinha. É menos decisão por vez — e decisão é justamente o que cansa em dia de mercado.
          </p>
          <p>
            Isso também evita o problema oposto, que é tão comum quanto esquecer: comprar demais. Quem não separa categoria acaba levando um segundo desinfetante porque não lembrava se tinha um em casa — e tinha, só que de um cheiro diferente, esquecido no fundo do armário.
          </p>
          <p>
            O app de <a href="/pt/funcionalidades/lista-de-compras">lista de compras do Mise</a> já separa limpeza do resto automaticamente. Você revisa por categoria sem precisar rolar a lista toda procurando o que é limpeza e o que é comida.
          </p>
          <p>
            Decidir o que falta na limpeza é só mais uma escolha na pilha do dia — ao lado do que cozinhar e do que tem na despensa. Separar por categoria tira essa escolha do meio das outras e deixa ela rápida de resolver, uma área de cada vez.
          </p>

          {/* LISTA POR CATEGORIA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mulher escrevendo lista de compras em caderno sobre a bancada da cozinha"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="lista-por-categoria" className="img-above">A lista completa por categoria</h2>

          <p>
            Clica em &quot;Copiar lista&quot; e cola direto no WhatsApp ou no bloco de notas. Risca o que já tem em casa antes de sair — o que restar é o que você compra.
          </p>

          <div className="copy-box">
            <div className="copy-box-header">
              <span className="copy-box-title">Lista de compras de limpeza — 22 itens</span>
              <CopyButton text={copyText} />
            </div>
            <div className="copy-list-cols">
              <div className="copy-list-group">
                <h4>Banheiro</h4>
                <ul>
                  <li>Água sanitária</li><li>Desinfetante</li>
                  <li>Limpador de vaso</li><li>Álcool em gel</li>
                  <li>Esponja de banheiro</li><li>Rodo pequeno</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Cozinha</h4>
                <ul>
                  <li>Detergente</li><li>Esponja de aço</li>
                  <li>Esponja multiuso</li><li>Sabão em barra ou líquido</li>
                  <li>Desengordurante</li><li>Saco de lixo</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Multiuso e geral</h4>
                <ul>
                  <li>Álcool 70%</li><li>Limpador multiuso</li>
                  <li>Pano multiuso</li><li>Pano de chão</li>
                  <li>Luva de borracha</li><li>Desinfetante de piso</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Roupa</h4>
                <ul>
                  <li>Sabão em pó ou líquido</li><li>Amaciante</li>
                  <li>Tira-manchas</li><li>Alvejante sem cloro</li>
                </ul>
              </div>
            </div>
          </div>

          <p>
            Quem mistura tudo numa lista só tende a comprar o que vê primeiro no corredor — não o que realmente falta em casa. Separar por categoria resolve isso antes de chegar no mercado, não durante.
          </p>
          <p>
            Essa lista é o piso, não o teto. Casa com criança pequena ganha desinfetante extra pra chão e brinquedo. Casa com pet ganha neutralizador de odor. O resto se mantém igual.
          </p>

          {/* COMPRA DOBRADA */}
          <h2 id="compra-dobrada">O que você compra em dobro sem perceber</h2>

          <p>
            Existe um padrão quase universal embaixo da pia: três frascos de desinfetante de cheiros diferentes, todos pela metade, e zero sabão em pó. Ninguém decidiu comprar errado — só foi acumulando aos poucos, sem checar o que já tinha.
          </p>
          <p>
            Os itens que mais duplicam na prática:
          </p>
          <ul className="item-list">
            <li><strong>Esponja multiuso</strong> — vem em pacote de 3 ou 4 e dura semanas. Quase sempre tem estoque esquecido.</li>
            <li><strong>Desinfetante de cheiro</strong> — compra-se por impulso quando um aroma novo aparece na prateleira, mesmo com frasco aberto em casa.</li>
            <li><strong>Álcool em gel</strong> — virou item de reposição automática desde 2020, mas poucas casas realmente consomem no ritmo que compram.</li>
            <li><strong>Saco de lixo</strong> — compra-se o tamanho errado e aí compra-se outro pacote certo, deixando o primeiro parado.</li>
          </ul>
          <p>
            Esse acúmulo não é só visual. Multiplica o que você gasta sem multiplicar o que de fato resolve — cada frasco parado é dinheiro guardado no armário, não na mão.
          </p>
          <p>
            O oposto também acontece: sabão em pó e detergente, que são consumo real e constante, somem da lista justamente por parecerem óbvios demais pra anotar. Vale checar esses dois primeiro, antes de qualquer item de cheiro ou reposição.
          </p>

          {/* QUANTO CUSTA */}
          <h2 id="quanto-custa">Quanto custa por mês</h2>

          <p>
            Limpeza costuma representar uma fatia pequena do orçamento de mercado — a compra mensal de um casal fica entre R$ 1.200 e R$ 1.800 no total (FIPE/IBGE, 2024), e limpeza raramente passa de 10% a 12% desse valor.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Perfil</th>
                <th>Consumo rápido</th>
                <th>Concentrados (a cada 2-3 meses)</th>
                <th>Total mensal estimado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 pessoa</td>
                <td>R$ 45–70</td>
                <td>R$ 15–30</td>
                <td>R$ 60–100</td>
              </tr>
              <tr>
                <td>Casal</td>
                <td>R$ 75–110</td>
                <td>R$ 25–40</td>
                <td>R$ 100–150</td>
              </tr>
              <tr>
                <td>Família (4 pessoas)</td>
                <td>R$ 140–200</td>
                <td>R$ 40–60</td>
                <td>R$ 180–260</td>
              </tr>
            </tbody>
          </table>

          <p>
            Itens de consumo rápido — detergente, sabão em pó, esponja, saco de lixo — entram todo mês porque acabam de verdade. Concentrados — água sanitária, desinfetante, cera — duram mais e não precisam repetir na lista toda semana. Misturar as duas frequências é a razão de sobrar frasco e faltar o básico.
          </p>
          <p>
            Produto concentrado custa mais caro no rótulo, mas rende de 2 a 4 vezes mais que o pronto pra usar, dependendo da diluição. A economia aparece ao longo de 2-3 meses, não na primeira compra — por isso é fácil achar caro na prateleira e nem perceber o ganho depois.
          </p>
          <p>
            Pronto pra usar resolve rápido quando falta algo no meio da semana, mas custa mais por mililitro no fim das contas. Misturar os dois tipos na lista, sabendo qual é qual, é o que realmente baixa o total sem abrir mão de nenhuma categoria.
          </p>
          <p>
            Vale notar que limpeza parece gasto menor mês a mês, mas soma rápido quando ninguém controla o estoque. Três desinfetantes comprados por impulso custam o mesmo que o detergente que faltou — só que um resolve o problema e o outro só ocupa espaço embaixo da pia.
          </p>
          <p>
            Quer reduzir o total sem cortar categoria? O guia{' '}
            <a href="/pt/blog/como-economizar-no-mercado">como economizar no mercado</a>{' '}
            tem hábitos que valem pra limpeza tanto quanto pra comida — comprar marca própria nos básicos é o que mais pesa aqui.
          </p>

          {/* PRODUTOS VENCEM */}
          <h2 id="produtos-vencem">Produto de limpeza também vence</h2>

          <p>
            Sim, produto de limpeza vence. Água sanitária perde parte do poder de desinfecção já no primeiro ano guardada em temperatura ambiente — mesmo fechada. Depois de aberta, a perda acontece ainda mais rápido.
          </p>
          <p>
            Isso explica por que aquele frasco esquecido no fundo do armário raramente funciona como deveria quando finalmente é usado. Não é só feio ter estoque parado. É também ineficaz na hora de limpar de verdade.
          </p>
          <p>
            Regra prática: compre a quantidade que você usa em 2-3 meses, não o galão grande achando que vai economizar. Produto concentrado que nunca abre não rende economia nenhuma — só ocupa espaço até vencer.
          </p>
          <p>
            A despensa de limpeza segue a mesma lógica da despensa de comida: o que soma valor não é ter mais produto guardado, é saber o que já tem antes de comprar de novo.
          </p>

          {/* COMO GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7262983/pexels-photo-7262983.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Potes de vidro organizados em prateleira de madeira — exemplo de organização por categoria"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Sarah Chai / Pexels</p>
          </div>

          <h2 id="como-guardar" className="img-above">Como guardar sem virar bagunça embaixo da pia</h2>

          <p>
            Embaixo da pia costuma ser o armário mais bagunçado da casa — justamente porque ninguém olha pra ele até precisar de alguma coisa com urgência. Quatro ajustes simples resolvem a maior parte do problema.
          </p>

          <ul className="tip-list">
            <li className="tip-item">
              <span className="tip-num">1</span>
              <div className="tip-body">
                <strong>Uma cesta por área, não por tipo de produto</strong>
                <span>
                  Agrupe banheiro, cozinha e roupa em cestas separadas e removíveis. Fica mais fácil
                  tirar tudo de uma vez pra limpar o fundo do armário — e ver o que já tem antes
                  de comprar mais.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">2</span>
              <div className="tip-body">
                <strong>Frasco de spray sempre na frente</strong>
                <span>
                  O que você usa toda semana fica visível. Reposição grande e concentrados ficam
                  no fundo, onde não atrapalham o uso do dia a dia.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">3</span>
              <div className="tip-body">
                <strong>Etiquete o que é concentrado</strong>
                <span>
                  Produto concentrado diluído errado rende menos ou estraga superfície. Uma etiqueta
                  com a proporção de água evita erro na pressa.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">4</span>
              <div className="tip-body">
                <strong>Confira a despensa de limpeza antes de sair</strong>
                <span>
                  Mesma lógica da <a href="/pt/funcionalidades/despensa">despensa</a> de comida: 2
                  minutos olhando o armário evitam comprar o terceiro desinfetante do mesmo cheiro.
                  Pra organizar o resto da casa com o mesmo método, o guia{' '}
                  <a href="/pt/blog/como-organizar-a-despensa">como organizar a despensa</a>{' '}
                  tem os 7 passos completos.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">5</span>
              <div className="tip-body">
                <strong>Anote a data de compra no concentrado</strong>
                <span>
                  Água sanitária e desinfetante raramente têm prazo visível depois de abertos. Uma
                  data escrita no frasco com caneta permanente ajuda a saber quando trocar, em vez
                  de confiar na memória.
                </span>
              </div>
            </li>
          </ul>

          <p>
            Desinfetante de cheiro novo sempre vai aparecer na prateleira. Saber que já tem um em casa é o que evita o frasco extra todo mês.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre lista de compras de limpeza</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Quais produtos de limpeza nunca podem faltar em casa?</p>
              <p className="faq-a">
                Os essenciais cobrem 4 áreas: <strong>banheiro</strong> (água sanitária, desinfetante,
                limpador de vaso), <strong>cozinha</strong> (detergente, esponja, desengordurante),{' '}
                <strong>multiuso</strong> (álcool 70%, pano multiuso, luva de borracha) e{' '}
                <strong>roupa</strong> (sabão em pó ou líquido, amaciante). Com esses quatro grupos
                cobertos, qualquer sujeira do dia a dia tem resposta.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto custa a lista de compras de limpeza por mês?</p>
              <p className="faq-a">
                Para uma pessoa sozinha, entre <strong>R$ 60 e R$ 100 por mês</strong>. Para um casal,
                entre R$ 100 e R$ 150. Para uma família de 4 pessoas, entre R$ 180 e R$ 260. O valor
                varia com o tamanho da casa e se há pets ou crianças pequenas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como separar a lista de limpeza da lista do mercado?</p>
              <p className="faq-a">
                A forma mais simples é manter uma categoria própria dentro do mesmo app ou caderno —
                não uma lista separada que você esquece de abrir. O problema nunca foi ter duas
                listas. Foi misturar tudo numa coluna só e perder de vista o que já tem meio cheio
                em casa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra substituir vários produtos por um multiuso só?</p>
              <p className="faq-a">
                Parcialmente. Um bom multiuso resolve bancada, fogão e azulejo. Ele não substitui
                água sanitária no banheiro, sabão em pó na roupa, nem desengordurante em gordura
                pesada de panela. Reduz a quantidade de frascos, mas não zera as outras três
                categorias.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Com que frequência comprar produtos de limpeza?</p>
              <p className="faq-a">
                Itens de consumo rápido — detergente, sabão em pó, esponja, saco de lixo — entram
                na compra mensal. Itens concentrados — água sanitária, desinfetante, cera — duram
                mais e entram a cada 2-3 meses. Comprar os dois juntos todo mês é a origem do
                estoque de frasco pela metade.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como organizar os produtos de limpeza embaixo da pia?</p>
              <p className="faq-a">
                Use uma cesta ou organizador removível — facilita tirar tudo pra limpar o fundo do
                armário. Agrupe por área (cozinha, banheiro, roupa) em vez de por tipo de produto.
                Frascos de spray ficam de pé na frente; os de reposição grande, no fundo. Etiquetar
                o que é concentrado evita diluir errado.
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
            <h2>Limpeza separada da comida. Lista pronta pra revisar em 1 minuto.</h2>
            <p>
              Com o Mise, sua <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> já
              organiza limpeza por categoria — e a{' '}
              <a href="/pt/funcionalidades/despensa">despensa</a> avisa o que está acabando antes
              de faltar de verdade.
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
