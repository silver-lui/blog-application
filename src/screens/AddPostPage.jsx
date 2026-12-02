import React, {useContext} from 'react';
import { Context } from '../context/PostContext';
import PostForm from '../components/PostForm';

const AddPostPage = ({ navigation }) => {
    const {addBlogPost} = useContext(Context);

    return(
        <PostForm onSubmit={(title, content) => addBlogPost(title, content, () => {navigation.pop()})}/>
    );
}

export default AddPostPage;