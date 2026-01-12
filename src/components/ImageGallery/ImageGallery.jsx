import ImageCard from "../ImageCard/ImageCard";
import style from "./ImageGallery.module.css";

const ImageGallery = ({ items, myRef, onImageClick }) => {
  return (
    <ul ref={myRef} className={style.gallery}>
      {items.map((item, index) => (
        <li key={`${item.id}-${index}`} className={style.item}>
          <div onClick={() => onImageClick(item)}>
            <ImageCard image={item} />
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ImageGallery;
