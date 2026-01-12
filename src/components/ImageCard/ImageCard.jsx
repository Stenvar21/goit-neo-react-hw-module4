import style from "./ImageCard.module.css";

const ImageCard = ({ image }) => {
  return (
    <div className={style.card}>
      <img
        src={image.urls.small}
        alt={image.alt_description}
        className={style.image}
      />
      <div className={style.info}>
        <p className={style.text}>
          {image.alt_description || "Image from Unsplash"}
        </p>
      </div>
    </div>
  );
};

export default ImageCard;
