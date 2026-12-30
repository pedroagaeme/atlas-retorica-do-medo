// Figma: “Atlas da retórica do medo”, page 2.0.
import bandeira1e3cd5Icon from '../../assets/icons/bandeira-1e3cd5.svg';
import bandeiraC9548dIcon from '../../assets/icons/bandeira-c9548d.svg';
import bandeiraEb0a06Icon from '../../assets/icons/bandeira-eb0a06.svg';
import foto3d6ae1Icon from '../../assets/icons/foto-3d6ae1.svg';
import Arrive from '../../map/Arrive';
import ChainsawPhoto from './ChainsawPhoto';
import AudioMessage from '../../ui/AudioMessage';
import { AUDIOS } from '../../content/audios';
import s from './Mobile.module.css';

export default function Section03Mobile() {
  return (
    <div className={s.n03Secao3PaginaInteiraDev}>
      <div className={s.mapaAmericaLatinaEstadoDaAnimacaoT47s} data-map-stop="latin-america" />
      <Arrive>
        <LeituraSecao3 />
      </Arrive>
      <div className={s.mapaArgentinaEstadoDaAnimacaoT19s} data-map-stop="argentina" />
      <Arrive>
        <LeituraArgentina />
      </Arrive>
      <div className={s.mapaElSalvadorEstadoDaAnimacaoT404s} data-map-stop="el-salvador" />
      <Arrive>
        <LeituraElSalvador />
      </Arrive>
      <div className={s.mapaEstadosUnidosEstadoDaAnimacaoT5995s} data-map-stop="usa" />
      <Arrive last>
        <LeituraEstadosUnidos />
      </Arrive>
    </div>
  );
}

