import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    },

    title: {
    fontSize: 28,
    fontWeight: "bold",
    },

    input: {
    width: "90%",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginVertical: 8,
    },

    button: {
    backgroundColor: "#1565C0",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    },

    buttonText: {
    color: "#fafafa",
    fontSize: 18,
    fontWeight: "bold",
    },

    image: {
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginBottom: 20,
    },

    subtitle: {
    fontSize: 18,
    marginBottom: 30,
    },
    

    //Api
    card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    },

    info: {
    flex: 1,
    },

    song: {
    fontSize: 18,
    fontWeight: "bold",
},
});

