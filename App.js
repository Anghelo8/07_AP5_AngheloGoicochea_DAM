import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  Keyboard,
} from 'react-native';

export default function App() {
  // Estados para el formulario
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [motivo, setMotivo] = useState('');

  // Estado para la lista de citas y edición
  const [citas, setCitas] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  // Validación y Registro
  const manejarCita = () => {
    // 1. Validaciones Obligatorias
    if (!nombre.trim() || !fecha.trim() || !hora.trim() || !motivo.trim()) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    if (motivo.length < 5) {
      Alert.alert('Error', 'El motivo debe tener al menos 5 caracteres');
      return;
    }

    // Validación básica de formato de hora (HH:MM)
    const regexHora = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!regexHora.test(hora)) {
      Alert.alert('Error', 'Formato de hora inválido (Ej: 10:00)');
      return;
    }

    if (editandoId) {
      // Editar cita existente
      const citasActualizadas = citas.map((item) =>
        item.id === editandoId
          ? { id: item.id, nombre, fecha, hora, motivo }
          : item
      );
      setCitas(citasActualizadas);
      setEditandoId(null);
      Alert.alert('Éxito', 'Cita actualizada correctamente');
    } else {
      // Agregar nueva cita
      const nuevaCita = {
        id: Date.now().toString(),
        nombre,
        fecha,
        hora,
        motivo,
      };
      setCitas([...citas, nuevaCita]);
      Alert.alert('Éxito', 'Cita registrada correctamente');
    }

    // Limpiar formulario y cerrar teclado
    limpiarFormulario();
    Keyboard.dismiss();
  };

  const eliminarCita = (id) => {
    Alert.alert(
      'Eliminar Cita',
      '¿Estás seguro de que deseas eliminar esta cita?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          onPress: () => setCitas(citas.filter((c) => c.id !== id)),
        },
      ]
    );
  };

  const prepararEdicion = (item) => {
    setNombre(item.nombre);
    setFecha(item.fecha);
    setHora(item.hora);
    setMotivo(item.motivo);
    setEditandoId(item.id);
  };

  const limpiarFormulario = () => {
    setNombre('');
    setFecha('');
    setHora('');
    setMotivo('');
    setEditandoId(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Reserva de Citas</Text>

      {/* Formulario */}
      <View style={styles.formulario}>
        <TextInput
          style={styles.input}
          placeholder="Nombre del cliente"
          value={nombre}
          onChangeText={setNombre}
        />
        <TextInput
          style={styles.input}
          placeholder="Fecha (DD/MM/AAAA)"
          value={fecha}
          onChangeText={setFecha}
        />
        <TextInput
          style={styles.input}
          placeholder="Hora (HH:MM)"
          value={hora}
          onChangeText={setHora}
          keyboardType="numeric"
        />
        <TextInput
          style={[styles.input, { height: 60 }]}
          placeholder="Motivo de la cita"
          value={motivo}
          onChangeText={setMotivo}
          multiline
        />

        <TouchableOpacity
          style={[styles.btnGuardar, editandoId && styles.btnEditar]}
          onPress={manejarCita}>
          <Text style={styles.btnTexto}>
            {editandoId ? 'Actualizar Cita' : 'Registrar Cita'}
          </Text>
        </TouchableOpacity>

        {editandoId && (
          <TouchableOpacity onPress={limpiarFormulario}>
            <Text style={styles.btnCancelar}>Cancelar Edición</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Lista de Citas */}
      <Text style={styles.subtitulo}>
        {citas.length > 0 ? 'Citas Programadas' : 'No hay citas'}
      </Text>

      <FlatList
        data={citas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.citaCard}>
            <Text style={styles.label}>
              Cliente: <Text style={styles.valor}>{item.nombre}</Text>
            </Text>
            <Text style={styles.label}>
              Fecha: <Text style={styles.valor}>{item.fecha}</Text>
            </Text>
            <Text style={styles.label}>
              Hora: <Text style={styles.valor}>{item.hora}</Text>
            </Text>
            <Text style={styles.label}>
              Motivo: <Text style={styles.valor}>{item.motivo}</Text>
            </Text>

            <View style={styles.contenedorBotones}>
              <TouchableOpacity
                onPress={() => prepararEdicion(item)}
                style={styles.btnAccionEditar}>
                <Text style={styles.btnTextoSmall}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => eliminarCita(item.id)}
                style={styles.btnAccionEliminar}>
                <Text style={styles.btnTextoSmall}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#555',
  },
  formulario: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    elevation: 3,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    marginBottom: 15,
    paddingVertical: 5,
  },
  btnGuardar: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },
  btnEditar: { backgroundColor: '#ffc107' },
  btnTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  btnCancelar: { textAlign: 'center', marginTop: 10, color: 'red' },
  citaCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#007bff',
  },
  label: { fontWeight: 'bold', color: '#333' },
  valor: { fontWeight: 'normal', color: '#666' },
  contenedorBotones: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  btnAccionEditar: {
    backgroundColor: '#007bff',
    padding: 8,
    borderRadius: 5,
    marginRight: 10,
  },
  btnAccionEliminar: {
    backgroundColor: '#dc3545',
    padding: 8,
    borderRadius: 5,
  },
  btnTextoSmall: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});
