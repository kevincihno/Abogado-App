import { Image, StyleSheet, Text, View } from "react-native";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Perfil del Abogado</Text>

      <Text style={styles.text}>Nombre: Kevin Geovanny Morales López</Text>
      <Text style={styles.text}>Especialidad: Derecho Civil</Text>
      <Text style={styles.text}>Ingeniería: Sistemas</Text>
      <Text style={styles.text}>Contacto: 0989964971</Text>
      <Text style={styles.text}>Correo: kevinmora.200610@gmail.com</Text>

      {/* Imagen del abogado */}
      <Image
        source={require("../../assets/images/KevinMorales.png")}
        style={styles.imagenPerfil}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#121212", 
    padding: 20, 
    alignItems: "center" 
  },
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    color: "#4CAF50", 
    marginBottom: 15 
  },
  text: { 
    fontSize: 16, 
    color: "#fff", 
    marginBottom: 8 
  },
  imagenPerfil: { 
    width: 300, 
    height: 300, 
    borderRadius: 20, 
    marginTop: 20 
  },
});
