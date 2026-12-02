import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Cardápio de jejum intermitente: o que comer no 16:8',
  description: 'Cardápio de jejum intermitente pro protocolo 16:8: o que comer na janela alimentar, exemplo de um dia inteiro e como montar a lista de compras da semana.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
      en: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
      es: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    },
  },
  openGraph: {
    title: 'Cardápio de jejum intermitente: o que comer no 16:8',
    description: 'Cardápio de jejum intermitente pro protocolo 16:8: o que comer na janela alimentar, exemplo de um dia inteiro e como montar a lista de compras da semana.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Marmitas coloridas com grão-de-bico, falafel, arroz e vegetais organizadas em potes — refeições da janela alimentar do jejum intermitente',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cardápio de jejum intermitente: o que comer no 16:8',
    description: 'Cardápio de jejum intermitente pro protocolo 16:8: o que comer na janela alimentar, exemplo de um dia inteiro e como montar a lista de compras da semana.',
    images: ['https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Jejum intermitente 16:8, o que é na prática?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É passar 16 horas do dia sem comer e concentrar todas as refeições numa janela de 8 horas. Na prática, a maioria das pessoas pula o café da manhã e come entre 12h e 20h, por exemplo. As 16 horas incluem o sono, então metade do jejum já passa dormindo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso beber café durante o jejum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pode, desde que seja café puro, sem açúcar, leite ou adoçante calórico. Café preto, chá sem açúcar e água com gás não quebram o jejum porque têm calorias próximas de zero. Um fiozinho de leite todo dia é discutível — se seu objetivo é rigor total, use canela ou nada.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que comer para quebrar o jejum sem passar mal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Comece com algo leve e com proteína — ovo, iogurte natural ou uma fruta com oleaginosas. Evitar um prato pesado e gorduroso como primeira refeição reduz o desconforto digestivo. Deixe o almoço mais robusto para 1-2 horas depois de abrir a janela.',
      },
    },
    {
      '@type': 'Question',
      name: 'Jejum intermitente emagrece mesmo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Emagrece se o resultado for um déficit calórico ao longo da semana — o mecanismo é o mesmo de qualquer dieta. A vantagem do 16:8 é que restringir o horário costuma reduzir naturalmente quanto você come, sem precisar contar caloria. Sem déficit, comer o dobro em 8 horas não emagrece ninguém.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quem não deve fazer jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Gestantes, lactantes, pessoas com histórico de transtorno alimentar, diabéticos em uso de insulina e crianças e adolescentes em fase de crescimento devem evitar ou só fazer com acompanhamento médico. Quem toma medicação que precisa ser ingerida com alimento também precisa ajustar com um profissional antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Precisa contar calorias fazendo jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não é obrigatório, mas ajuda no início. Muita gente compensa a janela curta comendo mais concentrado e acaba nem perdendo nem ganhando peso. Se o objetivo é emagrecer, vale acompanhar por 1-2 semanas para calibrar o tamanho das porções dentro da janela.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo leva para o corpo se adaptar ao jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A maioria das pessoas relata fome incômoda nos primeiros 3-7 dias, principalmente no horário em que comiam antes. Depois de 1-2 semanas, o corpo costuma se ajustar e a fome matinal diminui. Dor de cabeça e irritação nos primeiros dias são comuns e geralmente passam sozinhas.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cardápio de jejum intermitente: o que comer no 16:8',
  description: 'Cardápio de jejum intermitente pro protocolo 16:8: o que comer na janela alimentar, exemplo de um dia inteiro e como montar a lista de compras da semana.',
  image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-18',
  dateModified: '2026-09-18',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Cardápio de jejum intermitente', item: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente' },
  ],
}

