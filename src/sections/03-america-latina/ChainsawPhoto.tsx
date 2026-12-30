import photo from '../../assets/media/motosserra.jpg';
import s from './ChainsawPhoto.module.css';

export default function ChainsawPhoto() {
  return (
    <figure className={s.photo} data-anim="reveal">
      <img src={photo} width={768} height={512} alt="No palco da CPAC, Elon Musk, de óculos escuros, ergue uma motosserra vermelha; ao lado, Javier Milei sorri e faz sinal de positivo." />
      <figcaption>
        Elon Musk e Javier Milei com a motosserra durante a CPAC, nos Estados Unidos. Foto: Saul Loeb / AFP via Getty Images.
      </figcaption>
    </figure>
  );
}
