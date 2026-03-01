import { Tabs } from "expo-router";
import { Text } from "react-native";
import { colores } from "../../constants/colores";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colores.blanco,
          borderTopColor: colores.rosaClaro,
          height: 60,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colores.morado,
        tabBarInactiveTintColor: colores.gris,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 24, color }}>🏠</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="caracteristicas"
        options={{
          title: "Características",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 24, color }}>✨</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 24, color }}>👤</Text>
          ),
        }}
      />
    </Tabs>
  );
}
