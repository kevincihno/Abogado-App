import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1a1a1a", // Fondo del header
        },
        headerTintColor: "#fff", // Texto blanco en header
        tabBarStyle: {
          backgroundColor: "#1a1a1a", // Fondo de la barra de tabs
        },
        tabBarActiveTintColor: "#4CAF50", // Color de la tab activa (verde)
        tabBarInactiveTintColor: "#888", // Color de tabs inactivas (gris)
      }}
    >
      {/* Inicio */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      {/* Citas */}
      <Tabs.Screen
        name="citas"
        options={{
          title: "Citas",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />

      {/* Perfil */}
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
