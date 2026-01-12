import Modal from "react-modal";
import style from "./ImageModal.module.css";
import Loader from "../Loader/Loader";

Modal.setAppElement("#root");

const ImageModal = ({ isOpen, onClose, content, isLoading }) => {
  const { url, alt, description, author, likes } = content || {};
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={style.modal}
      overlayClassName={style.overlay}
      contentLabel="Image Modal"
      closeTimeoutMS={200}
    >
      <div className={style.content}>
        {isLoading ? (
          <div className={style.loader}>
            <Loader />
          </div>
        ) : (
          <img src={url} alt={alt} className={style.image} />
        )}
        {!isLoading && content && (
          <div className={style.info}>
            <p className={style.description}>{description}</p>
            <div className={style.meta}>
              <p>
                Author: <span className={style.accent}>{author}</span>
              </p>
              <p>
                Likes: <span className={style.accent}>{likes}❤️</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ImageModal;
