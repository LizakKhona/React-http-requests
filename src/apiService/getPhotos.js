import axios from "axios";

const BASE_URL = "https://pixabay.com/api/?"
const API_KEY = "57634081-9627dd141c07a4a1b9e473988";

export async function getUser(query, page = 1, perPage = 12) {
    console.log(query);
    
  try {
    const response = await axios.get(
      `${BASE_URL}q=${query}&page=${page}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=${perPage}`,
    );
               
    return response
  } catch (error) {
    console.error(error);
  }
}