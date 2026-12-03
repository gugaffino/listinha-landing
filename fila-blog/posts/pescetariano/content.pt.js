import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Pescetariano: o que é, o que comer e cardápio de 7 dias',
  description: 'Pescetariano come peixe mas corta carne vermelha, suína e frango. Veja o que é, a diferença pra vegetariano, o que comer, o que evitar e cardápio de 7 dias.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
      en: 'https://www.miseemcasa.com.br/en/blog/pescetariano',
      es: 'https://www.miseemcasa.com.br/es/blog/pescetariano',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
    },
  },
  openGraph: {
    title: 'Pescetariano: o que é, o que comer e cardápio de 7 dias',
    description: 'Pescetariano come peixe mas corta carne vermelha, suína e frango. Veja o que é, a diferença pra vegetariano, o que comer, o que evitar e cardápio de 7 dias.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
    images: [
      {
        url: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Display colorido de peixes e frutos do mar frescos sobre gelo em banca de mercado — base da dieta pescetariana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pescetariano: o que é, o que comer e cardápio de 7 dias',
    description: 'Pescetariano come peixe mas corta carne vermelha, suína e frango. Veja o que é, a diferença pra vegetariano, o que comer, o que evitar e cardápio de 7 dias.',
    images: ['https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Pescetariano é vegetariano?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tecnicamente não. Vegetarianismo, na definição mais usada, exclui todo tipo de carne, incluindo peixe. Pescetariano é uma categoria à parte: a base é vegetariana — frutas, vegetais, grãos, leguminosas — mas com peixe e frutos do mar mantidos no prato. Muita gente usa "vegetariano que come peixe" como atalho, mas o termo correto é pescetariano.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre pescetariano e flexitariano?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O pescetariano tem uma regra fixa: peixe sim, o resto da carne não. O flexitariano não tem regra fixa — come majoritariamente vegetais mas permite carne, frango ou peixe ocasionalmente, sem critério definido. Pescetariano é uma dieta com linha clara. Flexitariano é uma direção, não uma linha.',
      },
    },
    {
      '@type': 'Question',
      name: 'Pescetariano pode comer ovo e queijo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, na grande maioria das definições. A dieta pescetariana exclui carne de origem terrestre — boi, porco, frango, embutidos — mas mantém ovos, laticínios e mel do mesmo jeito que um ovolactovegetariano. Quem quer ser mais restritivo corta laticínios por conta própria, mas isso não é regra da dieta.',
      },
    },
    {
      '@type': 'Question',
      name: 'A dieta pescetariana emagrece?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pode ajudar, mas não é automático. A dieta tende a ter mais fibra e menos gordura saturada que uma alimentação com carne vermelha diária, o que favorece saciedade com menos calorias. Mas dá pra ganhar peso sendo pescetariano do mesmo jeito que dá pra ganhar peso sendo onívoro — depende do total de calorias, não só do grupo de alimentos excluído.',
      },
    },
    {
      '@type': 'Question',
      name: 'É caro ser pescetariano no Brasil?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende do peixe. Sardinha, tilápia e peixes da região custam perto do preço do frango. Salmão, atum fresco e frutos do mar como camarão e polvo custam bem mais. Uma dieta pescetariana equilibrada, com peixe mais barato no dia a dia e peixe caro como exceção, não precisa custar mais que uma dieta com carne bovina de qualidade.',
      },
    },
    {
      '@type': 'Question',
      name: 'Pescetariano tem risco de faltar algum nutriente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Menos que um vegetariano estrito. O peixe cobre boa parte da vitamina B12, ferro heme e ômega-3 que vegetarianos precisam suplementar ou buscar em fontes vegetais menos eficientes. O ponto de atenção real é variar o tipo de peixe — depender só de atum enlatado, por exemplo, traz preocupação com mercúrio em consumo muito frequente.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Pescetariano: o que é, o que comer e cardápio de 7 dias',
  description: 'Pescetariano come peixe mas corta carne vermelha, suína e frango. Veja o que é, a diferença pra vegetariano, o que comer, o que evitar e cardápio de 7 dias.',
  image: 'https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '__DATE_ISO__',
  dateModified: '__DATE_ISO__',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/pescetariano',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Pescetariano', item: 'https://www.miseemcasa.com.br/pt/blog/pescetariano' },
  ],
}

