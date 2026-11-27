import React, {useState} from 'react';
import {datasource} from './Data';
import {Picker} from '@react-native-picker/picker';
import {View, Text, Button, TextInput, StyleSheet, TouchableOpacity} from 'react-native';

const Add = ({navigation}) => {

    const [name, setName] = useState('');
    const [card, setCard] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('Survivors');

    return (
        <View style={styles.container}>

            <Text style={styles.titleStyle}>Add Card</Text>
            <Text style={styles.labelStyle}>Character Name:</Text>
            <TextInput style={styles.inputStyle}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.labelStyle}>Card Image Path:</Text>
            <TextInput style={styles.inputStyle}
                onChangeText={(text) => setCard(text)}
            />

            <Text style={styles.labelStyle}>Character Description:</Text>
            <TextInput style={[styles.inputStyle, styles.descriptionStyle]}
                onChangeText={(text) => setDescription(text)}
            />

            <Text style={styles.labelStyle}>Character Type:</Text>
            <Picker style={styles.pickerStyle}
                selectedValue={type}
                onValueChange={(text) => setType(text)}
            >
                <Picker.Item label="Survivors" value="Survivors"/>
                <Picker.Item label="Hunters" value="Hunters"/>
            </Picker>

            <TouchableOpacity
                style={styles.buttonStyle}
                onPress={() => {

                    let item = {
                        name: name,
                        card: card,
                        description: description
                    };

                    let indexnum = 1;

                    if (type == "Survivors") {
                        indexnum = 0;
                    }

                    datasource[indexnum].data.push(item);

                    navigation.navigate("Home");
                }}
            >
                <Text style={styles.buttonText}>SUBMIT</Text>
            </TouchableOpacity>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8e6db',
        padding: 15,
        marginTop: 30,
    },
    titleStyle: {
        fontSize: 40,
        fontWeight: 'bold',
        color: 'maroon',
        textAlign: 'center',
        fontFamily: 'serif',
        marginTop: 15,
        marginBottom: 40,
    },
    labelStyle: {
        fontSize: 25,
        fontWeight: 'bold',
        color: 'maroon',
        marginBottom: 10,
    },
    inputStyle: {
        borderWidth: 1,
        borderColor: 'rosybrown',
        borderRadius: 10,
        backgroundColor: 'seashell',
        padding: 12,
        fontSize: 16,
        color: 'brown',
        marginBottom: 20,
    },
    descriptionStyle: {
        height: 120,
        textAlignVertical: 'top',
    },
    pickerStyle: {
        backgroundColor: 'seashell',
        color: 'maroon',
        marginBottom: 20,
    },
    buttonStyle: {
        backgroundColor: 'maroon',
        borderWidth: 1,
        borderColor: 'brown',
        borderRadius: 10,
        padding: 15,
        marginTop: 10,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
    },
});

export default Add;