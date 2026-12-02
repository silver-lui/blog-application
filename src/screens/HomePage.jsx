import React, {useContext, useEffect} from 'react';
import { Button, FlatList, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
// import { AntDesign } from '@expo/vector-icons'
import {Context} from '../context/PostContext';

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 20,
        paddingHorizontal: 10,
        borderTopWidth: 1,
        borderColor: 'gray'
    },
    title: {
        fontSize: 18
    },
    icon: {
        fontSize: 24
  }
});

const HomePage = ({ navigation }) =>{
    const {state, deleteBlogPost, getBlogPosts} = useContext(Context);

    useEffect(()=>{
            getBlogPosts();

            const listener = navigation.addListener('focus', () => {
                getBlogPosts()                
            })
            

            return () => {
                listener.remove();
            };
        },
        []
    );

    return(
        <View>
            {/* <Button title="Add Post" onPress={addBlogPost(title = `new post ${state.length}`, content = 'some content')} /> */}
            <FlatList
                data={state}
                keyExtractor={blogPost => String(blogPost.id)}
                renderItem={({ item }) => {
                    return (
                        <TouchableOpacity
                        onPress={() => navigation.navigate('Show', { id: item.id })}
                        >
                            <View style={styles.row}>
                                <Text style={styles.title}>
                                    {item.title} - {item.id}
                                </Text>
                                <TouchableOpacity onPress={() => deleteBlogPost(item.id)}>
                                    <Feather style={styles.icon} name="trash" />
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                    );
                }}
            />
            </View>
    );
}

// HomePage.navigationOptions = ({ navigation }) => {
//     return{
//         headerRight: () => (
//             <TouchableOpacity onPress={() => navigation.navigate('Add')}>
//                 <AntDesign name="file-add" size={24} color="black" />
//             </TouchableOpacity>
//         ),
//     }
// }

export default HomePage;