import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Cardápio para jejum intermitente: o que comer e quando',
  description: 'Cardápio para jejum intermitente com exemplos prontos pro 16/8, o que comer na janela, o que quebra o jejum e como montar a semana sem decidir todo dia.',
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
    title: 'Cardápio para jejum intermitente: o que comer e quando',
    description: 'Cardápio para jejum intermitente com exemplos prontos pro 16/8, o que comer na janela, o que quebra o jejum e como montar a semana sem decidir todo dia.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Potes de vidro com marmitas coloridas de grão-de-bico, arroz e vegetais organizadas para a semana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cardápio para jejum intermitente: o que comer e quando',
    description: 'Cardápio para jejum intermitente com exemplos prontos pro 16/8, o que comer na janela, o que quebra o jejum e como montar a semana sem decidir todo dia.',
    images: ['https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'O que é jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Jejum intermitente é um padrão de alimentação que alterna períodos sem comer com uma janela em que você come normalmente. O modelo mais comum é o 16/8: 16 horas sem calorias, 8 horas de janela alimentar. Não é uma dieta que define o que comer — define quando. O que você come dentro da janela continua sendo a parte que mais importa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso tomar café durante o jejum?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Café preto, chá sem açúcar e água não quebram o jejum — têm calorias próximas de zero. O problema é o que entra depois: leite, açúcar, adoçante calórico ou um fio de mel já conta como alimento. Se o objetivo é manter o jejum estrito, a bebida tem que ser preta, pura e sem adição.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que quebra o jejum, exatamente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Qualquer coisa com calorias relevantes quebra o jejum — mesmo em pequena quantidade. Isso inclui leite no café, suco, caldo de carne, balas sem açúcar com maltitol, vitamina e até um pedaço de fruta "só pra enganar a fome". O corpo não distingue intenção: calorias chegaram, o jejum acabou.',
      },
    },
    {
      '@type': 'Question',
      name: 'Jejum intermitente emagrece?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Jejum intermitente pode ajudar a comer menos no total, porque reduz o número de refeições e janelas de tentação. Mas o efeito vem do déficit calórico que ele costuma gerar, não de um mecanismo mágico. Quem come a mesma quantidade de calorias só concentrada em menos horas não necessariamente perde peso. Resultado individual varia — consulte um nutricionista para acompanhamento.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo leva pra o corpo se adaptar ao 16/8?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A maioria das pessoas relata fome incômoda nos primeiros 3 a 7 dias, principalmente no horário em que o café da manhã costumava entrar. Depois disso, o apetite tende a se ajustar ao novo padrão. Começar com uma janela mais larga, como 14/10, e reduzir gradualmente costuma facilitar a adaptação.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quem não deve fazer jejum intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Gestantes, lactantes, pessoas com histórico de transtorno alimentar, diabéticos em uso de insulina ou outras medicações que exigem alimentação regular, e crianças e adolescentes em fase de crescimento devem evitar ou só fazer jejum com acompanhamento médico direto. Fora desses grupos, ainda vale consultar um profissional antes de começar.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cardápio para jejum intermitente: o que comer e quando',
  description: 'Cardápio para jejum intermitente com exemplos prontos pro 16/8, o que comer na janela, o que quebra o jejum e como montar a semana sem decidir todo dia.',
  image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-16',
  dateModified: '2026-11-16',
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
    { '@type': 'ListItem', position: 3, name: 'Cardápio para jejum intermitente', item: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente' },
  ],
}