export default function PescetarianoPt() {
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
            <li className="breadcrumb-current" aria-current="page">Pescetariano</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_PT__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Dieta pescetariana: o que comer, o que fica de fora e como começar
          </h1>
          <p className="blog-desc">
            Cortar carne de vez assusta. Cortar só a carne vermelha e o frango, mantendo o peixe, é o meio-termo que muita gente nem sabia que tinha nome. Aqui está o que é ser pescetariano, o que muda na despensa e um cardápio de 7 dias pra testar antes de decidir se fica.
          </p>

          <div className="answer-box">
            <p>
              <strong>Pescetariano</strong> é quem segue uma dieta de base vegetariana — frutas, vegetais, grãos, leguminosas — mas mantém peixe e frutos do mar no prato.
              Carne bovina, suína e de aves ficam de fora; ovos e laticínios, na maioria das definições, continuam liberados.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8352344/pexels-photo-8352344.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Display colorido de peixes e frutos do mar frescos sobre gelo em banca de mercado — base da dieta pescetariana"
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
              <li><a href="#o-que-e">O que é a dieta pescetariana</a></li>
              <li><a href="#diferencas">Pescetariano, vegetariano ou flexitariano</a></li>
              <li><a href="#o-que-comer">O que pode comer</a></li>
              <li><a href="#o-que-cortar">O que fica de fora</a></li>
              <li><a href="#cardapio">Cardápio de 7 dias</a></li>
              <li><a href="#beneficios">Benefícios</a></li>
              <li><a href="#pontos-de-atencao">Pontos de atenção</a></li>
              <li><a href="#vale-a-pena">Vale a pena?</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/20121107/pexels-photo-20121107.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Cavalas frescas expostas em banca de mercado ao ar livre — peixe permitido na dieta pescetariana"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Nadine Ginzel / Pexels</p>
          </div>

          <h2 id="o-que-e" className="img-above">O que é a dieta pescetariana</h2>

          <p>
            <strong>Pescetariano</strong> é quem segue uma alimentação de base vegetariana — frutas, verduras, legumes, grãos integrais e leguminosas — e mantém peixe e frutos do mar como única fonte de carne. O termo surgiu por volta de 1990, uma junção do italiano <em>pesce</em> (peixe) com "vegetariano". Não é um neologismo de blog de dieta: já está dicionarizado em inglês há décadas.
          </p>
          <p>
            A lógica por trás é prática, não ideológica. Corta-se a carne com a pegada ambiental mais pesada e a associação mais forte com doença cardiovascular — carne vermelha processada e embutidos — mas sem abrir mão da praticidade de ter uma proteína animal completa na geladeira. Pra quem tenta virar vegetariano e esbarra na primeira semana sem opção de jantar, pescetarianismo costuma ser a ponte que funciona.
          </p>
          <p>
            Não existe órgão regulador definindo as regras do pescetarianismo — cada pessoa ajusta o grau de restrição. A base comum, no entanto, é sempre a mesma: sem carne terrestre, com peixe liberado.
          </p>

          {/* DIFERENÇAS */}
          <h2 id="diferencas">Pescetariano, vegetariano ou flexitariano</h2>

          <p>
            As três palavras aparecem misturadas em cardápio de restaurante e confundem até quem já decidiu o que come. A diferença está na regra, não na intenção.
          </p>
          <ul className="item-list">
            <li><strong>Vegetariano:</strong> nenhuma carne, incluindo peixe. Ovos e laticínios variam conforme o subtipo (ovolactovegetariano, lactovegetariano etc.)</li>
            <li><strong>Vegano:</strong> nenhum produto de origem animal, nem mel, nem laticínio, nem ovo.</li>
            <li><strong>Pescetariano:</strong> base vegetariana com peixe e frutos do mar liberados. Ovos e laticínios geralmente ficam.</li>
            <li><strong>Flexitariano:</strong> come majoritariamente vegetal, mas sem regra fixa — carne, frango ou peixe aparecem de vez em quando, sem critério definido.</li>
          </ul>
          <p>
            A diferença prática entre pescetariano e flexitariano é a linha. O pescetariano tem uma regra clara: peixe sim, o resto não. O flexitariano não tem linha nenhuma — é uma direção geral, mais fácil de seguir e mais fácil de esquecer no meio da semana.
          </p>

          {/* O QUE COMER */}
          <h2 id="o-que-comer">O que pode comer na dieta pescetariana</h2>

          <p>
            A lista de alimentos permitidos é mais longa do que a de qualquer dieta restritiva de carne — é isso que torna o pescetarianismo mais fácil de manter no longo prazo.
          </p>

          <h3>Peixes e frutos do mar</h3>
          <ul className="item-list">
            <li><strong>Peixes mais baratos:</strong> tilápia, sardinha, cavala, pescada</li>
            <li><strong>Peixes mais caros:</strong> salmão, atum fresco, robalo, linguado</li>
            <li><strong>Frutos do mar:</strong> camarão, lula, polvo, mexilhão, ostra</li>
            <li>Conservas: sardinha e atum em lata entram sem problema, e resolvem semana corrida</li>
          </ul>

          <h3>Base vegetal</h3>
          <ul className="item-list">
            <li>Frutas, verduras e legumes — sem restrição</li>
            <li>Grãos integrais: arroz integral, aveia, quinoa</li>
            <li>Leguminosas: feijão, lentilha, grão-de-bico — importantes pra ferro não-heme</li>
            <li>Oleaginosas: castanha, nozes, amêndoa</li>
          </ul>

          <h3>Ovos e laticínios</h3>
          <p>
            Liberados na maioria das definições. Ovo, queijo, iogurte e leite continuam no cardápio do mesmo jeito que num ovolactovegetariano. Quem quer ir além corta laticínio por escolha própria — não é exigência da dieta.
          </p>

          {/* O QUE CORTAR */}
          <h2 id="o-que-cortar">O que fica de fora</h2>

          <p>
            A lista do que sai é mais curta e mais direta do que em outras dietas restritivas — é só a carne de bicho terrestre.
          </p>
          <ul className="item-list">
            <li>Carne bovina — todos os cortes</li>
            <li>Carne suína — incluindo bacon e presunto</li>
            <li>Aves — frango, peru, pato</li>
            <li>Embutidos de carne — salame, mortadela, linguiça</li>
            <li>Caldos e temperos prontos com extrato de carne</li>
          </ul>
          <p>
            A <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> muda menos do que parece: os corredores de hortifruti, grãos e peixaria continuam iguais. O que some é só um corredor — o de carnes vermelhas e frango.
          </p>

          {/* CARDÁPIO */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Potes de meal prep com grão-de-bico, arroz e vegetais coloridos — cardápio semanal pescetariano organizado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="cardapio" className="img-above">Cardápio de 7 dias</h2>

          <p>
            Um exemplo de semana pescetariana equilibrada, alternando peixe barato no meio da semana com opção mais especial no fim de semana. Monte o seu <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> com antecedência — decidir o jantar em cima da hora é o motivo mais comum de virar frango sem querer.
          </p>

          <ul className="item-list">
            <li><strong>Segunda:</strong> Omelete com espinafre (manhã) · Tilápia grelhada com arroz integral (almoço) · Sopa de lentilha (jantar)</li>
            <li><strong>Terça:</strong> Iogurte com granola (manhã) · Salada de grão-de-bico com atum (almoço) · Sardinha assada com legumes (jantar)</li>
            <li><strong>Quarta:</strong> Ovos mexidos com tomate (manhã) · Salmão ao forno com quinoa (almoço) · Wrap de camarão (jantar)</li>
            <li><strong>Quinta:</strong> Vitamina de banana (manhã) · Feijoada de peixe (almoço) · Cavala grelhada com purê (jantar)</li>
            <li><strong>Sexta:</strong> Panqueca de aveia (manhã) · Risoto de camarão (almoço) · Poke de atum (jantar)</li>
            <li><strong>Sábado:</strong> Ovos pochê com abacate (manhã) · Moqueca de peixe (almoço) · Ceviche (jantar)</li>
            <li><strong>Domingo:</strong> Panqueca com frutas (manhã) · Polvo grelhado com batata (almoço) · Sopa de legumes com lentilha (jantar)</li>
          </ul>

          <div className="blog-inline-cta">
            <p>Monta o cardápio da semana. <em>O Mise transforma em lista.</em></p>
            <a href="https://listinha-puce.vercel.app" className="btn btn-primary" target="_blank" rel="noopener">
              Comece grátis →
            </a>
          </div>

          {/* BENEFÍCIOS */}
          <h2 id="beneficios">Benefícios</h2>

          <h3>Cobre o que falta no vegetariano</h3>
          <p>
            Vitamina B12, ferro heme e ômega-3 estão entre os pontos que vegetarianos estritos precisam monitorar de perto, muitas vezes com suplemento. O peixe entrega os três de forma direta — sem depender de fontes vegetais que o corpo absorve pior.
          </p>

          <h3>Ômega-3 sem esforço</h3>
          <p>
            Peixes gordurosos como sardinha, salmão e cavala são a fonte mais eficiente de ômega-3 que existe. Comer peixe duas a três vezes por semana já cobre boa parte da recomendação, sem precisar de cápsula de óleo de peixe na prateleira.
          </p>

          <h3>Menos carne com maior pegada ambiental</h3>
          <p>
            Carne bovina tem a maior pegada de carbono por quilo entre as proteínas animais comuns. Trocar boa parte do consumo de carne vermelha por peixe reduz esse impacto sem exigir abrir mão de proteína animal por completo — o motivo mais citado por quem escolhe pescetarianismo em vez de vegetarianismo direto.
          </p>

          {/* PONTOS DE ATENÇÃO */}
          <h2 id="pontos-de-atencao">Pontos de atenção</h2>

          <h3>Mercúrio em peixes grandes</h3>
          <p>
            Peixes maiores e mais no topo da cadeia alimentar — atum, cação, peixe-espada — acumulam mais mercúrio. Comer variado, alternando com peixes menores como sardinha e tilápia, reduz bastante o risco. Gestantes, quem amamenta e crianças devem evitar os peixes grandes e seguir orientação médica. Depender só de atum enlatado todo dia é o cenário que gera preocupação real.
          </p>

          <h3>Preço do peixe de qualidade</h3>
          <p>
            Salmão, frutos do mar e peixe fresco de peixaria custam mais que frango — em alguns casos, mais que carne bovina de qualidade. A saída prática é peixe barato (sardinha, tilápia, conserva) no dia a dia e peixe caro como exceção de fim de semana, não como base da semana.
          </p>

          <h3>Sustentabilidade da pesca</h3>
          <p>
            Nem todo peixe é igualmente sustentável — sobrepesca é um problema real em algumas espécies. Procurar selo de pesca responsável ou preferir peixes de criação certificada e espécies locais reduz esse impacto, mas exige atenção que carne genérica de supermercado não pede.
          </p>

          {/* VALE A PENA */}
          <h2 id="vale-a-pena">Vale a pena?</h2>

          <p>Depende do que está motivando a mudança.</p>
          <p>
            Se o objetivo é reduzir carne vermelha por saúde cardiovascular ou impacto ambiental sem abrir mão de proteína animal completa, pescetarianismo é um dos caminhos mais fáceis de manter — muito mais fácil que cortar toda carne de uma vez. É também a porta de entrada mais comum pra quem cogita virar vegetariano e quer testar o terreno primeiro.
          </p>
          <p>
            Se o motivo for só emagrecer, o corte específico de carne importa menos que o total de calorias da semana. Uma <a href="/pt/blog/lista-de-compras-saudavel">lista de compras saudável</a> bem montada resolve isso independente de incluir ou não carne vermelha.
          </p>
          <p>
            Comparado com a <a href="/pt/blog/dieta-carnivora">dieta carnívora</a>, que vai na direção oposta e corta tudo que não é animal, o pescetarianismo é o meio-termo que sobrevive ao jantar de família — ninguém pergunta por que você não está comendo o peixe.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre pescetarianismo</h2>

          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Pescetariano é vegetariano?</p>
              <p className="faq-a">
                Tecnicamente não. Vegetarianismo exclui todo tipo de carne, incluindo peixe. Pescetariano tem base vegetariana mas mantém peixe e frutos do mar no prato — é uma categoria à parte, não um subtipo de vegetarianismo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre pescetariano e flexitariano?</p>
              <p className="faq-a">
                Pescetariano segue uma regra fixa: peixe sim, o resto da carne não. Flexitariano não tem regra fixa — come majoritariamente vegetal, mas permite qualquer carne ocasionalmente, sem critério definido.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Pescetariano pode comer ovo e queijo?</p>
              <p className="faq-a">
                Sim, na maioria das definições. A dieta exclui carne terrestre — boi, porco, frango, embutidos — mas mantém ovos e laticínios, como num ovolactovegetariano.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">A dieta pescetariana emagrece?</p>
              <p className="faq-a">
                Pode ajudar, mas não é automático. Tende a ter mais fibra e menos gordura saturada que uma dieta com carne vermelha diária, mas o resultado final depende do total de calorias da semana, não só da carne excluída.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">É caro ser pescetariano no Brasil?</p>
              <p className="faq-a">
                Depende do peixe. Sardinha, tilápia e conserva custam perto do preço do frango. Salmão e frutos do mar custam mais. Usando peixe barato no dia a dia e peixe caro como exceção, o custo fica parecido com uma dieta com carne bovina de qualidade.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Pescetariano tem risco de faltar algum nutriente?</p>
              <p className="faq-a">
                Menos que um vegetariano estrito. O peixe cobre boa parte da vitamina B12, ferro heme e ômega-3. O ponto de atenção real é variar o tipo de peixe — depender só de atum enlatado traz preocupação com mercúrio no consumo muito frequente.
              </p>
            </li>
          </ul>

          {/* AUTHOR */}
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
                Criador do Mise. Passou um mês tentando ser pescetariano e descobriu que o problema nunca foi o peixe — foi lembrar de descongelar ele a tempo.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              Peixe na despensa.<br />
              <em>Lista pronta antes do mercado.</em>
            </h2>
            <p>
              Conecta cardápio, despensa e lista de compras num só lugar.
              Pescetariano, vegetariano ou onívoro — o que você decidir comer, a lista já tá pronta.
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
