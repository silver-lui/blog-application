import axios from 'axios';

const blogPostsApi = axios.create({
    baseURL: 'https://routine-liability-angled.ngrok-free.dev/'
})

export default blogPostsApi;