import { useState } from "react";
import {Alert,Text,TextInput,TouchableOpacity,View,} from "react-native";
import { ref, set } from "firebase/database";
import { db } from "../service/firebase";
import { styles } from "../styles/styles";

export default function RegistroScreen() {
    const [id, setId] = useState("");
    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [categoria, setCategoria] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const guardarProducto = async () => {

    if (
        id.trim() === "" ||
        nombre.trim() === "" ||
        precio.trim() === "" ||
        categoria.trim() === "" ||
        descripcion.trim() === ""
    ) {
        Alert.alert("Error", "Complete todos los campos");
        return;
    }

    await set(ref(db, `productos/${id}`), {
        nombre,
        precio,
        categoria,
        descripcion,
    });

    Alert.alert("Éxito", "Producto registrado correctamente");

    setId("");
    setNombre("");
    setPrecio("");
    setCategoria("");
    setDescripcion("");
};

    return (
    <View style={styles.container}>

        <Text style={styles.title}>Registro</Text>

    <TextInput
        placeholder="ID"
        style={styles.input}
        value={id}
        onChangeText={setId}
    />

    <TextInput
        placeholder="Nombre"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
    />

    <TextInput
        placeholder="Precio"
        keyboardType="numeric"
        style={styles.input}
        value={precio}
        onChangeText={setPrecio}
    />

    <TextInput
        placeholder="Categoría"
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
    />

    <TextInput
        placeholder="Descripción"
        style={styles.input}
        value={descripcion}
        onChangeText={setDescripcion}
    />

    <TouchableOpacity
        style={styles.button}
        onPress={guardarProducto}
    >
        <Text style={styles.buttonText}>Guardar</Text>
    </TouchableOpacity>

    </View>
    );
}