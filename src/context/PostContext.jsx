import { act } from 'react';
import CreateContext from './CreateContext';
import blogPostsApi from '../api/posts-ngrok';

const blogReducer = (state, action) =>{
    switch(action.type){
        case "delete_post":
            return state.filter(post => post.id !== action.payload);
        case "get_posts":
            return action.payload;
        case "edit_post":
            return state.map((post) => {
                if (post.id === action.payload.id)
                    return action.payload;
                return post;
            })
        default:
            return state;
    }
}

const addBlogPost = () => {
    return async (title, content, callback) => {
        await blogPostsApi.post('/blogposts', {title, content});

        // dispatch({type: 'add_post', payload: {title, content}});
        if(callback) callback();
    }
}

const deleteBlogPost = dispatch => {
    return async(id) => {
        await blogPostsApi.delete(`/blogposts/${id}`);
        dispatch({type: 'delete_post', payload:id});
    }
}

const editBlogPost = dispatch => {
    return async(id, title, content, callback) => {
        blogPostsApi.put(`/blogposts/${id}`, {title, content});

        dispatch({type: 'edit_post', payload: {id, title, content, callback}});
        if(callback) callback();
    }
}

const getBlogPosts = dispatch => {
    return async(callback) => {
        const blogPosts = await blogPostsApi.get('/blogposts');

        dispatch({type: 'get_posts', payload: blogPosts.data});

        if(callback) callback();
    }
}

const {Context, Provider} = CreateContext(
    blogReducer,
    {addBlogPost, deleteBlogPost, editBlogPost, getBlogPosts},
    []
);

export {Context, Provider};
