import { useState, useEffect } from "react";
import { fetchArticles } from "../apiRequests/articlesApi";
import toast from "react-hot-toast";

export const useArticles = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (query === "") return;

    const getData = async () => {
      try {
        setLoading(true);
        setError(false);
        const data = await fetchArticles(query, page);

        if (data.length === 0) {
          toast.error("No images found!");
          setLoading(false);
          return;
        }

        setImages((prevImages) => [...prevImages, ...data]);
      } catch (err) {
        setError(true);
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [page, query]);

  const changeQuery = (newQuery) => {
    if (newQuery === query) return;
    setQuery(newQuery);
    setImages([]);
    setPage(1);
  };

  const loadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  return { images, loading, error, changeQuery, loadMore, page };
};
