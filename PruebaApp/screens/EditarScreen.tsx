import { useState } from "react";
import {Alert,Text,TextInput,TouchableOpacity,View,} from "react-native";
import { child, get, ref, remove, set } from "firebase/database";
import { db } from "../service/firebase";
import { styles } from "../styles/styles";

export default function EditarScreen() {
    
    const [id, setId] = useState("");
    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [categoria, setCategoria] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const buscarProducto = async () => {

    if (id.trim() === "") {
        Alert.alert("Error", "Ingrese un ID");
        return;
    }

    const dbRef = ref(db);

    const snapshot = await get(child(dbRef, `productos/${id}`));

    if (snapshot.exists()) {

        const datos = snapshot.val();

        setNombre(datos.nombre);
        setPrecio(datos.precio);
        setCategoria(datos.categoria);
        setDescripcion(datos.descripcion);

    } else {
        Alert.alert("No existe ese producto");
    }
};


    const actualizarProducto = async () => {

    if (
        nombre.trim() === "" ||
        precio.trim() === "" ||
        categoria.trim() === "" ||
        descripcion.trim() === ""
    ) {
        Alert.alert("Complete todos los campos");
        return;
    }

    await set(ref(db, `productos/${id}`), {
        nombre,
        precio,
        categoria,
        descripcion,
    });

    Alert.alert("Éxito", "Producto actualizado");
};


    const eliminarProducto = async () => {
    if (id.trim() === "") {
        Alert.alert("Error", "Ingrese un ID");
        return;
    }

    try {
        await remove(ref(db, `productos/${id.trim()}`));

        Alert.alert("Éxito", "Producto eliminado correctamente");

        setId("");
        setNombre("");
        setPrecio("");
        setCategoria("");
        setDescripcion("");

    } catch (error) {
        console.log("Error al eliminar:", error);
        Alert.alert("Error", "No se pudo eliminar el producto");
    }
};

    return (
    <View style={styles.container}>

        <Text style={styles.title}>Editar Producto</Text>

    <TextInput
        placeholder="ID"
        style={styles.input}
        value={id}
        onChangeText={setId}
    />

    <TouchableOpacity
        style={styles.button}
        onPress={buscarProducto}
    >
        <Text style={styles.buttonText}>Buscar</Text>
    </TouchableOpacity>

    <TextInput
        placeholder="Nombre"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
    />

    <TextInput
        placeholder="Precio"
        style={styles.input}
        keyboardType="numeric"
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
        onPress={actualizarProducto}
    >
        <Text style={styles.buttonText}>Actualizar</Text>
    </TouchableOpacity>

    <TouchableOpacity
        style={styles.button}
        onPress={eliminarProducto}
    >
        <Text style={styles.buttonText}>Eliminar</Text>
    </TouchableOpacity>

    </View>
    );
}