import styles from "./card.module.css";
import cardSampleImage from "./card-sample.svg";

type CardProps = {
  image?: string;
  imageAlt?: string;
  title?: string;
  detail?: string;
  meta?: string;
};

const Card = ({
  image = cardSampleImage,
  imageAlt,
  title = "Card Title",
  detail = "Detail Text",
  meta = "yyyy-mm-dd",
}: CardProps) => {
  return (
    <article className={styles.article}>
      <div className={styles.thumbnail}>
        {image ? (
          <img
            src={image}
            alt={imageAlt ?? title}
            width={130}
            height={130}
          />
        ) : (
          <div className={styles.placeholder} aria-hidden="true" />
        )}
      </div>
      <div className={styles.cardInfo}>
        <h3>{title}</h3>
        <p>{detail}</p>
        <span>{meta}</span>
      </div>
    </article>
  );
};

export default Card;