import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Context } from '../context/PostContext';

const ShowPage = ({ route }) => {
    const { state } = useContext(Context);

    const id = route.params?.id; 
    const blogPost = state.find(post => post.id === id);

    if (!blogPost) {
        return (
            <View style={styles.container}>
                <Text>Post not found!</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{blogPost.title}</Text>
            <Text>{blogPost.content}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { padding: 20 },
    title: { fontSize: 20, fontWeight: 'bold' }
});

export default ShowPage;
