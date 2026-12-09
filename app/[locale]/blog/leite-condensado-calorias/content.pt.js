import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Leite condensado: quantas calorias tem (e vale a pena)',
  description: 'Leite condensado tem cerca de 60 calorias por colher de sopa cheia, ~310 por 100g. Veja a versão light, se engorda de verdade e como usar sem exagerar.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/leite-condensado-calorias',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/leite-condensado-calorias',
      en: 'https://www.miseemcasa.com.br/en/blog/leite-condensado-calorias',
      es: 'https://www.miseemcasa.com.br/es/blog/leite-condensado-calorias',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/leite-condensado-calorias',
    },
  },
  openGraph: {
    title: 'Leite condensado: quantas calorias tem (e vale a pena)',
    description: 'Leite condensado tem cerca de 60 calorias por colher de sopa cheia, ~310 por 100g. Veja a versão light, se engorda de verdade e como usar sem exagerar.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/leite-condensado-calorias',
    images: [
      {
        url: 'https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Leite, queijo, pão e ovos organizados sobre mesa de madeira — básicos de despensa com laticínios',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leite condensado: quantas calorias tem (e vale a pena)',
    description: 'Leite condensado tem cerca de 60 calorias por colher de sopa cheia, ~310 por 100g. Veja a versão light, se engorda de verdade e como usar sem exagerar.',
    images: ['https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quantas calorias tem uma colher de sopa de leite condensado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Uma colher de sopa cheia (cerca de 20g) tem em torno de 60-65 calorias, segundo a Tabela TACO e bancos de dados como FatSecret. Uma colher de chá (5g) tem cerca de 16 calorias. O número sobe rápido porque o produto é denso: quase 1/3 do peso é açúcar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Leite condensado engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nenhum alimento isolado engorda — o que importa é o total calórico do dia. Mas leite condensado tem alta densidade calórica: 1 lata inteira (395g) soma cerca de 1.240 calorias. Numa receita que usa a lata toda dividida em 20 pedaços, cada pedaço já carrega 60+ calorias só do leite condensado, antes do resto.',
      },
    },
    {
      '@type': 'Question',
      name: 'Leite condensado light tem bem menos calorias?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Reduz, mas não corta pela metade. Versões light ou semidesnatadas costumam ter 10-20% menos calorias que a integral, variando por marca — a diferença vem principalmente da gordura, não do açúcar. Vale comparar o rótulo de cada marca, porque a variação entre elas é real.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre leite condensado e doce de leite?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Leite condensado é leite com açúcar, concentrado por evaporação — claro, líquido-denso, doce mas neutro. Doce de leite é o mesmo processo levado adiante: cozido até caramelizar, fica marrom, mais espesso e com sabor de caramelo. Doce de leite tem mais calorias por colher, porque perde mais água no processo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Leite condensado aberto, quanto tempo dura na geladeira?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depois de aberta, a lata dura cerca de 5-7 dias na geladeira, bem fechada — transfira para um pote de vidro ou plástico, nunca deixe na lata aberta. Não é recomendado congelar: a textura separa e fica arenosa ao descongelar. Se não for usar tudo, prefira comprar a embalagem em bisnaga menor.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso substituir leite condensado por outra coisa na receita?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para reduzir calorias, a troca mais direta é pela versão light ou semidesnatada, na mesma quantidade. Substitutos caseiros (leite em pó com açúcar e manteiga, por exemplo) mudam textura e ponto de cozimento, e pedem ajuste de receita. Não é uma troca 1 para 1 segura sem testar antes.',
      },
    },
    {
      '@type': 'Question',
      name: 'Leite condensado tem lactose?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, é feito de leite de vaca e tem lactose em quantidade relevante. Quem tem intolerância precisa evitar a versão comum. Já existem opções zero lactose de algumas marcas nos supermercados grandes, com o mesmo uso culinário da versão tradicional.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Leite condensado: quantas calorias tem (e vale a pena)',
  description: 'Leite condensado tem cerca de 60 calorias por colher de sopa cheia, ~310 por 100g. Veja a versão light, se engorda de verdade e como usar sem exagerar.',
  image: 'https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-09',
  dateModified: '2026-12-09',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/leite-condensado-calorias',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Leite condensado calorias', item: 'https://www.miseemcasa.com.br/pt/blog/leite-condensado-calorias' },
  ],
}

