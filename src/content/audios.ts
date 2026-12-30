// Interviews, from the manejo-medo repo.
import comidaNaMesa from '../assets/media/hannah-comida-na-mesa.mp3';
import variasJuventudes from '../assets/media/gustavo-varias-juventudes.mp3';
import confluencia2026 from '../assets/media/hannah-confluencia-2026.mp3';
import parlamentosJovens from '../assets/media/gustavo-parlamentos-jovens.mp3';

export interface Audio {
  src: string;
  speaker: string;
  title: string;
  /** In seconds, shown until the file has loaded. */
  length: number;
  transcript: string;
}

export const AUDIOS = {
  comidaNaMesa: {
    src: comidaNaMesa,
    speaker: 'Hannah Maruci Aflalo (USP)',
    title: "“Comida na mesa e sede de mudança”",
    length: 52.77,
    transcript:
      "“Cada eleição tem sua peculiaridade, cada contexto político tem sua peculiaridade. Mas é claro que o econômico, se tem comida na mesa, se as pessoas estão conseguindo comprar as coisas que elas querem, as coisas que elas precisam, se não tem o material, o básico, é difícil pensar nos outros, né? Ao mesmo tempo que eles não são separados, né? Então quando a gente fala “econômico e social”, essas coisas andam juntas. Então quando você tem uma economia que está com um salário mínimo desajustado, com alimentos caros, com as pessoas desempregadas, é natural que as pessoas busquem mudança. Então o que eu quero dizer é que o emocional tá sempre junto, né? A opinião do eleitorado, ela tá muito ligada à vida, à emoção. Então não dá pra gente separar essas coisas.”",
  },
  variasJuventudes: {
    src: variasJuventudes,
    speaker: 'Gustavo César de Macêdo Ribeiro (UFPA / INCT ReDem)',
    title: "“Várias juventudes e o recorte geracional”",
    length: 65.7,
    transcript:
      "“Depende de qual tipo de jovem você estiver falando, né? Assim, o jovem em geral, a gente tem várias juventudes, né? Então, os juventudes que tendem a ser mais, assim, eu acho que tem uma interação aí, por exemplo, com classes sociais, né? Por exemplo, então, juventudes mais de classe média, né? Tendem a ter uma série de acessos a determinados bens culturais, por um lado, e inserção em determinados grupos, né? Que, talvez, demandem um certo alinhamento aí a visões mais economicamente liberais ou algo nesse sentido. Enquanto jovens, as classes trabalhadoras têm outras inclinações ideológicas. Mas, assim, eu acho que, principalmente aí na questão da polarização é que a gente tem visto cada vez mais ela acontecendo de forma assimétrica no Brasil em termos ideológicos, ou seja, a direita vai se tornando cada vez mais radicalizada, enquanto a esquerda, embora se mantenha com certos níveis de adesão, não tem um certo radicalismo tão grande quanto tem ocorrido na direita. Isso é um achado da literatura, né? Polarização assimétrica no Brasil, do ponto de vista ideológico. E, do ponto de vista, se tem falado afetivo, ou seja, um grupo contra o outro, ou seja, um grupo pensando enquanto identidade em relação ao outro.”",
  },
  confluencia2026: {
    src: confluencia2026,
    speaker: 'Hannah Maruci Aflalo (USP)',
    title: "“A confluência de 2026: nativos digitais, IA e câmaras de eco”",
    length: 63.19,
    transcript:
      "“E aí, claro, que com isso vem inúmeros outros desafios, que são as fake news, que são os deepfakes, que é a questão da câmara de eco também, que é um fenômeno das redes sociais, que faz com que a gente fique recebendo sempre aquilo que confirma nossas opiniões. Então aumenta a polarização, aumenta o ódio, e isso conversa muito com os cenários que a gente tem visto. Então, se a gente vê pessoas brigando na rua, enfim, por causa de política, e aí eu acho que é importante falar que o extremismo não é dos dois lados. A gente sabe que a extrema-direita, que age com violência, que tem esse tipo de atitude que a gente não vê do lado da esquerda. Então acho que isso é importante colocar também, porque às vezes a gente fala polarização como se tivesse uma igualdade entre os dois polos, mas não, a gente tem um polo que questiona a democracia, que ameaça a democracia, que usa do discurso de ódio, e que a gente não vê isso acontecendo no outro.”",
  },
  parlamentosJovens: {
    src: parlamentosJovens,
    speaker: 'Gustavo César de Macêdo Ribeiro (UFPA / INCT ReDem)',
    title: "“Parlamentos Jovens como antídoto ao sentimento antissistema”",
    length: 42.5,
    transcript:
      "“Quando você é jovem, por exemplo, tem uns artigos que o Mario Fuks, o que ele viu foi o seguinte: por exemplo, quando um jovem participava de certas experiências, por exemplo, parlamento jovens, né? Ele viu que há uma saída desses parlamentos jovens, ou seja, quando jovens saem dos parlamentos jovens ele tem uma mudança de visão em relação à democracia, às instituições política. Sai com mais confiança. Mas assim vendo do ponto de vista da população jovem essa questão da participação política é um fator determinante. Os jovens que participam mais tendem a ter mais confiança nas instituições democráticas.”",
  },
} satisfies Record<string, Audio>;
