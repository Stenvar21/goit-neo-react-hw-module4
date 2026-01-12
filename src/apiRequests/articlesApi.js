import axios from "axios";

axios.defaults.baseURL = "https://api.unsplash.com";

export const fetchArticles = async (topic, page) => {
  const response = await axios.get("/search/photos", {
    params: {
      query: topic,
      page: page,
      per_page: 12,
      client_id: "nOfskKAto1lQhUToffkLYuM7qPtob8lnJpY0TovAqao",
      orientation: "landscape",
    },
  });
  return response.data.results;
};
