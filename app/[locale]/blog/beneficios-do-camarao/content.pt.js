import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Benefícios do camarão: nutrientes, calorias e colesterol',
  description: 'Camarão tem 99 kcal e 24g de proteína a cada 100g, mas também colesterol e sódio altos. Veja os benefícios reais, quanto comer e como preparar sem fritura.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-camarao',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-camarao',
      en: 'https://www.miseemcasa.com.br/en/blog/beneficios-do-camarao',
      es: 'https://www.miseemcasa.com.br/es/blog/beneficios-do-camarao',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-camarao',
    },
  },
  openGraph: {
    title: 'Benefícios do camarão: nutrientes, calorias e colesterol',
    description: 'Camarão tem 99 kcal e 24g de proteína a cada 100g, mas também colesterol e sódio altos. Veja os benefícios reais, quanto comer e como preparar sem fritura.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-camarao',
    images: [
      {
        url: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Camarões e peixes frescos expostos sobre gelo em peixaria — frutos do mar e crustáceos à venda',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Benefícios do camarão: nutrientes, calorias e colesterol',
    description: 'Camarão tem 99 kcal e 24g de proteína a cada 100g, mas também colesterol e sódio altos. Veja os benefícios reais, quanto comer e como preparar sem fritura.',
    images: ['https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Camarão tem colesterol alto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim — cerca de 180-190mg por 100g, mais que frango ou carne bovina magra. Mas a ciência atual mostra que colesterol dietético afeta o colesterol no sangue bem menos que gordura saturada e trans, que o camarão tem pouco. Quem já tem colesterol alto diagnosticado deve conversar com o médico sobre a frequência.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quantos camarões posso comer por semana?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Diretrizes gerais de frutos do mar sugerem cerca de duas porções por semana, do tamanho da palma da mão cada uma. Camarão entra nessa conta junto com peixe — não precisa virar prato diário.',
      },
    },
    {
      '@type': 'Question',
      name: 'Camarão engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Camarão puro não — 100g cozidos têm cerca de 99 calorias e quase zero carboidrato. O que engorda é o preparo: empanado e frito em imersão pode triplicar a caloria da porção. Grelhado ou refogado, o perfil magro se mantém.',
      },
    },
    {
      '@type': 'Question',
      name: 'Grávida pode comer camarão?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que bem cozido. Camarão é pequeno e acumula bem menos mercúrio do que peixes grandes como atum e peixe-espada, que entram na lista de restrição na gravidez. O cuidado real está na cocção completa, não na espécie.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre camarão cinza, rosa e sete-barbas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'São espécies diferentes de camarão nativo do litoral brasileiro, com tamanho e sabor levemente diferentes — o rosa costuma ser maior e mais doce, o sete-barbas é pequeno e mais comum em pratos do litoral nordestino. Nutricionalmente, a diferença entre eles é pequena.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como descongelar camarão direito?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O ideal é passar do freezer pra geladeira na véspera, deixando descongelar devagar. Com pressa, água corrente fria também funciona. Evite deixar na bancada em temperatura ambiente — camarão descongela rápido demais e passa do ponto de segurança alimentar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Camarão frito perde os benefícios?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não perde o que já tinha — proteína, selênio e ômega-3 continuam lá —, mas ganha o que não tinha: gordura e calorias extras da fritura. Um camarão de 99 calorias pode virar um prato de 250-300 calorias só na troca do método de preparo.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Benefícios do camarão: nutrientes, calorias e colesterol',
  description: 'Camarão tem 99 kcal e 24g de proteína a cada 100g, mas também colesterol e sódio altos. Veja os benefícios reais, quanto comer e como preparar sem fritura.',
  image: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-camarao',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Benefícios do camarão', item: 'https://www.miseemcasa.com.br/pt/blog/beneficios-do-camarao' },
  ],
}

