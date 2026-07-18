import { useEffect, useState } from "react";
import {Alert,FlatList,Text,TextInput,TouchableOpacity,View,} from "react-native";
import { child, get, onValue, ref } from "firebase/database";
import { db } from "../service/firebase";
import { Producto } from "../interfaces/Producto";
import { styles } from "../styles/styles";

export default function ConsultaScreen() {


    const [id, setId] = useState("");
    const [producto, setProducto] = useState<Producto | null>(null);
    const [lista, setLista] = useState<Producto[]>([]);
    
    const buscarProducto = async () => {
    if (id.trim() === "") {
        Alert.alert("Error", "Ingrese un ID");
        return;
    }

    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, `productos/${id}`));

    if (snapshot.exists()) {
        const datos = snapshot.val();
        const productoEncontrado: Producto = {
        id,
        nombre: datos.nombre,
        precio: datos.precio,
        categoria: datos.categoria,
        descripcion: datos.descripcion,
    };

        setProducto(productoEncontrado);
    } else {
        Alert.alert("Información", "No existe un producto con ese ID");
        setProducto(null);
    }
};


useEffect(() => {
    
    const productosRef = ref(db, "productos");
    const unsubscribe = onValue(productosRef, (snapshot) => {
    const datos = snapshot.val();
    const listaTemporal: Producto[] = [];

    if (datos) {
        Object.keys(datos).forEach((key) => {
            listaTemporal.push({
            id: key,
            nombre: datos[key].nombre,
            precio: datos[key].precio,
            categoria: datos[key].categoria,
            descripcion: datos[key].descripcion,
            });
        });
    }

        setLista(listaTemporal);
    });

    return () => unsubscribe();
}, []);

    return (
    <View style={styles.container}>
    <Text style={styles.title}>Consultar Producto</Text>

    <TextInput
        placeholder="Ingrese el ID"
        style={styles.input}
        value={id}
        onChangeText={setId}
    />

    <TouchableOpacity style={styles.button} onPress={buscarProducto}>
        <Text style={styles.buttonText}>Buscar</Text>
    </TouchableOpacity>

    {producto && (
        <View style={{ marginTop: 20 }}>
        <Text>Nombre: {producto.nombre}</Text>
        <Text>Precio: {producto.precio}</Text>
        <Text>Categoría: {producto.categoria}</Text>
        <Text>Descripción: {producto.descripcion}</Text>
        </View>
)}

    <FlatList
        data={lista}
        keyExtractor={(item) => item.id!}
        renderItem={({ item }) => (
            <TouchableOpacity onPress={() =>Alert.alert(item.nombre,
                `Precio: ${item.precio}
                Categoría: ${item.categoria}
                Descripción: ${item.descripcion}`
            )
            }
            >
            <Text
                style={{
                fontSize: 20,
                marginTop: 15,
                }}
            >
                {item.nombre}
            </Text>
        </TouchableOpacity>
        )}
        />
    </View>
    );
}