import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';

const API_KEY = '59129982-b50a1508bd35c8f4d069b500a';


export function getImagesByQuery(query) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: "photo",
    orientation: "horizontal",
    safesearch: true,
  };

  return axios
    .get(BASE_URL, { params })
    .then((response) => response.data);
}