export default function CardapioJejumIntermitentePt() {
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
            <li className="breadcrumb-current" aria-current="page">Cardápio para jejum intermitente</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-11-16">16 nov. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Jejum intermitente: cardápio da semana sem reinventar a refeição
          </h1>
          <p className="blog-desc">
            Decidir fazer jejum é rápido. Decidir todo dia, às 12h, o que vai entrar nas únicas oito horas em que você pode comer — isso cansa mais do que a fome. Este cardápio resolve a parte difícil: o que comer na janela, o que quebra o jejum sem avisar, e uma semana pronta pra copiar.
          </p>

          <div className="answer-box">
            <p>
              O <strong>cardápio para jejum intermitente</strong> no modelo 16/8 concentra a comida em duas ou três refeições dentro de uma janela de 8 horas — geralmente entre 12h e 20h.
              Fora da janela: água, café preto e chá sem açúcar. Dentro dela: proteína, fibra e gordura boa em quantidade suficiente pra segurar a fome até o dia seguinte.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Potes de vidro com marmitas coloridas de grão-de-bico, arroz e vegetais organizadas para a semana"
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
              <li><a href="#o-que-e">O que é jejum intermitente na prática</a></li>
              <li><a href="#janela-alimentar">O que comer na janela alimentar</a></li>
              <li><a href="#quebra-jejum">O que quebra o jejum sem avisar</a></li>
              <li><a href="#cardapio">Cardápio dos 7 dias (16/8)</a></li>
              <li><a href="#lista">Lista de compras da semana</a></li>
              <li><a href="#erros">Erros comuns de quem está começando</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/2127830/pexels-photo-2127830.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Xícara de café preto em cena matinal tranquila — bebida permitida durante o período de jejum"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Gül Işık / Pexels</p>
          </div>

          <h2 id="o-que-e" className="img-above">O que é jejum intermitente na prática</h2>

          <p>
            Jejum intermitente não é uma dieta no sentido tradicional. Não diz o que você pode ou não pode comer. Diz quando. A versão mais popular é o 16/8: 16 horas sem calorias, 8 horas de janela livre pra comer.
          </p>
          <p>
            Na prática, a maioria das pessoas pula o café da manhã e abre a janela por volta do meio-dia, fechando por volta das 20h. Existem variações — 14/10 pra quem está começando, 18/6 pra quem já adaptou, OMAD (uma refeição só) pra quem quer ir mais longe. Nenhuma delas é superior por definição. A que você consegue manter por mais de duas semanas já é a melhor opção.
          </p>
          <p>
            A lógica por trás é simples: menos horas pra comer tendem a significar menos oportunidades de picar besteira entre uma coisa e outra. Mas isso só funciona se a comida dentro da janela for de verdade — proteína, vegetal, carboidrato com fibra. Jejum de 16 horas seguido de miojo às 20h não muda muita coisa.
          </p>
          <p>
            O jejum em si é a parte fácil de decidir. O difícil é a terça-feira ao meio-dia, com fome real, sem ideia do que vai pro prato. É aí que a maioria desiste — não da restrição, mas da indecisão repetida todo santo dia.
          </p>

          {/* JANELA ALIMENTAR */}
          <h2 id="janela-alimentar">O que comer na janela alimentar</h2>

          <p>
            Com menos refeições no dia, cada uma precisa segurar mais fome. Isso muda o que vale a pena colocar no prato — não é hora de comida que enche rápido e esvazia em uma hora.
          </p>

          <h3>O que prioriza na primeira refeição</h3>
          <ul className="item-list">
            <li><strong>Proteína</strong> — ovos, frango, carne, peixe, iogurte natural integral. É o que mais sustenta entre as refeições.</li>
            <li><strong>Fibra</strong> — vegetais, leguminosas, aveia. Desacelera a digestão e estica a sensação de saciedade.</li>
            <li><strong>Gordura boa</strong> — azeite, abacate, oleaginosas. Ajuda a não sentir fome de novo em duas horas.</li>
            <li><strong>Água antes de comer</strong> — um copo cheio antes da primeira mordida evita confundir sede com fome.</li>
          </ul>

          <h3>O que evitar logo na abertura da janela</h3>
          <ul className="item-list">
            <li>Carboidrato refinado sozinho — pão branco, suco, bolo. Enche rápido, esvazia mais rápido ainda.</li>
            <li>Refeição gigante "pra compensar" as horas sem comer — sobrecarrega a digestão e dá sono.</li>
            <li>Pular a proteína e ir direto pro doce — a fome volta em menos de duas horas.</li>
          </ul>

          {/* O QUE QUEBRA O JEJUM */}
          <h2 id="quebra-jejum">O que quebra o jejum sem avisar</h2>

          <p>
            A parte que mais gera confusão não é o que comer — é o que, sem querer, já é comer. Calorias pequenas ainda são calorias.
          </p>

          <ul className="item-list">
            <li><strong>Permitido fora da janela</strong> — água, café preto, chá sem açúcar, água com gás sem adoçante.</li>
            <li><strong>Quebra o jejum</strong> — leite no café, açúcar, mel, suco, caldo de carne, vitamina, balas com maltitol.</li>
            <li><strong>Fica numa zona cinzenta</strong> — adoçante artificial sem calorias e chicletes sem açúcar. A maioria das abordagens tolera, mas não é consenso.</li>
          </ul>

          <p>
            Regra prática: se tem caloria relevante, quebrou o jejum. Não tem meio-termo com "só um pouquinho" — o corpo não reconhece intenção, reconhece caloria chegando.
          </p>

          {/* CARDÁPIO 7 DIAS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Potes de vidro com lentilha, tomate e azeitonas organizados para a semana — preparo antecipado para a janela alimentar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="cardapio" className="img-above">Cardápio dos 7 dias (16/8)</h2>

          <p>
            O cardápio abaixo assume janela de 12h às 20h, com duas refeições principais e um lanche entre elas. Se sua janela for outro horário, só deslocar os mesmos pratos. Proteína se repete de propósito — frango grelhado de um dia volta desfiado no outro, pra sobrar menos coisa parada na geladeira.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Segunda-feira</strong>
                <span>
                  12h: Frango grelhado + arroz integral + brócolis<br />
                  16h: Iogurte natural com castanhas<br />
                  19h30: Omelete de queijo com salada de folhas
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Terça-feira</strong>
                <span>
                  12h: Tilápia grelhada + purê de abóbora + couve refogada<br />
                  16h: Abacate com sal e limão<br />
                  19h30: Frango desfiado com legumes salteados
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Quarta-feira</strong>
                <span>
                  12h: Carne moída + feijão + arroz + salada<br />
                  16h: Ovos cozidos (2 unid.)<br />
                  19h30: Sopa de legumes com frango desfiado
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Quinta-feira</strong>
                <span>
                  12h: Filé de frango + batata-doce + vagem<br />
                  16h: Iogurte natural com chia<br />
                  19h30: Omelete de espinafre com queijo
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Sexta-feira</strong>
                <span>
                  12h: Peixe assado + arroz + salada de tomate e pepino<br />
                  16h: Castanhas (uma mão fechada)<br />
                  19h30: Hambúrguer caseiro sem pão com salada
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Sábado</strong>
                <span>
                  12h: Contrafilé grelhado + arroz + brócolis no alho e óleo<br />
                  16h: Fruta com iogurte natural<br />
                  19h30: Omelete com presunto e queijo
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Domingo</strong>
                <span>
                  12h: Frango ao forno + mandioca cozida + salada verde<br />
                  16h: Ovos cozidos (2 unid.)<br />
                  19h30: Sopa cremosa de legumes
                </span>
              </div>
            </li>
          </ol>

          <p>
            O lanche das 16h pode sair se a fome não bater — ele existe pra segurar quem está adaptando a janela, não é obrigatório. Pra montar isso direto no seu{' '}
            <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a>{' '}
            e já gerar a lista de compras sem copiar linha por linha, o Mise monta isso automático.
          </p>

          {/* LISTA DE COMPRAS */}
          <h2 id="lista">Lista de compras da semana</h2>

          <p>
            Pesquisa da Nielsen (2022) mostra que 62% dos brasileiros vão ao mercado sem lista — e decidir o cardápio da semana sem lista nenhuma é a mesma fadiga, só que todo dia ao meio-dia. A lista abaixo cobre os sete dias acima pra uma pessoa. Pra adaptar e marcar o que já tem na{' '}
            <a href="/pt/funcionalidades/despensa">despensa</a>, dá pra levar direto pra{' '}
            <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> do Mise.
          </p>

          <div className="copy-box">
            <div className="copy-box-header">
              <span className="copy-box-title">Lista de compras — semana de jejum 16/8</span>
            </div>
            <div className="copy-list-cols">
              <div className="copy-list-group">
                <h4>Proteínas</h4>
                <ul>
                  <li>Frango filé ou sobrecoxa (1,5 kg)</li>
                  <li>Carne moída (500 g)</li>
                  <li>Peixe branco ou tilápia (500 g)</li>
                  <li>Contrafilé (400 g)</li>
                  <li>Ovos (2 dúzias)</li>
                  <li>Iogurte natural integral (1 L)</li>
                  <li>Hambúrguer caseiro (2 unid.)</li>
                  <li>Presunto e queijo fatiados</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Vegetais e legumes</h4>
                <ul>
                  <li>Brócolis</li>
                  <li>Couve</li>
                  <li>Abóbora</li>
                  <li>Vagem</li>
                  <li>Espinafre</li>
                  <li>Tomate e pepino</li>
                  <li>Folhas verdes (alface, rúcula)</li>
                  <li>Legumes para sopa (cenoura, chuchu, cebola)</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Carboidratos com fibra</h4>
                <ul>
                  <li>Arroz integral (1 kg)</li>
                  <li>Feijão (500 g)</li>
                  <li>Batata-doce (1 kg)</li>
                  <li>Mandioca (500 g)</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Despensa e lanches</h4>
                <ul>
                  <li>Castanhas ou nozes (200 g)</li>
                  <li>Chia (100 g)</li>
                  <li>Abacate (3 unid.)</li>
                  <li>Café em pó</li>
                  <li>Chá sem açúcar</li>
                  <li>Azeite de oliva</li>
                  <li>Fruta da estação</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ERROS COMUNS */}
          <h2 id="erros">Erros comuns de quem está começando</h2>

          <ul className="item-list">
            <li><strong>Começar direto no 16/8</strong> — pular de nenhum jejum pra 16 horas de uma vez costuma gerar fome forte e desistência na terça. Começar com 12/12 ou 14/10 e reduzir ao longo das semanas funciona melhor.</li>
            <li><strong>Compensar a fome na primeira refeição</strong> — comer rápido demais e em excesso porque "o jejum merece". O estômago enche antes de perceber, e o resto do dia vira desconforto.</li>
            <li><strong>Treinar pesado em jejum sem adaptação</strong> — quem está começando sente queda de energia. Dá pra treinar em jejum depois que o corpo se acostuma, não na primeira semana.</li>
            <li><strong>Ignorar sinais do corpo</strong> — tontura forte, dor de cabeça constante ou irritação fora do normal não são "parte do processo". São sinal de recalibrar a janela ou parar.</li>
          </ul>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre jejum intermitente</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">O que é jejum intermitente?</p>
              <p className="faq-a">
                É um padrão de alimentação que alterna períodos sem comer com uma janela em que você come normalmente. O modelo mais comum é o 16/8: 16 horas sem calorias, 8 horas de janela. Define quando comer, não o que comer — isso continua sendo a parte mais importante.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Posso tomar café durante o jejum?</p>
              <p className="faq-a">
                Café preto, chá sem açúcar e água não quebram o jejum. O problema é o que entra depois: leite, açúcar ou mel já conta como alimento. Pra manter o jejum estrito, a bebida precisa ser pura, sem adição.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que quebra o jejum, exatamente?</p>
              <p className="faq-a">
                Qualquer coisa com caloria relevante — mesmo pouca. Leite no café, suco, caldo, vitamina, um pedaço de fruta "só pra enganar a fome". O corpo reage à caloria que chega, não à intenção de quem comeu.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Jejum intermitente emagrece?</p>
              <p className="faq-a">
                Pode ajudar porque costuma reduzir o total de calorias do dia, não por um mecanismo especial. Quem mantém a mesma quantidade de comida só concentrada em menos horas não necessariamente perde peso. Resultado varia de pessoa pra pessoa — vale acompanhamento com nutricionista.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quanto tempo leva pra o corpo se adaptar ao 16/8?</p>
              <p className="faq-a">
                A maioria sente fome incômoda nos primeiros 3 a 7 dias, principalmente no horário do antigo café da manhã. Depois disso o apetite tende a se ajustar. Começar com uma janela mais larga e reduzir com o tempo facilita.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quem não deve fazer jejum intermitente?</p>
              <p className="faq-a">
                Gestantes, lactantes, pessoas com histórico de transtorno alimentar, diabéticos em uso de insulina e crianças e adolescentes em crescimento devem evitar ou só fazer com acompanhamento médico direto. Fora desses grupos, ainda vale consultar um profissional antes de começar.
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
            <p className="blog-cta-title">Jejum decidido. Cardápio da janela, também.</p>
            <p className="blog-cta-desc">
              Com o Mise, você monta o{' '}
              <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a> uma vez e a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> aparece sozinha — sem decidir de novo todo meio-dia.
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
