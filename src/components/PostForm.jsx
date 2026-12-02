import React, {useState} from 'react';
import { View, Text, Button, TextInput } from 'react-native';

const PostForm= ({ onSubmit, initialValues = {title: '', content: ''}, navigation }) => {
    const [title, setTitle] = useState(initialValues.title);
    const [content, setContent] = useState(initialValues.content);
    // const postId = navigation.getParams('id')

    return(
        <View>
            <Text>Enter Post Title:</Text>
            <TextInput value={title} onChangeText={text => setTitle(text)} />
            <Text>Enter Post Content:</Text>
            <TextInput value={content} onChangeText={text => setContent(text)}/>
            <Button title='Save Post' onPress={() => onSubmit(title, content)} />
        </View>
    );
}

export default PostForm;