export default function JejumIntermitentePt() {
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
            <li className="breadcrumb-current" aria-current="page">Cardápio de jejum intermitente</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-18">18 set. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">9 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Jejum intermitente 16:8: cardápio prático pra não errar a janela
          </h1>
          <p className="blog-desc">
            Às 11h58 o estômago já sabe que faltam dois minutos pro meio-dia. Jejum intermitente promete inverter esse relógio — não com força de vontade, com uma regra de horário simples. O problema nunca foi entender o conceito. É saber o que colocar no prato quando a janela finalmente abre.
          </p>

          <div className="answer-box">
            <p>
              <strong>Cardápio de jejum intermitente</strong> é a organização das refeições dentro de uma janela de horário restrita — o protocolo mais comum é o <strong>16:8</strong>: 16 horas sem comer, 8 horas pra encaixar tudo.
              O que muda não é a lista de alimentos permitidos, é o horário. Proteína, fibra e gordura boa em cada refeição seguram a fome até a próxima janela abrir.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Marmitas coloridas com grão-de-bico, falafel, arroz e vegetais organizadas em potes — refeições da janela alimentar do jejum intermitente"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é jejum intermitente</a></li>
              <li><a href="#protocolo">Como funciona o protocolo 16:8</a></li>
              <li><a href="#o-que-comer">O que comer na janela alimentar</a></li>
              <li><a href="#cardapio">Cardápio de um dia pra copiar</a></li>
              <li><a href="#quebrar-jejum">Como quebrar o jejum sem exagerar</a></li>
              <li><a href="#erros">Erros que sabotam o jejum</a></li>
              <li><a href="#planejar">Como planejar isso na prática</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é jejum intermitente</h2>

          <p>
            Jejum intermitente não é uma dieta no sentido tradicional. Não existe lista de alimentos proibidos, nem contagem obrigatória de macro. É um padrão de horário: você concentra as refeições numa janela e passa o resto do dia sem comer.
          </p>
          <p>
            O protocolo mais popular é o 16:8 — 16 horas de jejum, 8 horas de janela alimentar. Existem variações mais longas, como o 18:6 ou o 20:4, e o jejum de dia alternado, bem mais restritivo. Para quem está começando, o 16:8 é o ponto de entrada mais realista.
          </p>
          <p>
            A parte que ninguém avisa: metade das 16 horas de jejum já passa dormindo. Se você dorme 8 horas e pula o café da manhã, chega no almoço com pouco mais de metade do trabalho feito sem sentir nada.
          </p>
          <p>
            O objetivo prático não é sofrer de fome. É dar ao corpo um período longo sem digestão ativa, o que para muita gente também simplifica a rotina — menos refeições pra planejar, menos decisão sobre o que comer de manhã correndo.
          </p>

          {/* PROTOCOLO 16:8 */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Fatias de maçã ao lado de tabela de planejamento alimentar e copo de água sobre mesa de madeira"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Spencer Stone / Pexels</p>
          </div>

          <h2 id="protocolo" className="img-above">Como funciona o protocolo 16:8</h2>

          <p>
            Escolha um horário de início e fim da janela e mantenha o mesmo todo dia — a rotina é o que faz o corpo se adaptar mais rápido. Os dois horários mais comuns são 12h-20h (pula o café, janta cedo) e 10h-18h (janta mais cedo, pula a ceia).
          </p>
          <p>
            Fora da janela, é permitido: água, café preto, chá sem açúcar e água com gás. Qualquer coisa com caloria — inclusive um fiozinho de leite ou um adoçante calórico — tecnicamente quebra o jejum, mesmo que pouco.
          </p>
          <p>
            Dentro da janela, você come normalmente. Não existe restrição de grupo alimentar no 16:8 puro — a variável que importa é o horário, não o prato. Quem combina jejum com low carb ou déficit calórico está somando dois métodos, não é exigência do protocolo.
          </p>
          <p>
            A primeira semana costuma ser a mais difícil, com fome no horário em que você comia antes. Depois disso, a maioria relata que a fome matinal diminui — o corpo aprende o novo horário como aprendeu o antigo.
          </p>

          {/* O QUE COMER */}
          <h2 id="o-que-comer">O que comer na janela alimentar</h2>

          <p>
            Aqui mora o erro mais comum: tratar a janela curta como licença pra comer qualquer coisa em qualquer quantidade. Isso sabota o próprio objetivo, seja ele emagrecimento ou só mais energia ao longo do dia.
          </p>
          <p>
            <strong>Proteína em toda refeição.</strong> Ovo, frango, peixe, tofu, iogurte grego, feijão. É o macronutriente que mais sustenta a saciedade dentro de uma janela curta — sem proteína suficiente, a fome volta rápido demais.
          </p>
          <p>
            <strong>Gordura boa com moderação.</strong> Azeite, abacate, oleaginosas. Ajuda na saciedade e na absorção de vitaminas, mas em excesso rouba espaço calórico de outros grupos importantes.
          </p>
          <p>
            <strong>Fibra e vegetais em volume.</strong> Folhas, legumes, frutas com casca. Ocupam espaço no estômago sem custar muita caloria — o que ajuda quem tem só 8 horas pra encaixar o dia inteiro de comida.
          </p>
          <p>
            <strong>Carboidrato de qualidade, não zero.</strong> Arroz, batata-doce, aveia, feijão. Cortar carboidrato inteiramente não é exigência do jejum intermitente — é escolha à parte, e pra maioria das pessoas ativas, carboidrato de qualidade ajuda a sustentar a janela sem cansaço.
          </p>
          <p>
            O que quase sempre falha: pular direto pra frituras e ultraprocessados porque "só vou comer 3 vezes mesmo". Três refeições ruins ainda são três refeições ruins — só concentradas em menos tempo.
          </p>

          {/* CARDÁPIO EXEMPLO */}
          <h2 id="cardapio">Cardápio de um dia pra copiar (janela 12h-20h)</h2>

          <p>
            Um exemplo real, pensado pra quem cozinha em casa e não quer inventar receita nova todo dia. Ajuste as porções pro seu peso, altura e nível de atividade — isso aqui é ponto de partida, não prescrição.
          </p>
          <p>
            <strong>12h — abertura da janela.</strong> Omelete de 2-3 ovos com espinafre e queijo, uma fatia de pão integral, café sem açúcar. Leve o suficiente pra não sobrecarregar o estômago que ficou 16 horas em jejum.
          </p>
          <p>
            <strong>15h30 — lanche da janela.</strong> Iogurte natural com uma porção de frutas e uma colher de granola, ou uma porção de oleaginosas com uma fruta. Segura a fome até o jantar sem pesar.
          </p>
          <p>
            <strong>19h30 — última refeição.</strong> Frango grelhado ou peixe assado, arroz ou batata-doce, salada de folhas com azeite e legumes no vapor. É a refeição mais robusta do dia — a última antes de fechar a janela às 20h.
          </p>
          <p>
            Fora da janela: água à vontade, café preto se precisar de ajuda com a concentração, chá sem açúcar antes de dormir. Nada de beliscar depois das 20h, mesmo que a vontade bata às 22h assistindo série.
          </p>

          {/* QUEBRAR O JEJUM */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Potes de vidro com refeições preparadas contendo milho, azeitonas, tomate e lentilhas sobre bancada"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="quebrar-jejum" className="img-above">Como quebrar o jejum sem exagerar</h2>

          <p>
            A primeira refeição depois de 16 horas em jejum não é hora de atacar o prato mais pesado da geladeira. O estômago está vazio há um bom tempo, e uma refeição gordurosa demais como abertura costuma causar desconforto.
          </p>
          <p>
            Comece leve e com proteína: ovo, iogurte, uma fruta com oleaginosas. Espere 1-2 horas antes da refeição mais robusta do dia — o corpo se reajusta melhor em duas etapas do que numa única refeição gigante.
          </p>
          <p>
            Evite líquido em excesso junto com a primeira comida sólida. Beber muita água ou refrigerante junto do prato reduz o espaço no estômago pra comida de verdade, e você acaba com fome de novo em uma hora.
          </p>

          {/* ERROS COMUNS */}
          <h2 id="erros">Erros que sabotam o jejum intermitente</h2>

          <ul className="item-list">
            <li><strong>Comer em excesso pra "compensar" as horas sem comer</strong> — isso anula qualquer déficit calórico e ainda deixa mal-estar</li>
            <li><strong>Adoçar o café achando que não conta</strong> — açúcar e mel têm caloria e tecnicamente quebram o jejum</li>
            <li><strong>Pular a proteína nas duas primeiras refeições</strong> — sem ela, a fome volta bem antes da próxima janela</li>
            <li><strong>Mudar o horário da janela todo dia</strong> — o corpo se adapta com rotina, não com horário aleatório</li>
            <li><strong>Treinar pesado em jejum prolongado sem adaptação</strong> — tontura e queda de rendimento são sinais de ajustar o horário</li>
          </ul>

          <p>
            Nenhum desses erros é falha de caráter. São ajustes de horário e planejamento — o tipo de coisa que fica mais fácil quando você sabe com antecedência o que vai comer na janela do dia seguinte.
          </p>

          {/* PLANEJAR NA PRÁTICA */}
          <h2 id="planejar">Como planejar isso na prática</h2>

          <p>
            Jejum intermitente com poucas refeições por dia tem uma vantagem que quase ninguém menciona: sobra menos margem pra improviso. Com 8 horas de janela e 2-3 refeições, cada uma precisa entregar proteína, fibra e saciedade — não dá pra "resolver" com o que sobrou na geladeira.
          </p>
          <p>
            Isso funciona melhor com um <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> definido com antecedência, em vez de decidir na hora H o que vai virar a refeição das 12h. Quando as refeições da semana já estão escolhidas, a única decisão que sobra é abrir a geladeira e cozinhar.
          </p>
          <p>
            O mesmo vale pra <a href="/pt/funcionalidades/despensa">despensa</a>. Ovo, iogurte, oleaginosas e legumes precisam estar em casa antes da fome bater às 12h — não depois. Uma <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> montada a partir do cardápio da semana evita a versão mais comum de sabotagem: abrir a janela alimentar e não ter nada pronto pra comer.
          </p>
          <p>
            Se você já testou um <a href="/pt/blog/cardapio-semanal-simples-caseiro">cardápio semanal simples caseiro</a> antes, adaptar pro jejum intermitente é questão de reorganizar os horários das mesmas refeições — não de reinventar a cozinha inteira.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre cardápio de jejum intermitente</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Jejum intermitente 16:8, o que é na prática?</p>
              <p className="faq-a">
                É passar 16 horas do dia sem comer e concentrar todas as refeições numa janela de 8 horas. Na prática, a maioria pula o café da manhã e come entre 12h e 20h. As 16 horas incluem o sono, então metade do jejum já passa dormindo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso beber café durante o jejum?</p>
              <p className="faq-a">
                Pode, desde que seja café puro, sem açúcar, leite ou adoçante calórico. Café preto, chá sem açúcar e água com gás não quebram o jejum. Um fiozinho de leite é discutível — pra rigor total, prefira canela ou nada.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que comer para quebrar o jejum sem passar mal?</p>
              <p className="faq-a">
                Comece leve e com proteína — ovo, iogurte natural ou fruta com oleaginosas. Evitar um prato pesado como primeira refeição reduz o desconforto digestivo. Deixe o almoço mais robusto pra 1-2 horas depois de abrir a janela.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Jejum intermitente emagrece mesmo?</p>
              <p className="faq-a">
                Emagrece se resultar em déficit calórico ao longo da semana — o mecanismo é o mesmo de qualquer dieta. A vantagem do 16:8 é reduzir naturalmente quanto você come, sem contar caloria. Sem déficit, comer o dobro em 8 horas não emagrece ninguém.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quem não deve fazer jejum intermitente?</p>
              <p className="faq-a">
                Gestantes, lactantes, pessoas com histórico de transtorno alimentar, diabéticos em uso de insulina e adolescentes em crescimento devem evitar ou só fazer com acompanhamento médico. Quem toma medicação junto com alimento também precisa ajustar com um profissional antes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Precisa contar calorias fazendo jejum intermitente?</p>
              <p className="faq-a">
                Não é obrigatório, mas ajuda no início. Muita gente compensa a janela curta comendo mais concentrado e não perde nem ganha peso. Pra emagrecer, vale acompanhar por 1-2 semanas e calibrar as porções.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto tempo leva para o corpo se adaptar ao jejum intermitente?</p>
              <p className="faq-a">
                A maioria relata fome incômoda nos primeiros 3-7 dias, principalmente no horário em que comia antes. Depois de 1-2 semanas, o corpo costuma se ajustar e a fome matinal diminui. Dor de cabeça nos primeiros dias é comum e passa sozinha.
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
            <p className="blog-cta-title">Janela definida. Cardápio pronto. Lista já feita antes da fome bater.</p>
            <p className="blog-cta-desc">
              Com o Mise, você monta o <a href="/pt/funcionalidades/cardapio-semanal">cardápio da semana</a> com antecedência e gera a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem esquecer o que precisa estar na despensa.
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