export default function CamaraoPt() {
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
            <li className="breadcrumb-current" aria-current="page">Benefícios do camarão</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-23">23 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Camarão faz bem? O que a nutrição diz antes de fritar tudo na manteiga
          </h1>
          <p className="blog-desc">
            Rende rápido, fica bonito no prato e some antes da carne no churrasco. Só que camarão carrega uma reputação dividida: campeão de proteína, mas também campeão de colesterol dietético. Aqui está o que realmente importa — sem exagero de benefício e sem pânico de colesterol.
          </p>

          <div className="answer-box">
            <p>
              <strong>Camarão</strong> é um crustáceo de água salgada ou doce, com cerca de <strong>99 calorias e 24 gramas de proteína</strong> a cada 100g cozidos — e praticamente zero carboidrato.
              É fonte real de <strong>ômega-3, selênio e vitamina B12</strong>, mas também concentra mais colesterol dietético que a maioria das carnes, o que pede moderação pra quem já cuida da pressão ou do coração.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Camarões e peixes frescos expostos sobre gelo em peixaria — frutos do mar e crustáceos à venda"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Kindel Media / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#nutrientes">O que é camarão e o perfil nutricional</a></li>
              <li><a href="#beneficios">Benefícios com evidência</a></li>
              <li><a href="#colesterol">Colesterol e sódio: a ressalva que ninguém lembra</a></li>
              <li><a href="#como-preparar">Como preparar sem estragar os benefícios</a></li>
              <li><a href="#quanto-comer">Quanto comer por semana</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* NUTRIENTES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/20121107/pexels-photo-20121107.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Cavala fresca exposta em banca de peixaria ao ar livre — mercado de peixes e frutos do mar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Nadine Ginzel / Pexels</p>
          </div>

          <h2 id="nutrientes" className="img-above">O que é camarão e o perfil nutricional</h2>

          <p>
            Camarão é um crustáceo decápode — dez patas, carapaça fina, corpo curvado — que vive em água salgada ou doce, dependendo da espécie. No Brasil, as variedades mais comuns no mercado são o camarão cinza, o camarão rosa, o sete-barbas e o camarão de cativeiro criado em viveiros no litoral nordestino. Tamanho e nome mudam de região pra região, mas o perfil nutricional é parecido entre eles.
          </p>
          <p>
            A cada 100g cozidos, o camarão tem cerca de 99 calorias, 24g de proteína e menos de 1g de gordura. É um dos frutos do mar com a melhor relação proteína-caloria que existe — mais proteína por caloria do que frango, peixe branco ou carne vermelha magra. O carboidrato é zero, a não ser que venha empanado.
          </p>
          <p>
            O que o camarão não anuncia na embalagem é o sódio. Mesmo sem tempero, ele já carrega sódio natural — e absorve sal rápido quando fica de molho em salmoura antes de congelar, prática comum na indústria. Checar o rótulo do camarão congelado faz diferença real na quantidade final de sódio no prato.
          </p>

          {/* BENEFÍCIOS */}
          <h2 id="beneficios">Benefícios com evidência</h2>

          <p>
            A lista de motivos pra comer camarão é mais curta e mais sólida do que a de outros alimentos que viram &quot;superalimento&quot; da internet. Aqui ficam os que realmente se sustentam.
          </p>
          <p>
            <strong>Proteína completa.</strong> Camarão entrega os nove aminoácidos essenciais numa porção pequena e com baixa caloria. Pra quem treina ou só quer manter massa magra sem comer um bife inteiro no almoço, é uma fonte prática — 100g cozidos cobrem cerca de metade da necessidade diária de proteína de um adulto médio.
          </p>
          <p>
            <strong>Selênio e vitamina B12.</strong> Uma porção de 100g cobre mais de 100% da recomendação diária de selênio, mineral envolvido na função da tireoide e na defesa antioxidante. A vitamina B12 também aparece em quantidade relevante — importante pra quem reduziu carne vermelha mas não cortou frutos do mar.
          </p>
          <p>
            <strong>Ômega-3.</strong> A quantidade é menor que a de peixes gordos como salmão ou <a href="/pt/blog/o-que-e-cavala">cavala</a>, mas ainda é real — e soma de prato em prato ao longo da semana. Combinado com astaxantina, o pigmento que dá a cor rosada ao camarão cozido, tem ação antioxidante estudada.
          </p>
          <p>
            A ressalva de sempre: os estudos que embasam esses benefícios olham pro camarão como parte de uma alimentação variada, não como suplemento isolado. Um prato de camarão empanado e frito não carrega os mesmos números — a fritura muda a composição inteira.
          </p>

          {/* COLESTEROL E SÓDIO */}
          <h2 id="colesterol">Colesterol e sódio: a ressalva que ninguém lembra</h2>

          <p>
            Camarão tem fama de vilão do colesterol — e não é fama totalmente infundada. Cem gramas cozidos carregam entre 180mg e 190mg de colesterol dietético, mais que a mesma porção de frango, carne bovina magra ou salmão.
          </p>
          <p>
            A parte que a fama esquece: nas últimas décadas, a ciência de nutrição mudou de posição sobre colesterol dietético. Pra maioria das pessoas saudáveis, o colesterol que vem da comida tem efeito bem menor sobre o colesterol no sangue do que a gordura saturada e a gordura trans. Camarão, por sinal, é pobre nas duas.
          </p>
          <p>
            Isso não significa luz verde irrestrita. Quem já tem colesterol alto diagnosticado, faz tratamento ou tem histórico familiar de doença cardiovascular deve conversar com o médico antes de comer camarão com frequência — a resposta individual ao colesterol dietético varia bastante de pessoa pra pessoa.
          </p>
          <p>
            O sódio é a ressalva mais prática no dia a dia. Camarão natural já tem sódio moderado, mas camarão industrializado — empanado, temperado, em salmoura — multiplica esse número fácil. Quem controla pressão arterial ganha mais prestando atenção no rótulo do que cortando camarão da lista.
          </p>

          {/* COMO PREPARAR */}
          <h2 id="como-preparar">Como preparar sem estragar os benefícios</h2>

          <p>
            O jeito de preparar muda o prato mais do que o camarão em si. Empanado e frito em imersão, aquele camarão de 99 calorias vira um prato de 250-300 calorias por porção, boa parte vindo de gordura que não estava lá antes.
          </p>
          <p>
            Grelhado, na chapa ou refogado rápido com alho e <a href="/pt/blog/azeite-de-oliva">azeite de oliva</a> preserva o perfil nutricional quase intacto. Moqueca e bobó de camarão também funcionam bem — o leite de coco e o dendê somam caloria, mas em quantidade controlável, diferente da fritura.
          </p>
          <p>
            O erro mais comum na cozinha de casa não é o tempero, é o tempo. Camarão cozinha rápido — 2 a 3 minutos por lado numa frigideira quente já basta. Passou disso, a textura fica borrachuda e a água interna evapora, levando parte do sabor junto. Camarão errado por excesso de fogo é mais comum do que camarão errado por falta de tempero.
          </p>
          <p>
            Descongelar antes de ir à frigideira também importa. Camarão congelado direto na panela solta água, esfria o óleo e cozinha de forma desigual — por fora já passou do ponto, por dentro ainda está cru.
          </p>

          {/* QUANTO COMER */}
          <h2 id="quanto-comer">Quanto comer por semana</h2>

          <p>
            Diretrizes de nutrição que recomendam frutos do mar costumam falar em cerca de duas porções por semana, cada uma do tamanho da palma da mão — mais ou menos 100g. Camarão entra nessa conta junto com peixe, não precisa ser todo dia pra fazer diferença.
          </p>
          <p>
            Quem tem gota ou ácido úrico alto deve ficar de olho na quantidade: camarão tem purinas em nível moderado, o suficiente pra pesar em quem já monitora isso com o médico. Não é motivo pra cortar, é motivo pra não exagerar na porção.
          </p>
          <p>
            Gestante pode comer camarão bem cozido com tranquilidade — frutos do mar pequenos como camarão acumulam bem menos mercúrio do que peixes grandes como atum e peixe-espada, que entram na lista de restrição. O cuidado real é garantir cocção completa, não a espécie em si.
          </p>
          <p>
            Dentro de um <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a>, camarão entra bem numa ou duas refeições — jantar de sexta, almoço de domingo — sem virar proteína do dia a dia. Alterna com frango, ovo e peixe branco, que custam menos e sustentam o resto da semana.
          </p>

          {/* COMPRAR E GUARDAR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8351649/pexels-photo-8351649.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Peixaria movimentada com peixes frescos em bandejas e balança para pesagem — compra de frutos do mar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Kindel Media / Pexels</p>
          </div>

          <h2 id="comprar-guardar" className="img-above">Como comprar e guardar</h2>

          <p>
            Camarão fresco aparece em peixaria e feira, geralmente já sem casca ou com casca e cabeça, dependendo da espécie e do uso pretendido. O congelado domina o supermercado — e não é inferior, só precisa de atenção no rótulo pra saber quanto sódio já veio de fábrica.
          </p>
          <p>
            Tamanho tem nomenclatura própria: P, M, G e GG referem-se à contagem de unidades por quilo, não ao tipo de camarão. Quanto menor o número de unidades por quilo, maior o camarão — e mais caro, geralmente.
          </p>
          <p>
            Camarão fresco e cru dura 1-2 dias na geladeira, no máximo. Se não for usar nesse prazo, congela — no freezer bem fechado, aguenta meses sem perder muita qualidade. Pra descongelar, a geladeira de um dia pro outro é o jeito certo; água corrente fria funciona pra quem está com pressa, mas nunca na bancada em temperatura ambiente.
          </p>
          <p>
            Frescor se nota pelo cheiro: camarão bom cheira a mar, levemente salgado. Cheiro forte de amônia é sinal de que passou do ponto. Na <a href="/pt/funcionalidades/despensa">despensa</a> digital, vale anotar a validade do pacote junto com a data da compra — camarão é dos itens que mais some de vista no fundo do freezer.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre camarão</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Camarão tem colesterol alto?</p>
              <p className="faq-a">
                Sim — cerca de 180-190mg por 100g, mais que frango ou carne bovina magra. Mas a ciência atual mostra que colesterol dietético afeta o colesterol no sangue bem menos que gordura saturada e trans, que o camarão tem pouco. Quem já tem colesterol alto diagnosticado deve conversar com o médico sobre a frequência.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quantos camarões posso comer por semana?</p>
              <p className="faq-a">
                Diretrizes gerais de frutos do mar sugerem cerca de duas porções por semana, do tamanho da palma da mão cada uma. Camarão entra nessa conta junto com peixe — não precisa virar prato diário.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Camarão engorda?</p>
              <p className="faq-a">
                Camarão puro não — 100g cozidos têm cerca de 99 calorias e quase zero carboidrato. O que engorda é o preparo: empanado e frito em imersão pode triplicar a caloria da porção. Grelhado ou refogado, o perfil magro se mantém.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Grávida pode comer camarão?</p>
              <p className="faq-a">
                Sim, desde que bem cozido. Camarão é pequeno e acumula bem menos mercúrio do que peixes grandes como atum e peixe-espada, que entram na lista de restrição na gravidez. O cuidado real está na cocção completa, não na espécie.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre camarão cinza, rosa e sete-barbas?</p>
              <p className="faq-a">
                São espécies diferentes de camarão nativo do litoral brasileiro, com tamanho e sabor levemente diferentes — o rosa costuma ser maior e mais doce, o sete-barbas é pequeno e mais comum em pratos do litoral nordestino. Nutricionalmente, a diferença entre eles é pequena.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como descongelar camarão direito?</p>
              <p className="faq-a">
                O ideal é passar do freezer pra geladeira na véspera, deixando descongelar devagar. Com pressa, água corrente fria também funciona. Evite deixar na bancada em temperatura ambiente — camarão descongela rápido demais e passa do ponto de segurança alimentar.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Camarão frito perde os benefícios?</p>
              <p className="faq-a">
                Não perde o que já tinha — proteína, selênio e ômega-3 continuam lá —, mas ganha o que não tinha: gordura e calorias extras da fritura. Um camarão de 99 calorias pode virar um prato de 250-300 calorias só na troca do método de preparo.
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
            <h2>Camarão na receita de sexta. Lista pronta antes de sair de casa.</h2>
            <p>
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir à peixaria — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem esquecer o limão.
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
