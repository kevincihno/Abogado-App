import React, { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const casos = [
  { img: require("../../assets/images/Corrupcion11.png"), reseña: "Excelente para resolver casos de corrupción ★★★★★" },
  { img: require("../../assets/images/preso.jpg"), reseña: "Perfecto para los casos carcelarios ★★★★★" },
  { img: require("../../assets/images/Policia.png"), reseña: "En casos que tiene que ver con la ley, excelencia ★★★★★" },
  { img: require("../../assets/images/OIP.webp"), reseña: "Juez de excelencia" },
];

export default function Inicio() {
  const [index, setIndex] = useState(0);

  // Función para ir al siguiente caso
  const siguiente = () => setIndex((prev) => (prev + 1) % casos.length);

  // Función para ir al anterior caso
  const anterior = () => setIndex((prev) => (prev - 1 + casos.length) % casos.length);

  // Efecto para cambiar automáticamente cada 2 segundos
  useEffect(() => {
    const intervalo = setInterval(siguiente, 2000); // 2000ms = 2 segundos
    return () => clearInterval(intervalo); // Limpia el intervalo cuando el componente se desmonta
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>⚖️ Bienvenido a Mi Agenda Legal</Text>

      <Text style={styles.intro}>
        Soy Kevin Geovanny Morales López, abogado especializado en Derecho Civil.
        Con años de experiencia ayudando a mis clientes a resolver conflictos legales,
        esta app te permitirá organizar tus citas, seguir tus casos y mantener todo bajo control.
      </Text>

      <Text style={styles.subtitle}>📂 Casos Resueltos</Text>

      <View style={styles.sliderContainer}>
        <TouchableOpacity onPress={anterior} style={styles.arrowButton}>
          <Text style={styles.arrowText}>◀️</Text>
        </TouchableOpacity>

        <View style={styles.caso}>
          <Image
            source={casos[index].img}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.reseña}>{casos[index].reseña}</Text>
        </View>

        <TouchableOpacity onPress={siguiente} style={styles.arrowButton}>
          <Text style={styles.arrowText}>▶️</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", color: "#4CAF50", marginBottom: 15, textAlign: "center" },
  intro: { fontSize: 16, color: "#fff", marginBottom: 20, textAlign: "justify" },
  subtitle: { fontSize: 20, color: "#4CAF50", marginVertical: 10, fontWeight: "bold" },
  sliderContainer: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20 },
  arrowButton: { padding: 10 },
  arrowText: { fontSize: 24, color: "#4CAF50" },
  caso: { width: "75%", alignItems: "center" },
  image: { width: "100%", height: 150, backgroundColor: "#1e1e1e", borderRadius: 10, marginBottom: 10 },
  reseña: { color: "#fff", textAlign: "center" },
});
