// Figma: “Atlas da retórica do medo”, page 2.0.
import asset6bee33Icon from '../../assets/icons/asset-6bee33.svg';
import s from './Credits.module.css';

export default function Section08Credits() {
  return (
    <div className={s.raiz}>
      <Creditos />
    </div>
  );
}

/** Figma layer “Cabeçalho” () */
function Cabecalho() {
  return (
    <div className={s.cabecalho}>
      <div className={s.iconeGlobo}>
        <div className={s.box}>
          <div className={s.box2}>
            <img className={s.image} src={asset6bee33Icon} alt="" />
          </div>
        </div>
      </div>
      <div className={s.marca}>
        <h2 className={s.text}>
          ATLAS DA RETÓRICA DO
        </h2>
        <div className={s.destaque} data-layer="destaque">
          <p className={s.box3}>
            MEDO
          </p>
        </div>
      </div>
      <p className={s.text2}>
        O projeto busca entender a engrenagem por trás das movimentações da extrema direita nas redes sociais pela América Latina e foi produzido por estudantes dos cursos de Ciência da Computação, Design e Jornalismo da UFPE, como parte da disciplina Narrativas Inovadoras com Dados na Comunicação Digital em 2026.2.
      </p>
    </div>
  );
}

/** Figma layer “Equipe” () */
function Equipe() {
  return (
    <div className={s.equipe}>
      <div className={s.funcaoReportagem}>
        <p className={s.text3}>
          Reportagem
        </p>
        <p className={s.text4}>
          Clarice Rodrigues, Danielle Oliveira, João Matheus
        </p>
      </div>
      <div className={s.funcaoRedacao}>
        <p className={s.text3}>
          Redação
        </p>
        <p className={s.text4}>
          Clarice Rodrigues, Danielle Oliveira, João Matheus, Gabriella Medeiros
        </p>
      </div>
      <div className={s.funcaoRevisao}>
        <p className={s.text3}>
          Revisão
        </p>
        <p className={s.text4}>
          Bruno Matheus, Eduardo, Maria, Júlia, Juliana
        </p>
      </div>
      <div className={s.funcaoDesign}>
        <p className={s.text3}>
          Design
        </p>
        <p className={s.text4}>
          Wulry Gomes, Pedro Moraes
        </p>
      </div>
      <div className={s.funcaoInfografia}>
        <p className={s.text3}>
          Infografia
        </p>
        <p className={s.text4}>
          Rafael Barros, Gabriella Medeiros
        </p>
      </div>
      <div className={s.funcaoDesenvolvimento}>
        <p className={s.text3}>
          Desenvolvimento
        </p>
        <p className={s.text4}>
          Josias Netto, Flávio Araújo, Fabriely Santos, Fábio Papais, Lucas Fernandes, Samuel Leonildo, Levi Serrano
        </p>
      </div>
      <div className={s.funcaoOrientacao}>
        <p className={s.text3}>
          Orientação
        </p>
        <p className={s.text4}>
          Guilherme Ranoia, Nivan Ferreira, Rodrigo da Cunha
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Créditos” (419:331) */
function Creditos() {
  return (
    <div className={s.creditos}>
      <Cabecalho />
      <Equipe />
      <p className={s.text5}>
        Projeto Atlas da Retórica do Medo © 2026.2
      </p>
    </div>
  );
}
