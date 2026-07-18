import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import WelcomeScreen from "../screens/WelcomeScreen";
import RegistroScreen from "../screens/RegistroScreen";
import ConsultaScreen from "../screens/ConsultaScreen";
import EditarScreen from "../screens/EditarScreen";
import ApiScreen from "../screens/ApiScreen";

const Stack = createNativeStackNavigator();
const Tab = createMaterialTopTabNavigator();

function TopTabs() {
    return (
    <Tab.Navigator>
        <Tab.Screen name="Registro" component={RegistroScreen} />
        <Tab.Screen name="Consulta" component={ConsultaScreen} />
        <Tab.Screen name="Editar" component={EditarScreen} />
        <Tab.Screen name="API" component={ApiScreen} />
    </Tab.Navigator>
    );
}

export default function MainNavigator() {
    return (
    <Stack.Navigator
        screenOptions={{
        headerShown: false,
        }}
    >
        <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
        />

        <Stack.Screen
            name="TopTabs"
            component={TopTabs}
        />
    </Stack.Navigator>
    );
}