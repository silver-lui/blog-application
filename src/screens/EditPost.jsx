import React, {useState, useContext} from 'react';
import { View, Text, Button, TextInput, StyleSheet } from 'react-native';
import { Context } from '../context/PostContext';
import PostForm from '../components/PostForm';

const EditPost= ({ navigation, route }) => {
    const postId = route.params?.id;
    const { state, editBlogPost } = useContext(Context);

    const post = state.find(
        post => post.id === postId
    );
    

    return(
        <PostForm onSubmit={(title, content) => editBlogPost(postId, title, content, () => navigation.pop())} initialValues={{title: post.title, content: post.content}} />
    );
}

export default EditPost;