import { useEffect, useState } from "react";
import {View,Text,FlatList,Image} from "react-native";
import { styles } from "../styles/styles";


export default function ApiScreen() {

    const [musica, setMusica] = useState<any[]>([]);

    useEffect(() => {
        cargarMusica();
    }, []);

    const cargarMusica = async () => {
        try {
            const respuesta = await fetch(
                "https://jritsqmet.github.io/web-api/musica.json"
            );

            const datos = await respuesta.json();

            setMusica(datos.musica);

        } catch (error) {
            console.log("Error al cargar la API:", error);
        }
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                API DE MÚSICA
            </Text>

            <FlatList
                data={musica}
                keyExtractor={(item) => item.id}

                renderItem={({ item }) => (

                    <View style={styles.card}>

                        <View style={styles.info}>

                            <Text style={styles.song}>
                                {item.title}
                            </Text>

                            <Text>
                                Artista: {item.artist.name}
                            </Text>

                            <Text>
                                Álbum: {item.album}
                            </Text>

                            <Text>
                                Año: {item.year}
                            </Text>

                        </View>

                        <Image
                            source={{
                                uri: item.media.cover_image
                            }}
                            style={styles.image}
                        />

                    </View>
                )}
            />

        </View>
    );
}