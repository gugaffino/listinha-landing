import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de compras para 2 pessoas: guia e quanto gastar',
  description: 'Lista de compras para 2 pessoas com a quantidade certa por categoria, o que comprar uma vez por mês, quanto custa e como parar de jogar comida fora toda semana.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-2-pessoas',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-2-pessoas',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
    },
  },
  openGraph: {
    title: 'Lista de compras para 2 pessoas: guia e quanto gastar',
    description: 'Lista de compras para 2 pessoas com a quantidade certa por categoria, o que comprar uma vez por mês, quanto custa e como parar de jogar comida fora toda semana.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
    images: [
      {
        url: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mulher escrevendo lista de compras à mão na bancada da cozinha',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras para 2 pessoas: guia e quanto gastar',
    description: 'Lista de compras para 2 pessoas com a quantidade certa por categoria, o que comprar uma vez por mês, quanto custa e como parar de jogar comida fora toda semana.',
    images: ['https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quanto custa a lista de compras para 2 pessoas por mês?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Um casal gasta em média entre R$ 1.220 e R$ 1.700 por mês em supermercado, considerando hortifruti, proteínas, laticínios, mercearia seca e limpeza (estimativa baseada em dados FIPE/IBGE, 2024). O valor varia com a cidade e com quanto o casal cozinha em casa versus pede comida pronta.',
      },
    },
    {
      '@type': 'Question',
      name: 'Lista de compras pra casal é igual à lista pra 2 pessoas que moram juntas mas não são casal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Praticamente sim. O que muda a lista não é o tipo de relação, é o hábito de consumo. Duas pessoas que cozinham juntas e dividem refeições têm a mesma lógica de quantidade, seja casal, amigos dividindo apartamento ou irmãos. A diferença real aparece quando cada um cozinha separado — aí a lista se aproxima mais de duas listas de 1 pessoa somadas.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vale a pena comprar embalagem grande sendo só duas pessoas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende do tipo de item. Para mercearia seca e limpeza — arroz, feijão, detergente, papel higiênico — embalagem grande quase sempre compensa, porque não estraga. Para hortifruti, laticínios frescos e pão, embalagem grande costuma virar desperdício antes da segunda pessoa terminar de comer. A regra prática: se não estraga em 3 meses, compre grande.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto arroz, feijão e ovos comprar pra 2 pessoas por mês?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para um casal que cozinha a maioria das refeições em casa, a referência é 3kg de arroz, 2kg de feijão e 30 ovos por mês. Isso cobre arroz e feijão quase todo dia e ovo em cerca de uma refeição diária por pessoa. Ajuste pra baixo se um dos dois almoça fora com frequência.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como evitar desperdício comprando pra apenas duas pessoas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Compre hortifruti e pão toda semana, não no mês inteiro — são os itens que mais estragam antes de serem usados. Congele carne e pão em porções de duas pessoas assim que chegar em casa. E resista à promoção de "leve 3, pague 2" em perecível: promoção que vira lixo não é economia.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que muda se um dos dois cozinha pouco ou viaja a trabalho?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Reduza hortifruti e proteínas frescas nas semanas de viagem — compre pensando em quem realmente vai comer. Mantenha a mercearia seca e os itens de limpeza na quantidade cheia, porque esses não dependem de quem está em casa naquela semana. Vale anotar na despensa o que sobrou pra não duplicar compra sem perceber.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra usar a mesma lista de compras do mês pra 2 pessoas todo mês?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A base de mercearia seca e limpeza sim, repete quase igual mês a mês. Hortifruti e proteínas frescas mudam de acordo com o que está na promoção e com o cardápio da semana. Ter uma lista modelo pronta e ajustar os itens frescos toda vez é mais rápido do que montar do zero.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras para 2 pessoas: guia e quanto gastar',
  description: 'Lista de compras para 2 pessoas com a quantidade certa por categoria, o que comprar uma vez por mês, quanto custa e como parar de jogar comida fora toda semana.',
  image: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-11',
  dateModified: '2026-09-11',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de compras para 2 pessoas', item: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas' },
  ],
}

