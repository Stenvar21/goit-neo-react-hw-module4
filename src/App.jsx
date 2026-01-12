import { useEffect, useRef } from "react";
import SearchBar from "./components/SearchBar/SearchBar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./components/ImageModal/ImageModal";
import { Toaster } from "react-hot-toast";

import { useArticles } from "./hooks/useArticles";
import { useImageModal } from "./hooks/useImageModal";

function App() {
  const { images, loading, error, changeQuery, loadMore, page } = useArticles();
  const { modalIsOpen, modalContent, isLoadingImage, openModal, closeModal } =
    useImageModal();

  const galleryRef = useRef();

  useEffect(() => {
    if (page === 1) return;
    window.scrollBy({ left: 0, top: 800, behavior: "smooth" });
  }, [images, page]);

  return (
    <div>
      <Toaster position="top-right" />
      <SearchBar onSubmit={changeQuery} />

      {error && <ErrorMessage />}

      {images.length > 0 && (
        <ImageGallery
          items={images}
          onImageClick={openModal}
          myRef={galleryRef}
        />
      )}

      {loading && <Loader />}

      {images.length > 0 && !loading && <LoadMoreBtn onClick={loadMore} />}

      {modalIsOpen && modalContent && (
        <ImageModal
          isOpen={modalIsOpen}
          onClose={closeModal}
          content={modalContent}
          isLoading={isLoadingImage}
        />
      )}
    </div>
  );
}

export default App;