export default function LeiteCondensadoPt() {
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
            <li className="breadcrumb-current" aria-current="page">Leite condensado calorias</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-09">9 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Quantas calorias tem o leite condensado — e o que fazer com esse número
          </h1>
          <p className="blog-desc">
            A lata reluzente que vira brigadeiro, pudim e aquele cafezinho puxado é também a razão de quase ninguém fazer conta antes de usar. Aqui vai o número certo, por colher e por lata, sem susto e sem didatismo de nutricionista de internet.
          </p>

          <div className="answer-box">
            <p>
              <strong>Leite condensado</strong> tem cerca de <strong>60-65 calorias por colher de sopa</strong> (20g) e <strong>310-320 calorias por 100g</strong>, segundo a Tabela TACO.
              Uma lata inteira de 395g soma algo perto de <strong>1.240 calorias</strong>.
              O número é alto porque quase 1/3 do peso do produto é açúcar puro.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/37377279/pexels-photo-37377279.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Leite, queijo, pão e ovos organizados sobre mesa de madeira — básicos de despensa com laticínios"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Matvei / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é leite condensado</a></li>
              <li><a href="#calorias">Quantas calorias tem, por porção</a></li>
              <li><a href="#engorda">Leite condensado engorda?</a></li>
              <li><a href="#light-zero">Light, zero ou semidesnatado: vale a troca?</a></li>
              <li><a href="#como-usar">Como usar sem exagerar na receita</a></li>
              <li><a href="#guardar">Como guardar depois de aberto</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é leite condensado</h2>

          <p>
            Leite condensado é leite de vaca misturado com açúcar e concentrado por evaporação, até sobrar um líquido denso, claro e bem mais doce que o leite comum. Não tem fermento, não cozinha até caramelizar — é basicamente leite com a água removida e açúcar adicionado.
          </p>
          <p>
            A composição típica gira em torno de 8% de proteína, 8% de gordura, 54% de carboidrato (quase todo açúcar) e o resto é água e minerais. É esse carboidrato concentrado que explica a densidade calórica alta num volume pequeno.
          </p>
          <p>
            No Brasil, vem quase sempre em lata de 395g — o tamanho padrão que qualquer receita de brigadeiro, pudim ou torta pressupõe quando diz "1 lata". Também existe em bisnaga, útil pra quem usa pouco e não quer abrir uma lata inteira pra uma colher.
          </p>
          <p>
            Vale separar de dois parentes próximos. Leite em pó é leite desidratado sem açúcar adicionado — produto diferente, uso diferente. Doce de leite é leite condensado cozido mais tempo, até caramelizar e engrossar — mesma origem, produto final diferente, com mais calorias por colher.
          </p>

          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/7451957/pexels-photo-7451957.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Caixas coloridas de leite em prateleira de supermercado, com preços à vista"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Nothing Ahead / Pexels</p>
          </div>

          {/* CALORIAS */}
          <h2 id="calorias" className="img-above">Quantas calorias tem, por porção</h2>

          <p>
            Os números variam um pouco por marca, mas ficam todos numa faixa estreita. A Tabela TACO registra entre 313 e 320 kcal por 100g. O banco de dados FatSecret mostra 299 kcal/100g pra uma marca específica. A diferença entre marcas é real, mas pequena.
          </p>
          <p>
            Pra não precisar fazer conta de cabeça no meio da receita, aqui está a tabela por porção:
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Porção</th>
                <th>Quantidade</th>
                <th>Calorias</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Colher de chá</td>
                <td>5 g</td>
                <td>~16 kcal</td>
              </tr>
              <tr>
                <td>Colher de sopa cheia</td>
                <td>20 g</td>
                <td>~63 kcal</td>
              </tr>
              <tr>
                <td>1 xícara de chá</td>
                <td>300 g</td>
                <td>~945 kcal</td>
              </tr>
              <tr>
                <td>1 lata inteira</td>
                <td>395 g</td>
                <td>~1.240 kcal</td>
              </tr>
            </tbody>
          </table>

          <p>
            A lata inteira de brigadeiro já nasce com mais de 1.200 calorias antes de entrar manteiga, chocolate ou granulado. Divide isso pelo número de docinhos que a receita rende e o cálculo fica menos abstrato.
          </p>

          {/* ENGORDA */}
          <h2 id="engorda">Leite condensado engorda?</h2>

          <p>
            Pergunta errada, resposta certa: nenhum alimento sozinho engorda. O que importa é o saldo calórico do dia inteiro — quanto entra versus quanto o corpo gasta. Mas tem um detalhe prático que a resposta genérica esconde.
          </p>
          <p>
            Leite condensado é fácil de subestimar porque é líquido e parece "pouco". Duas colheres de sopa no café da manhã, sem pensar, já somam 120+ calorias — o equivalente a uma fatia de pão com manteiga, só que sem saciar nada.
          </p>
          <p>
            A questão real não é "engorda", é densidade. Um alimento denso em caloria e pobre em saciedade — como é o caso aqui — é fácil de consumir em excesso sem perceber. Isso, feito todo dia, pesa na conta semanal mesmo que cada dose pareça pequena.
          </p>
          <p>
            Em quantidade de receita ocasional — o brigadeiro do aniversário, o pudim de domingo — não é o vilão da dieta de ninguém. O problema é a colher no café todo dia, sem contar.
          </p>

          {/* LIGHT ZERO */}
          <h2 id="light-zero">Light, zero ou semidesnatado: vale a troca?</h2>

          <p>
            Versões light ou semidesnatadas reduzem a gordura do leite usado na base, e isso tira entre 10% e 20% das calorias, dependendo da marca. O açúcar, que é a maior parte da caloria total, muda pouco ou nada entre a versão integral e a light.
          </p>
          <p>
            Ou seja: a troca ajuda, mas não resolve. Quem troca a integral pela light numa receita de brigadeiro vai economizar algumas dezenas de calorias na lata inteira — não vai zerar o problema do açúcar.
          </p>
          <p>
            Antes de comprar achando que é "a versão de dieta", compara o rótulo com a integral da mesma marca. A diferença varia o suficiente pra valer o minuto de conferência no corredor do mercado.
          </p>

          {/* COMO USAR */}
          <h2 id="como-usar">Como usar sem exagerar na receita</h2>

          <ul className="item-list">
            <li><strong>Divida mentalmente pela porção final.</strong> Uma lata (1.240 kcal) dividida em 20 brigadeiros é 62 kcal só de leite condensado por doce, antes do chocolate.</li>
            <li><strong>Prefira meia lata em receitas que permitem.</strong> Cremes, caldas e alguns bolos aceitam reduzir a quantidade sem perder a textura — vale testar.</li>
            <li><strong>Use a bisnaga pequena pra uso pontual.</strong> Café puxado, uma receita que pede só 2 colheres — abrir uma lata de 395g pra usar 40g sobra e se perde na geladeira.</li>
            <li><strong>Combine com algo que corte o doce.</strong> Café, limão, frutas ácidas equilibram o paladar e reduzem a tentação de repetir a dose.</li>
          </ul>

          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/17543263/pexels-photo-17543263.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Vitrine de padaria com variedade de doces e sobremesas em exposição"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Renan Almeida / Pexels</p>
          </div>

          {/* GUARDAR */}
          <h2 id="guardar" className="img-above">Como guardar depois de aberto</h2>

          <p>
            Lata fechada dura meses na despensa, em temperatura ambiente, longe de calor direto. O problema começa quando ela é aberta e sobra metade.
          </p>
          <p>
            Depois de aberta, transfira pra um pote de vidro ou plástico bem fechado — nunca deixe na lata aberta, porque o metal reage e muda o sabor com o tempo. Na geladeira, dura cerca de 5-7 dias.
          </p>
          <p>
            Congelar não é recomendado: a textura separa e fica arenosa quando descongela, estraga o resultado de qualquer receita. Se a rotina é usar pouco de cada vez, a bisnaga pequena resolve melhor que gerenciar sobra de lata grande na{' '}
            <a href="/pt/funcionalidades/despensa">despensa</a>.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre leite condensado e calorias</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Quantas calorias tem uma colher de sopa de leite condensado?</p>
              <p className="faq-a">
                Uma colher de sopa cheia (cerca de 20g) tem em torno de 60-65 calorias, segundo a Tabela TACO e bancos como FatSecret. Uma colher de chá (5g) tem cerca de 16 calorias. O número sobe rápido porque quase 1/3 do peso é açúcar puro.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Leite condensado engorda?</p>
              <p className="faq-a">
                Nenhum alimento isolado engorda — o que importa é o total calórico do dia. Mas é denso: 1 lata inteira (395g) soma cerca de 1.240 calorias. Dividida em 20 docinhos, cada um já carrega 60+ calorias só do leite condensado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Leite condensado light tem bem menos calorias?</p>
              <p className="faq-a">
                Reduz, mas não corta pela metade. Versões light costumam ter 10-20% menos calorias que a integral, variando por marca — a diferença vem da gordura, não do açúcar. Vale comparar o rótulo de cada marca.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre leite condensado e doce de leite?</p>
              <p className="faq-a">
                Leite condensado é leite com açúcar, concentrado por evaporação — claro e líquido-denso. Doce de leite é o mesmo processo levado adiante, cozido até caramelizar — fica marrom, mais espesso, com mais calorias por colher.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Leite condensado aberto, quanto tempo dura na geladeira?</p>
              <p className="faq-a">
                Depois de aberta, dura cerca de 5-7 dias na geladeira, transferido para um pote bem fechado — nunca na lata aberta. Não é recomendado congelar: a textura separa e fica arenosa ao descongelar.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso substituir leite condensado por outra coisa na receita?</p>
              <p className="faq-a">
                Para reduzir calorias, a troca mais direta é pela versão light, na mesma quantidade. Substitutos caseiros mudam textura e ponto de cozimento, e pedem ajuste de receita — não é uma troca 1 para 1 sem testar antes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Leite condensado tem lactose?</p>
              <p className="faq-a">
                Sim, é feito de leite de vaca e tem lactose em quantidade relevante. Quem tem intolerância precisa evitar a versão comum. Já existem opções zero lactose de algumas marcas nos supermercados grandes.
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
            <h2>Leite condensado na lista. A conta, você já fez.</h2>
            <p>
              Com o Mise, você sabe o que já tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem comprar lata demais.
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
