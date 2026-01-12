import { useState } from "react";
import toast from "react-hot-toast";

const preloadImage = (url) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = url;
    img.onload = () => resolve();
    img.onerror = () => reject();
  });
};

export const useImageModal = () => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [modalContent, setContent] = useState(null);
  const [isLoadingImage, setIsLoadingImage] = useState(false);

  const openModal = async (image) => {
    const content = {
      url: image.urls.regular,
      alt: image.alt_description,
      description:
        image.description || image.alt_description || "No description",
      author: image.user.name,
      likes: image.likes,
    };
    setContent(content);
    setIsOpen(true);
    setIsLoadingImage(true);

    try {
      await preloadImage(content.url);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load image!");
    } finally {
      setIsLoadingImage(false);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    setContent(null);
    setIsLoadingImage(false);
  };

  return { modalIsOpen, modalContent, isLoadingImage, openModal, closeModal };
};
