import axios from 'axios';

const API_KEY = '299d339b947315dbf7bf7f896c24b14f'; // OpenWeatherMap API Key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/';

export const getWeatherByCity = async (city) => {
  try {
    const res = await axios.get(`${BASE_URL}weather?q=${city}&appid=${API_KEY}&units=metric`);
    return res.data;
  } catch (error) {
    console.error(error);
  }
};

export const getForecastByCity = async (city) => {
  try {
    const res = await axios.get(`${BASE_URL}forecast?q=${city}&appid=${API_KEY}&units=metric`);
    return res.data;
  } catch (error) {
    console.error(error);
  }
};
