import axios from 'axios';

export const BASE_URL = 'https://youtube.googleapis.com/youtube/v3';
// export const BASE_URL = 'https://youtube-v31.p.rapidapi.com';

const options = {
  params: {
    maxResults: 24,
  },
}

export const fetchFromAPI = async (url) => {
  const { data } = await axios.get(`${BASE_URL}/${url}`, options);
  console.log(data)
  return data;
};

// headers: {
//   'key': "https://youtube.googleapis.com/youtube/v3/videos?key=${Api_Key}&part=snippet&chart=mostPopular&maxResults=48",
//   'X-RapidAPI-Host': 'youtube-v31.p.rapidapi.com',
// },