/** Figma layer “Card · Hungria” (389:2247) */
function CardHungria() {
  return (
    <div className={s.cardHungria} data-anim="reveal">
      <div className={s.cabecalho}>
        <div className={s.bandeira}>
          <div className={s.box40} />
          <div className={s.box41} />
          <div className={s.box42} />
        </div>
        <div className={s.pais}>
          <p className={s.text7}>
            Hungria
          </p>
          <p className={s.text8}>
            Viktor Orbán
          </p>
        </div>
      </div>
      <div className={s.medoCriseCentral}>
        <p className={s.text9}>
          MEDO / CRISE CENTRAL
        </p>
        <p className={s.text10}>
          Perda de soberania e identidade cultural
        </p>
      </div>
      <div className={s.inimigoFabricado}>
        <p className={s.text9}>
          INIMIGO FABRICADO
        </p>
        <p className={s.text10}>
          Imigrantes, União Europeia, George Soros
        </p>
      </div>
      <div className={s.esteticaPrincipal}>
        <p className={s.text9}>
          ESTÉTICA PRINCIPAL
        </p>
        <p className={s.text10}>
          Propaganda estatal massiva e “consultas nacionais”
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Card · Argentina” (389:2265) */
function CardArgentina() {
  return (
    <div className={s.cardArgentina} data-anim="reveal">
      <div className={s.cabecalho}>
        <div className={s.bandeira2}>
          <img className={s.image} src={bandeira1e3cd5Icon} alt="" />
        </div>
        <div className={s.pais}>
          <p className={s.text7}>
            Argentina
          </p>
          <p className={s.text8}>
            Javier Milei
          </p>
        </div>
      </div>
      <div className={s.medoCriseCentral}>
        <p className={s.text9}>
          MEDO / CRISE CENTRAL
        </p>
        <p className={s.text10}>
          Hiperinflação e empobrecimento crônico
        </p>
      </div>
      <div className={s.inimigoFabricado}>
        <p className={s.text9}>
          INIMIGO FABRICADO
        </p>
        <p className={s.text10}>
          A “casta política” e o Estado
        </p>
      </div>
      <div className={s.esteticaPrincipal}>
        <p className={s.text9}>
          ESTÉTICA PRINCIPAL
        </p>
        <p className={s.text10}>
          Motosserra, cortes agressivos de TV e TikTok
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Card · El Salvador” (389:2284) */
function CardElSalvador() {
  return (
    <div className={s.cardElSalvador} data-anim="reveal">
      <div className={s.cabecalho}>
        <div className={s.bandeira2}>
          <img className={s.image} src={bandeiraC9548dIcon} alt="" />
        </div>
        <div className={s.pais}>
          <p className={s.text7}>
            El Salvador
          </p>
          <p className={s.text8}>
            Nayib Bukele
          </p>
        </div>
      </div>
      <div className={s.medoCriseCentral}>
        <p className={s.text9}>
          MEDO / CRISE CENTRAL
        </p>
        <p className={s.text10}>
          Violência extrema das gangues (maras)
        </p>
      </div>
      <div className={s.inimigoFabricado}>
        <p className={s.text9}>
          INIMIGO FABRICADO
        </p>
        <p className={s.text10}>
          “Terroristas” e ONGs de direitos humanos
        </p>
      </div>
      <div className={s.esteticaPrincipal}>
        <p className={s.text9}>
          ESTÉTICA PRINCIPAL
        </p>
        <p className={s.text10}>
          Vídeos cinematográficos do CECOT e perfil “CEO pop”
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Card · Brasil” (389:2303) */
function CardBrasil() {
  return (
    <div className={s.cardBrasil} data-anim="reveal">
      <div className={s.cabecalho}>
        <div className={s.bandeira2}>
          <img className={s.image} src={bandeiraEb0a06Icon} alt="" />
        </div>
        <div className={s.pais}>
          <p className={s.text7}>
            Brasil
          </p>
          <p className={s.text8}>
            Bolsonarismo / Nova direita
          </p>
        </div>
      </div>
      <div className={s.medoCriseCentral}>
        <p className={s.text9}>
          MEDO / CRISE CENTRAL
        </p>
        <p className={s.text10}>
          Insegurança, valores familiares e frustração social
        </p>
      </div>
      <div className={s.inimigoFabricado}>
        <p className={s.text9}>
          INIMIGO FABRICADO
        </p>
        <p className={s.text10}>
          “Agenda woke”, feminismo, imprensa e Judiciário
        </p>
      </div>
      <div className={s.esteticaPrincipal}>
        <p className={s.text9}>
          ESTÉTICA PRINCIPAL
        </p>
        <p className={s.text10}>
          Memes irônicos, machosfera, Reels e anúncios pagos
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Texto” (389:2229) */
function Texto() {
  return (
    <div className={s.texto} data-layer="texto">
      <h1 className={s.box}>
        América Latina: três caminhos para o medo
      </h1>
      <p className={s.text}>
        Na América Latina, esse repertório não foi copiado de forma mecânica. Ele se adaptou a crises locais distintas — e produziu projetos politicamente diferentes entre si. Enquanto Orbán construiu um Estado forte e conservador a partir de dentro das instituições, na Argentina o combustível foi o colapso econômico e o discurso ultraliberal anti-Estado; em El Salvador, a emergência da segurança pública; no Brasil, a combinação de pânico moral, redes religiosas e guerra cultural.
      </p>
      <p className={s.text}>
        Essa combinação entre crise material e apelo emocional ajuda a explicar por que discursos de ruptura ganham tração. “Quando você tem uma economia com salário mínimo desajustado, alimentos caros e desemprego, é natural que as pessoas busquem mudança. E nesses momentos ganham força candidatos que trazem um discurso de mudança, ainda que o ‘como’ não seja tão claro”, afirma Hannah Maruci. Segundo a pesquisadora, o econômico e o emocional não operam em campos separados: quando falta o básico, abre-se espaço para propostas radicais que prometem respostas rápidas.
      </p>
      <AudioMessage audio={AUDIOS.comidaNaMesa} />
      <CardHungria />
      <CardArgentina />
      <CardElSalvador />
      <CardBrasil />
    </div>
  );
}

/** Figma layer “Leitura · Seção 3” (389:2228) */
function LeituraSecao3() {
  return (
    <div className={s.leituraSecao3} data-layer="leitura-secao-3">
      <Texto />
    </div>
  );
}

/** Figma layer “Perfil · Milei (expandido)” (389:4336) */
function PerfilMileiExpandido() {
  return (
    <div className={s.perfilMileiExpandido} data-anim="reveal" data-layer="perfil-milei-expandido">
      <div className={s.cabecalho2}>
        <div className={s.foto}>
          <img className={s.image} src={foto3d6ae1Icon} alt="" />
        </div>
        <div className={s.identidade}>
          <h2 className={s.box43}>
            Javier Milei
          </h2>
          <p className={s.text11}>
            Presidente da Argentina
          </p>
        </div>
        <div className={s.bandeiraJavierMilei}>
          <img className={s.image} src={bandeira1e3cd5Icon} alt="" />
        </div>
      </div>
      <p className={s.text12}>
        Eleito em dezembro de 2023, com 55,69% dos votos no segundo turno.
      </p>
    </div>
  );
}

/** Figma layer “Gráfico · ARGENTINA, 2023” (413:1810) */
function GraficoArgentina2023() {
  return (
    <div className={s.graficoArgentina2023} data-anim="reveal">
      <p className={s.text13}>
        ARGENTINA, 2023
      </p>
      <div className={s.barras}>
        <div className={s.linha1}>
          <div className={s.rotulo} data-layer="rotulo">
            <p className={s.text14}>
              Inflação acumulada em 12 meses (out.)
            </p>
            <p className={s.text15}>
              142,7%
            </p>
          </div>
          <div className={s.trilho} data-layer="trilho">
            <div className={s.valor} data-anim="grow" />
          </div>
        </div>
        <div className={s.linha2}>
          <div className={s.rotulo} data-layer="rotulo">
            <p className={s.text14}>
              Votos de Milei no 2º turno
            </p>
            <p className={s.text15}>
              55,69%
            </p>
          </div>
          <div className={s.trilho} data-layer="trilho">
            <div className={s.valor2} data-anim="grow" />
          </div>
        </div>
        <div className={s.linha3}>
          <div className={s.rotulo} data-layer="rotulo">
            <p className={s.text14}>
              Pobreza (1º semestre)
            </p>
            <p className={s.text15}>
              40,1%
            </p>
          </div>
          <div className={s.trilho} data-layer="trilho">
            <div className={s.valor3} data-anim="grow" />
          </div>
        </div>
      </div>
      <p className={s.text16}>
        Fonte: INDEC; resultado do 2º turno
      </p>
    </div>
  );
}

/** Figma layer “Gráfico · INTENÇÃO DE VOTO ENTRE ARGENTINOS DE 16 A 24 ANOS” (413:3364) */
function GraficoIntencaoDeVotoEntreArgentinosDe16() {
  return (
    <div className={s.graficoIntencaoDeVotoEntreArgentinosDe16} data-anim="reveal">
      <p className={s.text13}>
        INTENÇÃO DE VOTO ENTRE ARGENTINOS DE 16 A 24 ANOS
      </p>
      <div className={s.trilho2} data-layer="trilho">
        <div className={s.valor4} data-anim="grow" />
      </div>
      <div className={s.legenda}>
        <p className={s.text17}>
          Milei · 61%
        </p>
        <p className={s.text18}>
          Demais · 39%
        </p>
      </div>
      <p className={s.text16}>
        Fonte: AtlasIntel, véspera do 2º turno (2023)
      </p>
    </div>
  );
}

/** Figma layer “Texto” (389:4358) */
function Texto2() {
  return (
    <div className={s.texto} data-layer="texto">
      <h2 className={s.box}>
        Argentina: a estética da ruptura
      </h2>
      <p className={s.text}>
        Na Argentina, o ponto de partida não foi uma maioria parlamentar capaz de reformular a Constituição, mas uma crise econômica prolongada e o desgaste dos partidos tradicionais. Javier Milei chegou à Presidência em dezembro de 2023, depois de vencer o segundo turno com 55,69% dos votos, derrotando o então ministro da Economia, Sergio Massa. Sua vitória não pode ser compreendida apenas como uma guinada ideológica: em outubro daquele ano, a inflação acumulada em 12 meses havia alcançado 142,7%, enquanto a pobreza atingia 40,1% da população no primeiro semestre, segundo o Instituto Nacional de Estatística e Censos (INDEC).
      </p>
      <GraficoArgentina2023 />
      <p className={s.text}>
        A política argentina é marcada por forte alternância e instabilidade — de sucessivos governos peronistas (movimento fundado por Juan Domingo Perón na década de 1940, que combinou pautas trabalhistas e intervenção estatal com correntes ideológicas diversas) a experiências liberais e conservadoras, passando pela ditadura militar (1976–1983) e, já na democracia, pelo governo de centro-direita de Mauricio Macri (2015–2019). Em 2023, o desgaste do peronismo diante da crise abriu espaço para um personagem que prometia desmontar o sistema inteiro.
      </p>
      <p className={s.text}>
        A trajetória pública de Milei começou nos programas de televisão, mais distante das redes sociais. Desde meados da década de 2010, ganhou notoriedade como economista de opiniões contundentes e confrontos frequentes em debates. A televisão oferecia a audiência inicial; as plataformas digitais prolongavam a vida desses momentos, transformando entrevistas em vídeos curtos e memes. Na campanha, prometeu cortar drasticamente os gastos públicos, eliminar o Banco Central e dolarizar a economia, condensando uma crise complexa em um único culpado: a “casta política”.
      </p>
      <p className={s.text}>
        A motosserra empunhada em eventos públicos tornou-se a síntese visual dessa proposta de ruptura, construída para circular nas telas dos celulares. Em plataformas como TikTok, Instagram e YouTube, a linguagem direta, o humor ácido e a facilidade de compartilhar recortes curtos aproximaram o candidato de eleitores jovens sem vínculos consolidados com os partidos tradicionais.
      </p>
      <p className={s.text}>
        Os números da reta final da campanha de 2023 confirmaram o peso desse eleitorado. Um levantamento do instituto AtlasIntel divulgado às vésperas do segundo turno apontou que Javier Milei concentrava 61% das intenções de voto entre os argentinos de 16 a 24 anos, tornando a juventude um dos principais pilares de sua chegada à Casa Rosada. Esse alcance não se apoiou apenas nos perfis oficiais do candidato: estudos sobre sua comunicação no TikTok — como os conduzidos pelas pesquisadoras Andrea Ariza, Valeria March e Sofía Torres (CONICET/UBA, 2023) e por Hugo Guerrero-Sierra, César Niño e Jaime Wilches-Tinjacá (Análisis Político, 2024) — mostram que a campanha se beneficiou de uma rede descentralizada de contas voluntárias de apoio e militância digital libertária (como @elpelucamilei e @mileination).
      </p>
      <GraficoIntencaoDeVotoEntreArgentinosDe16 />
      <p className={s.text}>
        Esses perfis funcionavam como multiplicadores permanentes, recortando falas exaltadas, transformando adversários em memes e convertendo o debate econômico em entretenimento rápido. O resultado foi uma adesão ancorada menos em doutrina ideológica rígida e mais na frustração material e na promessa de ruptura imediata — uma relação que, como indicam pesquisas posteriores de aprovação em 2026 (AtlasIntel e Zuban Córdoba), mostra-se volátil e sujeita a forte desgaste quando a melhora cotidiana não se confirma.
      </p>
    </div>
  );
}

/** Figma layer “Leitura · Argentina” (389:4335) */
function LeituraArgentina() {
  return (
    <div className={s.leituraArgentina} data-layer="leitura-argentina">
      <PerfilMileiExpandido />
      <Texto2 />
    </div>
  );
}

/** Figma layer “Perfil · Bukele (expandido)” (389:6373) */
function PerfilBukeleExpandido() {
  return (
    <div className={s.perfilBukeleExpandido} data-anim="reveal" data-layer="perfil-bukele-expandido">
      <div className={s.cabecalho2}>
        <div className={s.foto}>
          <img className={s.image} src={foto3d6ae1Icon} alt="" />
        </div>
        <div className={s.identidade}>
          <h2 className={s.box43}>
            Nayib Bukele
          </h2>
          <p className={s.text11}>
            Presidente de El Salvador
          </p>
        </div>
        <div className={s.bandeiraNayibBukele}>
          <img className={s.image} src={bandeiraC9548dIcon} alt="" />
        </div>
      </div>
      <p className={s.text12}>
        Eleito em 2019 e reeleito em fevereiro de 2024, com 84,65% dos votos.
      </p>
    </div>
  );
}

/** Figma layer “Gráfico · REELEIÇÃO DE BUKELE · FEV./2024” (413:4765) */
function GraficoReeleicaoDeBukeleFev2024() {
  return (
    <div className={s.graficoReeleicaoDeBukeleFev2024} data-anim="reveal">
      <p className={s.text13}>
        REELEIÇÃO DE BUKELE · FEV./2024
      </p>
      <div className={s.trilho2} data-layer="trilho">
        <div className={s.valor5} data-anim="grow" />
      </div>
      <div className={s.legenda}>
        <p className={s.text17}>
          Bukele · 84,65%
        </p>
        <p className={s.text18}>
          Demais · 15,35%
        </p>
      </div>
      <p className={s.text16}>
        Fonte: resultado oficial
      </p>
    </div>
  );
}

/** Figma layer “Gráfico · HOMICÍDIOS POR 100 MIL HABITANTES” (413:6185) */
function GraficoHomicidiosPor100MilHabitantes() {
  return (
    <div className={s.graficoHomicidiosPor100MilHabitantes} data-anim="reveal">
      <p className={s.text13}>
        HOMICÍDIOS POR 100 MIL HABITANTES
      </p>
      <div className={s.colunas}>
        <div className={s.coluna1}>
          <p className={s.text19}>
            100+
          </p>
          <div className={s.area} data-layer="area">
            <div className={s.valor6} data-anim="rise" />
          </div>
          <p className={s.text20}>
            2015
          </p>
          <p className={s.text21}>
            um dos países mais violentos do mundo
          </p>
        </div>
        <div className={s.coluna2}>
          <p className={s.text19}>
            2,4
          </p>
          <div className={s.area2} data-layer="area">
            <div className={s.valor7} data-anim="rise" />
          </div>
          <p className={s.text20}>
            Hoje
          </p>
          <p className={s.text21}>
            dado oficial do governo
          </p>
        </div>
      </div>
      <p className={s.text16}>
        Fonte: governo de El Salvador (dado oficial)
      </p>
    </div>
  );
}

/** Figma layer “Gráfico · O REGIME DE EXCEÇÃO EM NÚMEROS” (413:7637) */
function GraficoORegimeDeExcecaoEmNumeros() {
  return (
    <div className={s.graficoORegimeDeExcecaoEmNumeros} data-anim="reveal">
      <p className={s.text22}>
        O REGIME DE EXCEÇÃO EM NÚMEROS
      </p>
      <div className={s.numeros}>
        <div className={s.numero1} data-anim="item">
          <p className={s.text23}>
            30 dias
          </p>
          <p className={s.text24}>
            duração prevista, prorrogada por anos
          </p>
        </div>
        <div className={s.numero2} data-anim="item">
          <p className={s.text23}>
            40 mil
          </p>
          <p className={s.text24}>
            vagas no CECOT
          </p>
        </div>
        <div className={s.numero3} data-anim="item">
          <p className={s.text23}>
            1.000+
          </p>
          <p className={s.text24}>
            crianças e adolescentes presos
          </p>
        </div>
      </div>
      <p className={s.text25}>
        Fonte: Decreto nº 333; Anistia Internacional, HRW e CIDH
      </p>
    </div>
  );
}

/** Figma layer “Box de contraste · El Salvador” (389:6402) */
function BoxDeContrasteElSalvador() {
  return (
    <div className={s.boxDeContrasteElSalvador} data-anim="reveal">
      <p className={s.text26}>
        DOIS LADOS DOS NÚMEROS
      </p>
      <div className={s.numero24}>
        <p className={s.text27}>
          2,4
        </p>
        <p className={s.text28}>
          homicídios por 100 mil hab. (governo)
        </p>
      </div>
      <div className={s.vs}>
        <div className={s.box46} />
        <p className={s.text29}>
          vs.
        </p>
        <div className={s.box46} />
      </div>
      <div className={s.numero87Mil}>
        <p className={s.text27}>
          +87 mil
        </p>
        <p className={s.text28}>
          detidos sob o regime de exceção até 2025
        </p>
      </div>
      <div className={s.numero367}>
        <p className={s.text27}>
          367
        </p>
        <p className={s.text28}>
          mortes sob custódia até jul/2025 (Cristosal)
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Texto” (389:6395) */
function Texto3() {
  return (
    <div className={s.texto} data-layer="texto">
      <h2 className={s.box}>
        El Salvador: o populismo digital da segurança
      </h2>
      <p className={s.text}>
        Se na Argentina o gatilho foi a inflação, em El Salvador o grande catalisador foi o medo cotidiano da violência. Eleito pela primeira vez em 2019 e reeleito em fevereiro de 2024 com 84,65% dos votos, Nayib Bukele construiu um dos modelos de comunicação política mais bem-sucedidos da América Latina ao transformar o combate às gangues — as maras — em espetáculo digital permanente.
      </p>
      <GraficoReeleicaoDeBukeleFev2024 />
      <p className={s.text}>
        O ponto de partida era uma crise real. Em 2015, El Salvador ultrapassou a marca de 100 homicídios por 100 mil habitantes, figurando entre os países mais violentos do mundo. Embora a queda da violência letal tenha começado antes de sua gestão, Bukele consolidou sua narrativa em março de 2022, quando a Assembleia Legislativa aprovou o Decreto nº 333 e instaurou um regime de exceção. A medida, originalmente prevista para durar 30 dias, suspendeu garantias constitucionais — como a necessidade de ordem judicial para prisões — e foi sucessivamente prorrogada por anos.
      </p>
      <p className={s.text}>
        Os números de segurança deram lastro à popularidade do presidente: segundo dados oficiais do governo, a taxa de homicídios despencou para 2,4 por 100 mil habitantes. O custo institucional e humano, porém, cresceu na mesma proporção. Em um país de cerca de 6,3 milhões de habitantes, mais de 87 mil pessoas foram detidas sob o regime de exceção até 2025, colocando El Salvador no topo do ranking mundial de encarceramento. Relatórios da organização salvadorenha Cristosal confirmaram 367 mortes sob custódia estatal até julho de 2025, enquanto a Anistia Internacional, a Human Rights Watch e a Comissão Interamericana de Direitos Humanos (CIDH) documentaram prisões arbitrárias — incluindo mais de mil crianças e adolescentes —, isolamento prolongado sem acesso a advogados e denúncias de tortura.
      </p>
      <GraficoHomicidiosPor100MilHabitantes />
      <p className={s.text}>
        O que diferencia Bukele de líderes autoritários tradicionais é a embalagem. Ex-publicitário, ele não esconde o aparato punitivo: transforma-o em peça de entretenimento para redes sociais, e o símbolo máximo dessa estratégia é o Centro de Confinamento do Terrorismo (CECOT), a megacadeia inaugurada em 2023 com capacidade para 40 mil detentos. As transferências de milhares de presos — de cabeça raspada, sem camisa e algemados em fileiras sincronizadas — são gravadas com drones, edição cinematográfica e trilha sonora de impacto, pensadas para viralizar no TikTok e no X.
      </p>
      <GraficoORegimeDeExcecaoEmNumeros />
      <p className={s.text}>
        Nessas plataformas, Bukele adota a postura de um influenciador pop: usa boné para trás, responde a críticos com ironia e publica vídeos curtos — frequentemente legendados em inglês — atacando organismos internacionais de direitos humanos. A fórmula encontrou eco imediato fora das fronteiras salvadorenhas. Ao simplificar um problema complexo em uma oposição visual entre “ordem imediata” e “elites que defendem bandidos”, o modelo Bukele tornou-se referência estética e política para a direita e para parcelas da Geração Z em toda a América Latina — inclusive no Brasil, onde a insegurança pública ocupa o centro do debate eleitoral.
      </p>
      <BoxDeContrasteElSalvador />
    </div>
  );
}

/** Figma layer “Leitura · El Salvador” (389:6372) */
function LeituraElSalvador() {
  return (
    <div className={s.leituraElSalvador} data-layer="leitura-el-salvador">
      <PerfilBukeleExpandido />
      <Texto3 />
    </div>
  );
}

/** Figma layer “Cabeçalho” (389:8425) */
function Cabecalho() {
  return (
    <div className={s.cabecalho2}>
      <div className={s.foto}>
        <img className={s.image} src={foto3d6ae1Icon} alt="" />
      </div>
      <div className={s.identidade}>
        <h2 className={s.box43}>
          Donald Trump
        </h2>
        <p className={s.text11}>
          47º presidente dos Estados Unidos
        </p>
      </div>
      <div className={s.bandeiraDonaldTrump}>
        <div className={s.box47} />
        <div className={s.box48} />
        <div className={s.box49} />
        <div className={s.box50} />
        <div className={s.box51} />
        <div className={s.box52} />
        <div className={s.box53} />
        <div className={s.box54} />
      </div>
    </div>
  );
}

/** Figma layer “Perfil · Trump (expandido)” (389:8424) */
function PerfilTrumpExpandido() {
  return (
    <div className={s.perfilTrumpExpandido} data-anim="reveal" data-layer="perfil-trump-expandido">
      <Cabecalho />
      <p className={s.text12}>
        Enfrenta forte desgaste doméstico, com rejeição que chegou a 65%.
      </p>
    </div>
  );
}

/** Figma layer “Gráfico · O 47º PRESIDENTE EM NÚMEROS” (413:7782) */
function GraficoO47PresidenteEmNumeros() {
  return (
    <div className={s.graficoO47PresidenteEmNumeros} data-anim="reveal">
      <p className={s.text13}>
        O 47º PRESIDENTE EM NÚMEROS
      </p>
      <div className={s.trilho2} data-layer="trilho">
        <div className={s.valor8} data-anim="grow" />
      </div>
      <div className={s.legenda}>
        <p className={s.text17}>
          Rejeição · 65%
        </p>
        <p className={s.text18}>
          ​
        </p>
      </div>
      <div className={s.numeros2}>
        <div className={s.numero1} data-anim="item">
          <p className={s.text30}>
            US$ 48,3 bi
          </p>
          <p className={s.text24}>
            gastos na Guerra do Irã até nov./2026
          </p>
        </div>
        <div className={s.numero2} data-anim="item">
          <p className={s.text30}>
            US$ 917 mi
          </p>
          <p className={s.text24}>
            pacote para segurança externa
          </p>
        </div>
      </div>
      <p className={s.text16}>
        Fonte: Deutsche Welle; Departamento de Estado
      </p>
    </div>
  );
}

/** Figma layer “Texto” (389:8450) */
function Texto4() {
  return (
    <div className={s.texto} data-layer="texto">
      <h2 className={s.box}>
        A influência norte-americana: financiamento, plataformas e guerra cultural
      </h2>
      <p className={s.text}>
        Em Washington, D.C., um transeunte pode descer pelas ruas 15th e 16th St NW a partir do Hotel Le Méridien — onde Flávio Bolsonaro hospedou-se cerca de três dias após a vitória de Luiz Inácio Lula da Silva, sendo localizado por meio de uma transmissão no YouTube —, cruzar a Lafayette Square, palco de protestos recentes contra a administração Trump, e contornar a Casa Branca até chegar ao Edifício Harry S. Truman. É ali que funciona a sede do Departamento de Estado norte-americano, comandado por Marco Rubio, responsável por conduzir a postura internacional do país.
      </p>
      <p className={s.text}>
        Embora o 47º presidente dos Estados Unidos enfrente forte desgaste doméstico — com rejeição que chegou a 65% — e concentre gastos bilionários em conflitos externos, como a Guerra do Irã, que ultrapassou US$ 48,3 bilhões até novembro de 2026 segundo a Deutsche Welle, a América Latina ocupou espaço estratégico em sua agenda. Parte de um pacote de US$ 917 milhões para segurança externa foi direcionada para apoiar projetos ligados a grupos conservadores e de extrema direita abaixo do Istmo do Panamá.
      </p>
      <GraficoO47PresidenteEmNumeros />
      <p className={s.text}>
        Alimentadas por esse fundo — originalmente voltado a despesas relacionadas aos direitos humanos —, publicações difamatórias contra a atuação, a eficácia e a integridade do Supremo Tribunal Federal (STF) circularam durante o período que antecedeu as eleições presidenciais no Brasil. Segundo o jornal britânico The Guardian, o impulsionamento financeiro dessas postagens integrou o projeto “Countering Lawfare and Censorship in Brazil” (“Combatendo a guerra jurídica e a censura no Brasil”), parte de uma rede maior do Departamento de Estado para incentivar pautas conservadoras no exterior, como o anticomunismo e o combate à chamada “ideologia de gênero”. Em paralelo, Washington repassou recursos do programa de Financiamento Militar Estrangeiro (FMF) a Peru, Equador e Colômbia — governados por lideranças próximas aos EUA, como Keiko Fujimori, Daniel Noboa e Abelardo de la Espriella — para ampliar “parcerias de segurança” e reduzir a influência de adversários na região, segundo o G1. Os três países integram o Escudo das Américas, coalizão militar justificada pelo discurso de combate ao narcotráfico.
      </p>
      <p className={s.text}>
        Mas a atuação norte-americana não se restringe ao financiamento estatal ou à diplomacia; ela se apoia na própria arquitetura das redes sociais. Desde que foi suspenso do antigo Twitter após a invasão do Capitólio, em 6 de janeiro de 2021 — decisão que o então CEO Jack Dorsey justificou ao jornal Independent pelo risco de que discursos online de figuras de autoridade desencadeassem ataques offline —, Donald Trump consolidou o Truth Social como seu principal canal de comunicação. Mesmo após retornar ao X, hoje chefiado por Elon Musk, aliado assumido da direita norte-americana, é no Truth Social que o presidente mantém sua base prioritária e difunde montagens que reforçam uma posição de subalternidade da América Latina, como imagens retratando a Venezuela como o “51º estado americano”, em sintonia com declarações de que usaria o poderio militar americano para garantir “interesses nacionais vitais” na região (BBC News Brasil).
      </p>
      <ChainsawPhoto />
      <p className={s.text}>
        Entre o financiamento direto do Departamento de Estado, a diplomacia de segurança e o controle sobre as plataformas onde o debate público acontece, os Estados Unidos operam como o principal laboratório dessa rede transnacional. O que circula nos celulares da América Latina — da estética de confronto do movimento MAGA ao ataque genérico à “agenda woke” — não é apenas importação espontânea de tendências: é um repertório sustentado por infraestrutura política, dinheiro e arquitetura digital. Entender como essa engrenagem se traduz em vídeos de 15 segundos, memes irônicos e códigos ocultos é o próximo passo para enxergar como o medo chega, de fato, à tela dos jovens.
      </p>
    </div>
  );
}

/** Figma layer “Leitura · Estados Unidos” (389:8423) */
function LeituraEstadosUnidos() {
  return (
    <div className={s.leituraEstadosUnidos} data-layer="leitura-estados-unidos">
      <PerfilTrumpExpandido />
      <Texto4 />
    </div>
  );
}
