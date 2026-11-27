import React, {useState} from 'react';
import {datasource} from './Data';
import {Picker} from '@react-native-picker/picker';
import {View, Text, Button, TextInput, StyleSheet, TouchableOpacity} from 'react-native';

const Edit = ({navigation, route}) => {

    const [name, setName] = useState(route.params.name);
    const [card, setCard] = useState(route.params.card);
    const [description, setDescription] = useState(route.params.description);
    const [type, setType] = useState(route.params.type);

    return (
        <View style={styles.container}>

            <Text style={styles.titleStyle}>Edit Card</Text>
            <Text style={styles.labelStyle}>Character Name:</Text>
            <TextInput
                value={name}
                style={styles.inputStyle}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.labelStyle}>Card Image Path:</Text>
            <TextInput
                value={card}
                style={styles.inputStyle}
                onChangeText={(text) => setCard(text)}
            />

            <Text style={styles.labelStyle}>Character Description:</Text>
            <TextInput
                value={description}
                style={[styles.inputStyle, styles.descriptionStyle]}
                multiline={true}
                onChangeText={(text) => setDescription(text)}
            />

            <Text style={styles.labelStyle}>Character Type:</Text>
            <Picker
                style={styles.pickerStyle}
                selectedValue={type}
                onValueChange={(text) => setType(text)}
            >
                <Picker.Item label="Survivors" value="Survivors"/>
                <Picker.Item label="Hunters" value="Hunters"/>
            </Picker>

            <View style={styles.buttonContainer}>

                <TouchableOpacity
                    style={[styles.buttonStyle, {flex: 1}]}
                    onPress={() => {
                        let item = {
                            name: name,
                            card: card,
                            description: description
                        };

                        let oldindexnum = 1;

                        if (route.params.type == "Survivors") {
                            oldindexnum = 0;
                        }

                        let indexnum = 1;

                        if (type == "Survivors") {
                            indexnum = 0;
                        }

                        if (oldindexnum == indexnum) {
                            datasource[indexnum].data[route.params.index] = item;
                        } else {
                            datasource[oldindexnum].data.splice(route.params.index, 1);
                            datasource[indexnum].data.push(item);
                        }

                        navigation.navigate("Home");
                    }}
                >
                    <Text style={styles.buttonText}>SAVE</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.buttonStyle, {flex: 1}]}
                    onPress={() => {
                        let indexnum = 1;

                        if (route.params.type == "Survivors") {
                            indexnum = 0;
                        }

                        datasource[indexnum].data.splice(route.params.index, 1);

                        navigation.navigate("Home");
                    }}
                >
                    <Text style={styles.buttonText}>DELETE</Text>
                </TouchableOpacity>

            </View>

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

export default Edit;