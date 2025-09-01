import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

export default function Citas() {
  const [citas, setCitas] = useState<any[]>([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fecha, setFecha] = useState(new Date());
  const [mostrarPicker, setMostrarPicker] = useState(false);
  const [mostrarAgregar, setMostrarAgregar] = useState(false);
  const [mostrarLista, setMostrarLista] = useState(false);
  const [editando, setEditando] = useState<number | null>(null);

  const guardarCita = () => {
    if (!nombre || !descripcion || !fecha) {
      Alert.alert("Error", "Debes completar todos los campos.");
      return;
    }

    const nuevaCita = { id: editando ?? Date.now(), nombre, descripcion, fecha };

    if (editando !== null) {
      // Editando cita existente
      setCitas(citas.map((c) => (c.id === editando ? nuevaCita : c)));
      setEditando(null);
    } else {
      // Nueva cita
      setCitas([...citas, nuevaCita]);
    }

    setNombre("");
    setDescripcion("");
    setFecha(new Date());
    Alert.alert("✅ Guardado", "La cita se guardó exitosamente.");
    setMostrarAgregar(false);
  };

  const eliminarCita = (id: number) => {
    setCitas(citas.filter((c) => c.id !== id));
  };

  const editarCita = (cita: any) => {
    setNombre(cita.nombre);
    setDescripcion(cita.descripcion);
    setFecha(new Date(cita.fecha));
    setEditando(cita.id);
    setMostrarAgregar(true);
    setMostrarLista(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅 Citas</Text>

      {!mostrarAgregar && !mostrarLista && (
        <>
          <Text style={styles.recomendaciones}>
            Recomendaciones:  
            - Agenda tus citas con anticipación. {"\n"}
            - Describe bien el motivo de tu cita. {"\n"}
            - Mantén actualizados tus datos de contacto. {"\n"}
            - Recuerda asistir puntualmente. {"\n"}
            - Si no puedes asistir, cancela con tiempo. {"\n"}
          </Text>
          <Button title="➕ Agregar Cita" onPress={() => setMostrarAgregar(true)} />
          <View style={{ marginVertical: 10 }} />
          <Button title="📋 Ver Citas" onPress={() => setMostrarLista(true)} />
        </>
      )}

      {mostrarAgregar && (
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Nombre"
            placeholderTextColor="#aaa"
            value={nombre}
            onChangeText={setNombre}
          />
          <TextInput
            style={styles.input}
            placeholder="Descripción"
            placeholderTextColor="#aaa"
            value={descripcion}
            onChangeText={setDescripcion}
          />

          <Button title="📆 Seleccionar Fecha" onPress={() => setMostrarPicker(true)} />
          {mostrarPicker && (
            <DateTimePicker
              value={fecha}
              mode="date"
              display="calendar"
              onChange={(event, selectedDate) => {
                setMostrarPicker(false);
                if (selectedDate) setFecha(selectedDate);
              }}
            />
          )}
          <Text style={styles.fecha}>Fecha: {fecha.toLocaleDateString()}</Text>

          <Button title="✅ Guardar" onPress={guardarCita} />
          <View style={{ marginVertical: 10 }} />
          <Button title="⬅️ Atrás" onPress={() => setMostrarAgregar(false)} />
        </View>
      )}

      {mostrarLista && (
        <View style={{ flex: 1, width: "100%" }}>
          <FlatList
            data={citas}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.cita}>
                <Text style={styles.citaTexto}>
                  📌 {item.nombre} {"\n"}
                  📝 {item.descripcion} {"\n"}
                  📅 {new Date(item.fecha).toLocaleDateString()}
                </Text>
                <View style={styles.botonesFila}>
                  <Button title="✏️ Editar" onPress={() => editarCita(item)} />
                  <Button title="🗑️ Eliminar" onPress={() => eliminarCita(item.id)} color="red" />
                </View>
              </View>
            )}
          />
          <Button title="⬅️ Atrás" onPress={() => setMostrarLista(false)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", color: "#4CAF50", textAlign: "center", marginBottom: 15 },
  recomendaciones: { fontSize: 16, color: "#fff", marginBottom: 20 },
  form: { marginTop: 20 },
  input: {
    backgroundColor: "#1e1e1e",
    color: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  fecha: { color: "#fff", marginVertical: 10, textAlign: "center" },
  cita: { backgroundColor: "#1e1e1e", padding: 15, marginVertical: 8, borderRadius: 8 },
  citaTexto: { color: "#fff", marginBottom: 10 },
  botonesFila: { flexDirection: "row", justifyContent: "space-between" },
});
