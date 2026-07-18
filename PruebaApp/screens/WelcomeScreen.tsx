import { Button, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "../styles/styles";

export default function WelcomeScreen() {
  const navigation: any = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Nicolás Rodriguez 
           
      </Text>

      <Button
        title="Ingresar"
        onPress={() => navigation.navigate("TopTabs")}
      />
    </View>
  );
}