export default function ListaDuasPessoasPt() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de compras para 2 pessoas</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-11">11 set. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Lista de compras para 2 pessoas: quantidade certa em cada categoria
          </h1>
          <p className="blog-desc">
            Duas pessoas não são "meia família". A lista de compras de quem mora a dois pede uma lógica própria — nem a quantidade de quem mora sozinho, nem a de família de quatro. Aqui está o que comprar, em que quantidade e quanto isso custa por mês.
          </p>

          <div className="answer-box">
            <p>
              <strong>Lista de compras para 2 pessoas</strong> pede quantidades menores em hortifruti e laticínios frescos, mas embalagem econômica funciona bem em mercearia seca e limpeza — porque esses itens não estragam antes de acabar.
              O gasto médio de um casal fica entre <strong>R$ 1.220 e R$ 1.700 por mês</strong> (estimativa FIPE/IBGE, 2024).
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mulher escrevendo lista de compras à mão na bancada da cozinha"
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
              <li><a href="#porque-diferente">Por que a lista de 2 pessoas não é "família pela metade"</a></li>
              <li><a href="#lista-por-categoria">Lista de compras por categoria</a></li>
              <li><a href="#quanto-custa">Quanto custa por mês</a></li>
              <li><a href="#regra-80-20">A regra 80/20: mês vs. semana</a></li>
              <li><a href="#erros-comuns">Erros comuns de quem compra pra 2</a></li>
              <li><a href="#adaptar-perfil">Como adaptar pro seu perfil</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* POR QUE DIFERENTE */}
          <h2 id="porque-diferente">Por que a lista de 2 pessoas não é "família pela metade"</h2>

          <p>
            Duas pessoas compram errado de dois jeitos opostos. Um casal leva o pacote de arroz de 5kg pensado pra família de quatro e descobre, um mês depois, que ainda sobra metade. Outro compra pouco demais, com medo de desperdiçar, e acaba voltando ao mercado três vezes na mesma semana.
          </p>
          <p>
            A maioria dos guias de <strong>lista de compras</strong> na internet resolve pra dois extremos: quem mora sozinho ou família com criança. O meio-termo — duas pessoas adultas dividindo cozinha — quase nunca tem uma lista própria, mesmo sendo um dos perfis mais comuns de quem faz mercado.
          </p>
          <p>
            O problema não é dividir a lista de família por dois. Item perecível não se comporta assim: hortifruti e laticínios estragam num prazo fixo, não importa quantas pessoas vão comer. Já mercearia seca e produtos de limpeza aguentam meses parados no armário, então comprar em quantidade maior costuma compensar mesmo sendo só dois.
          </p>
          <p>
            Esse guia separa os itens que valem embalagem grande dos que pedem compra semanal, com quantidade estimada pra cada categoria e o custo médio que isso representa no fim do mês.
          </p>

          {/* LISTA POR CATEGORIA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Carrinho de compras em corredor de supermercado bem iluminado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Christian Naccarato / Pexels</p>
          </div>

          <h2 id="lista-por-categoria" className="img-above">Lista de compras por categoria</h2>

          <p>
            As quantidades abaixo são pensadas pra um casal que cozinha a maior parte das refeições em casa. Ajuste pra baixo se um dos dois almoça fora com frequência, ou pra cima se cozinham pra render marmita.
          </p>

          <h3>Grãos e mercearia seca (compra do mês)</h3>
          <ul className="item-list">
            <li><strong>Arroz</strong> — 3 kg</li>
            <li><strong>Feijão</strong> — 2 kg</li>
            <li><strong>Macarrão</strong> — 1 kg</li>
            <li><strong>Açúcar</strong> — 1 kg</li>
            <li><strong>Café</strong> — 500 g</li>
            <li><strong>Óleo ou azeite</strong> — 900 ml</li>
            <li><strong>Farinha de trigo</strong> — 1 kg</li>
          </ul>

          <h3>Proteínas (compra do mês, com congelamento)</h3>
          <ul className="item-list">
            <li><strong>Frango</strong> — 2 kg</li>
            <li><strong>Carne bovina ou moída</strong> — 1,5 kg</li>
            <li><strong>Ovos</strong> — 30 unidades</li>
            <li><strong>Atum ou sardinha em lata</strong> — 4 latas</li>
            <li><strong>Peixe</strong> — 1 kg (opcional)</li>
          </ul>

          <h3>Laticínios (compra do mês ou quinzenal)</h3>
          <ul className="item-list">
            <li><strong>Leite</strong> — 6 litros</li>
            <li><strong>Queijo</strong> — 400 g</li>
            <li><strong>Iogurte</strong> — 8 unidades</li>
            <li><strong>Manteiga ou margarina</strong> — 400 g</li>
          </ul>

          <h3>Hortifruti (compra semanal — não estoque no mês)</h3>
          <ul className="item-list">
            <li><strong>Tomate, cebola e alho</strong> — repor toda semana</li>
            <li><strong>Fruta da estação</strong> — 1 kg por semana</li>
            <li><strong>Verdura de folha</strong> — 1 maço por semana</li>
            <li><strong>Batata e cenoura</strong> — 1 kg cada a cada duas semanas</li>
          </ul>

          <h3>Limpeza e higiene (compra do mês, dura mais)</h3>
          <ul className="item-list">
            <li><strong>Detergente</strong> — 2 unidades</li>
            <li><strong>Sabão em pó</strong> — 1 kg</li>
            <li><strong>Papel higiênico</strong> — 8 rolos</li>
            <li><strong>Sabonete</strong> — 4 unidades</li>
            <li><strong>Desinfetante</strong> — 1 unidade</li>
          </ul>

          {/* QUANTO CUSTA */}
          <h2 id="quanto-custa">Quanto custa por mês</h2>

          <p>
            Os valores abaixo seguem a mesma referência da nossa{' '}
            <a href="/pt/blog/lista-basica-de-compras">lista básica de compras</a>, baseada em dados
            do <a href="https://www.ibge.gov.br" target="_blank" rel="noopener">IBGE</a> (POF 2024)
            para os 7 grupos essenciais em supermercados de grandes centros urbanos.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Custo mensal (casal)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Hortifruti</td>
                <td>R$ 260–380</td>
              </tr>
              <tr>
                <td>Carnes e proteínas</td>
                <td>R$ 380–520</td>
              </tr>
              <tr>
                <td>Laticínios</td>
                <td>R$ 180–250</td>
              </tr>
              <tr>
                <td>Mercearia seca</td>
                <td>R$ 230–320</td>
              </tr>
              <tr>
                <td>Limpeza e higiene</td>
                <td>R$ 170–230</td>
              </tr>
              <tr>
                <td>Total mensal estimado</td>
                <td>R$ 1.220–1.700</td>
              </tr>
            </tbody>
          </table>

          <p>
            Pra comparar: o feijão carioca custava R$ 7–9 o quilo em São Paulo em 2024. Quem faz mercado sem lista gasta em média <strong>27% a mais</strong> do que quem vai com uma lista pronta — e isso sozinho já cobre boa parte da diferença entre o piso e o teto dessa tabela.
          </p>

          {/* REGRA 80/20 */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/10568352/pexels-photo-10568352.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Potes de vidro com arroz, macarrão e grãos organizados na despensa"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ron Lach / Pexels</p>
          </div>

          <h2 id="regra-80-20" className="img-above">A regra 80/20: o que comprar uma vez, o que comprar toda semana</h2>

          <p>
            A ideia é simples: cerca de 80% do valor da compra do mês vai em itens que não estragam — mercearia seca, limpeza, higiene, congelados. Os outros 20% são hortifruti e alguns laticínios, que só fazem sentido comprar pra poucos dias.
          </p>
          <p>
            Fazer a compra grande do mês de uma vez, no início, evita ida repetida ao mercado — e ida repetida é onde o orçamento escorre pelos dedos. Pesquisa de comportamento de compra aponta 3 a 5 itens fora da lista por visita ao mercado; menos visitas significam menos chance de voltar com biscoito que ninguém pediu.
          </p>
          <p>
            A parte de hortifruti fica pra compra semanal, de preferência no mesmo dia. Isso mantém fruta e verdura sempre frescas, sem sobra que vira lixo antes do fim de semana. Se sobrar tempo, vale planejar o <a href="/pt/funcionalidades/cardapio-semanal">cardápio da semana</a> antes de ir — assim a lista de hortifruti sai do que vai virar refeição, não do que "parece saudável" na gôndola.
          </p>

          {/* ERROS COMUNS */}
          <h2 id="erros-comuns">Erros comuns de quem compra pra 2</h2>

          <p>
            O erro mais caro é comprar receita de família de quatro e tentar cozinhar pra dois. Sobra prato pronto até cansar, ou parte vai pro lixo porque ninguém quer congelar a terceira porção da mesma coisa.
          </p>
          <p>
            O segundo erro é o oposto: comprar pouco por medo de desperdiçar e voltar ao mercado quase todo dia. Isso custa mais tempo e mais dinheiro — cada visita rápida "só pra uma coisa" tende a ser a compra mais cara do mês, porque abre espaço pra item por impulso.
          </p>
          <p>
            E tem a promoção "leve 3, pague 2" em item perecível. Parece economia até o terceiro item vencer na geladeira sem ninguém ter tocado nele. Desperdício doméstico de alimento já custa entre R$ 1.000 e R$ 1.400 por ano numa casa brasileira — promoção mal calculada é parte disso.
          </p>

          {/* ADAPTAR PERFIL */}
          <h2 id="adaptar-perfil">Como adaptar pro seu perfil</h2>

          <p>
            Casal que cozinha praticamente toda refeição em casa usa a tabela cheia deste guia sem ajuste. Casal em que um almoça fora todo dia útil pode cortar cerca de 30% do hortifruti e das proteínas frescas — a mercearia seca e a limpeza continuam na quantidade normal, porque não dependem de quem está em casa naquela semana.
          </p>
          <p>
            Quando um dos dois viaja a trabalho com frequência, vale anotar na <a href="/pt/funcionalidades/despensa">despensa</a> o que já tem em casa antes de repor — evita duplicar item que só um dos dois usa. E se a rotina muda de semana a semana, ter uma lista modelo pronta pra ajustar é bem mais rápido do que montar tudo de novo toda vez.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre lista de compras para 2 pessoas</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Quanto custa a lista de compras para 2 pessoas por mês?</p>
              <p className="faq-a">
                Um casal gasta em média entre R$ 1.220 e R$ 1.700 por mês, considerando hortifruti, proteínas, laticínios, mercearia seca e limpeza (estimativa FIPE/IBGE, 2024). O valor varia com a cidade e com quanto o casal cozinha em casa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Lista de compras pra casal é igual à lista pra 2 pessoas que moram juntas mas não são casal?</p>
              <p className="faq-a">
                Praticamente sim. O que muda a lista é o hábito de consumo, não o tipo de relação. Duas pessoas que cozinham e comem juntas seguem a mesma lógica de quantidade. A diferença aparece quando cada um cozinha separado — aí a lista se aproxima de duas listas de 1 pessoa somadas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Vale a pena comprar embalagem grande sendo só duas pessoas?</p>
              <p className="faq-a">
                Depende do item. Mercearia seca e limpeza quase sempre compensam em embalagem grande, porque não estragam. Hortifruti e laticínios frescos em embalagem grande costumam virar desperdício. Regra prática: se não estraga em 3 meses, compre grande.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto arroz, feijão e ovos comprar pra 2 pessoas por mês?</p>
              <p className="faq-a">
                Pra um casal que cozinha a maioria das refeições em casa: 3kg de arroz, 2kg de feijão e 30 ovos por mês. Ajuste pra baixo se um dos dois almoça fora com frequência.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como evitar desperdício comprando pra apenas duas pessoas?</p>
              <p className="faq-a">
                Compre hortifruti e pão toda semana, não no mês inteiro. Congele carne e pão em porções de duas pessoas assim que chegar em casa. E resista à promoção "leve 3, pague 2" em item perecível — promoção que vira lixo não é economia.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que muda se um dos dois cozinha pouco ou viaja a trabalho?</p>
              <p className="faq-a">
                Reduza hortifruti e proteínas frescas nas semanas de viagem. Mantenha mercearia seca e limpeza na quantidade cheia, porque esses itens não dependem de quem está em casa. Vale anotar o que sobrou na despensa antes de comprar de novo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra usar a mesma lista de compras do mês pra 2 pessoas todo mês?</p>
              <p className="faq-a">
                A base de mercearia seca e limpeza repete quase igual mês a mês. Hortifruti e proteínas frescas mudam com a promoção e o cardápio da semana. Ter uma lista modelo pronta e ajustar os itens frescos é mais rápido que montar do zero.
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
            <p className="blog-cta-title">Quantidade certa pra dois. Sem sobra, sem falta.</p>
            <p className="blog-cta-desc">
              Com o Mise, você monta a <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> a
              partir do que já tem na <a href="/pt/funcionalidades/despensa">despensa</a> — e evita comprar
              de novo o que ainda não acabou.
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
