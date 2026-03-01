import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
    Alert,
    Animated,
    Dimensions,
    Image,
    Modal,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
 
import { colores } from "../../constants/colores";

// Importar la imagen del logo (ajusta la ruta según tu estructura)
const logoImage = require("../../assets/images/SafeHER.jpeg");

const { width } = Dimensions.get("window");

export default function PerfilUsuaria() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [notificaciones, setNotificaciones] = useState(true);
  const [biometrico, setBiometrico] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Datos del perfil
  const [perfil, setPerfil] = useState({
    nombre: "María González",
    email: "maria.gonzalez@email.com",
    telefono: "+52 555 123 4567",
    fechaRegistro: "15 enero 2024",
    direccion: "Colonia Roma, CDMX",
    nivelSeguridad: "Alto",
    contactosConfianza: 3,
    comprasRealizadas: 12,
  });

  // Estados para edición
  const [editNombre, setEditNombre] = useState(perfil.nombre);
  const [editEmail, setEditEmail] = useState(perfil.email);
  const [editTelefono, setEditTelefono] = useState(perfil.telefono);
  const [editDireccion, setEditDireccion] = useState(perfil.direccion);

  // Animaciones
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const headerScale = useRef(new Animated.Value(0.9)).current;
  const statsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animación de entrada
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(headerScale, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(statsAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
        delay: 300,
      }),
    ]).start();
  }, []);

  const guardarCambios = () => {
    setPerfil({
      ...perfil,
      nombre: editNombre,
      email: editEmail,
      telefono: editTelefono,
      direccion: editDireccion,
    });
    setEditMode(false);
    Alert.alert("Éxito", "Perfil actualizado correctamente");
  };

  const cancelarEdicion = () => {
    setEditNombre(perfil.nombre);
    setEditEmail(perfil.email);
    setEditTelefono(perfil.telefono);
    setEditDireccion(perfil.direccion);
    setEditMode(false);
  };

  const cerrarSesion = () => {
    Alert.alert("Cerrar Sesión", "¿Estás segura que deseas cerrar sesión?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Cerrar Sesión",
        onPress: () => router.replace("/"),
        style: "destructive",
      },
    ]);
  };

  const irAEditarPerfil = () => {
    setEditMode(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colores.rosaClaro} barStyle="dark-content" />

      {/* Navbar */}
      <Animated.View
        style={[
          styles.navbar,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.navbarContainer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          <View style={styles.logoContainer}>
            <Image
              source={logoImage}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setMenuVisible(true)}
          >
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Menú Modal */}
      <Modal
        visible={menuVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setMenuVisible(false)}
            >
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setMenuVisible(false);
                router.push("/");
              }}
            >
              <Text style={styles.modalItemText}>🏠 Inicio</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setMenuVisible(false);
                router.push("/perfil/usuaria");
              }}
            >
              <Text style={styles.modalItemText}>👤 Mi Perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setMenuVisible(false);
                router.push("/contactos-confianza");
              }}
            >
              <Text style={styles.modalItemText}>
                👥 Contactos de Confianza
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setMenuVisible(false);
                router.push("/compras");
              }}
            >
              <Text style={styles.modalItemText}>🛍️ Mis Compras</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setMenuVisible(false);
                router.push("/configuracion");
              }}
            >
              <Text style={styles.modalItemText}>⚙️ Configuración</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={() => {
                setMenuVisible(false);
                router.push("/ayuda");
              }}
            >
              <Text style={styles.modalItemText}>❓ Ayuda</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalItem, styles.modalCerrarSesion]}
              onPress={cerrarSesion}
            >
              <Text style={styles.modalCerrarSesionText}>🚪 Cerrar Sesión</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header del Perfil */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ scale: headerScale }],
            },
          ]}
        >
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>👤</Text>
            </View>
            <TouchableOpacity style={styles.cameraButton}>
              <Text style={styles.cameraIcon}>📷</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.nombreUsuario}>{perfil.nombre}</Text>
          <Text style={styles.nivelSeguridad}>
            🔒 Nivel de Seguridad: {perfil.nivelSeguridad}
          </Text>

          <TouchableOpacity style={styles.editButton} onPress={irAEditarPerfil}>
            <Text style={styles.editButtonText}>✏️ Editar Perfil</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Estadísticas Rápidas */}
        <Animated.View
          style={[
            styles.statsContainer,
            {
              opacity: statsAnim,
              transform: [
                {
                  translateY: statsAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{perfil.contactosConfianza}</Text>
            <Text style={styles.statLabel}>Contactos de Confianza</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{perfil.comprasRealizadas}</Text>
            <Text style={styles.statLabel}>Compras Realizadas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Alertas Enviadas</Text>
          </View>
        </Animated.View>

        {/* Información Personal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Información Personal</Text>

          {!editMode ? (
            // Modo Vista
            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>📧 Email:</Text>
                <Text style={styles.infoValue}>{perfil.email}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>📱 Teléfono:</Text>
                <Text style={styles.infoValue}>{perfil.telefono}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>📍 Dirección:</Text>
                <Text style={styles.infoValue}>{perfil.direccion}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>📅 Miembro desde:</Text>
                <Text style={styles.infoValue}>{perfil.fechaRegistro}</Text>
              </View>
            </View>
          ) : (
            // Modo Edición
            <View style={styles.editContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nombre Completo</Text>
                <TextInput
                  style={styles.input}
                  value={editNombre}
                  onChangeText={setEditNombre}
                  placeholder="Tu nombre"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Correo Electrónico</Text>
                <TextInput
                  style={styles.input}
                  value={editEmail}
                  onChangeText={setEditEmail}
                  placeholder="tu@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Teléfono</Text>
                <TextInput
                  style={styles.input}
                  value={editTelefono}
                  onChangeText={setEditTelefono}
                  placeholder="+52 555 123 4567"
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Dirección</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={editDireccion}
                  onChangeText={setEditDireccion}
                  placeholder="Tu dirección"
                  multiline
                  numberOfLines={3}
                />
              </View>

              <View style={styles.editButtons}>
                <TouchableOpacity
                  style={[styles.button, styles.cancelButton]}
                  onPress={cancelarEdicion}
                >
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.saveButton]}
                  onPress={guardarCambios}
                >
                  <Text style={styles.saveButtonText}>Guardar Cambios</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Contactos de Emergencia */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🚨 Contactos de Emergencia</Text>
            <TouchableOpacity
              onPress={() => router.push("/contactos-confianza")}
            >
              <Text style={styles.verTodos}>Ver todos →</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.contactosScroll}
          >
            {[1, 2, 3].map((item) => (
              <View key={item} style={styles.contactoCard}>
                <View style={styles.contactoAvatar}>
                  <Text style={styles.contactoAvatarText}>👤</Text>
                </View>
                <Text style={styles.contactoNombre}>Contacto {item}</Text>
                <Text style={styles.contactoRelacion}>Familiar</Text>
                <TouchableOpacity style={styles.contactoLlamar}>
                  <Text style={styles.contactoLlamarText}>📞 Llamar</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Configuración Rápida */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚙️ Configuración Rápida</Text>

          <View style={styles.configItem}>
            <View style={styles.configInfo}>
              <Text style={styles.configIcon}>🔔</Text>
              <Text style={styles.configText}>Notificaciones</Text>
            </View>
            <Switch
              value={notificaciones}
              onValueChange={setNotificaciones}
              trackColor={{ false: colores.grisClaro, true: colores.morado }}
              thumbColor={colores.blanco}
            />
          </View>

          <View style={styles.configItem}>
            <View style={styles.configInfo}>
              <Text style={styles.configIcon}>🔒</Text>
              <Text style={styles.configText}>Acceso Biométrico</Text>
            </View>
            <Switch
              value={biometrico}
              onValueChange={setBiometrico}
              trackColor={{ false: colores.grisClaro, true: colores.morado }}
              thumbColor={colores.blanco}
            />
          </View>

          <View style={styles.configItem}>
            <View style={styles.configInfo}>
              <Text style={styles.configIcon}>🌙</Text>
              <Text style={styles.configText}>Modo Oscuro</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: colores.grisClaro, true: colores.morado }}
              thumbColor={colores.blanco}
            />
          </View>
        </View>

        {/* Botón de Emergencia Rápido */}
        <TouchableOpacity style={styles.botonEmergencia}>
          <Text style={styles.botonEmergenciaIcon}>🚨</Text>
          <Text style={styles.botonEmergenciaText}>BOTÓN DE EMERGENCIA</Text>
        </TouchableOpacity>

        {/* Botón Cerrar Sesión */}
        <TouchableOpacity style={styles.logoutButton} onPress={cerrarSesion}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>

        {/* Espacio inferior */}
        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.rosaClaro,
  },
  navbar: {
    backgroundColor: colores.blanco,
    borderBottomWidth: 1,
    borderBottomColor: colores.rosaClaro,
    paddingVertical: 10,
  },
  navbarContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  backButton: {
    padding: 8,
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 28,
    color: colores.moradoOscuro,
  },
  logoContainer: {
    flex: 1,
    alignItems: "center",
  },
  logoImage: {
    width: 120,
    height: 40,
  },
  menuButton: {
    padding: 8,
    backgroundColor: colores.rosaClaro,
    borderRadius: 12,
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  menuIcon: {
    fontSize: 24,
    color: colores.moradoOscuro,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: colores.blanco,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    minHeight: 400,
  },
  modalClose: {
    alignSelf: "flex-end",
    padding: 10,
  },
  modalCloseText: {
    fontSize: 24,
    color: colores.gris,
  },
  modalItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colores.rosaClaro,
  },
  modalItemText: {
    fontSize: 18,
    color: colores.moradoOscuro,
  },
  modalCerrarSesion: {
    marginTop: 10,
    borderBottomWidth: 0,
    backgroundColor: colores.rosaClaro,
    borderRadius: 10,
  },
  modalCerrarSesionText: {
    fontSize: 18,
    color: colores.moradoOscuro,
    fontWeight: "600",
    textAlign: "center",
  },
  header: {
    alignItems: "center",
    padding: 20,
    backgroundColor: colores.blanco,
    margin: 20,
    borderRadius: 30,
    shadowColor: colores.moradoOscuro,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colores.lila,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: colores.morado,
  },
  avatarText: {
    fontSize: 40,
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: colores.morado,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: colores.blanco,
  },
  cameraIcon: {
    fontSize: 16,
    color: colores.blanco,
  },
  nombreUsuario: {
    fontSize: 24,
    fontWeight: "700",
    color: colores.moradoOscuro,
    marginBottom: 5,
  },
  nivelSeguridad: {
    fontSize: 14,
    color: colores.morado,
    marginBottom: 15,
  },
  editButton: {
    backgroundColor: colores.lila,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colores.morado,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.moradoOscuro,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: colores.blanco,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    shadowColor: colores.moradoOscuro,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: colores.moradoOscuro,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: colores.gris,
    textAlign: "center",
  },
  section: {
    backgroundColor: colores.blanco,
    margin: 20,
    marginTop: 0,
    marginBottom: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: colores.moradoOscuro,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colores.moradoOscuro,
  },
  verTodos: {
    fontSize: 14,
    color: colores.morado,
    fontWeight: "600",
  },
  infoContainer: {
    gap: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 14,
    color: colores.gris,
    width: 90,
  },
  infoValue: {
    fontSize: 14,
    color: colores.moradoOscuro,
    fontWeight: "500",
    flex: 1,
  },
  editContainer: {
    gap: 15,
  },
  inputGroup: {
    gap: 5,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.moradoOscuro,
  },
  input: {
    backgroundColor: colores.rosaClaro,
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: colores.moradoOscuro,
    borderWidth: 1,
    borderColor: colores.rosa,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  editButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButton: {
    backgroundColor: colores.morado,
  },
  saveButtonText: {
    color: colores.blanco,
    fontWeight: "600",
  },
  cancelButton: {
    backgroundColor: colores.rosaClaro,
    borderWidth: 1,
    borderColor: colores.rosa,
  },
  cancelButtonText: {
    color: colores.moradoOscuro,
    fontWeight: "600",
  },
  contactosScroll: {
    marginTop: 10,
  },
  contactoCard: {
    backgroundColor: colores.rosaClaro,
    padding: 15,
    borderRadius: 15,
    marginRight: 15,
    width: 140,
    alignItems: "center",
  },
  contactoAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colores.lila,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  contactoAvatarText: {
    fontSize: 24,
  },
  contactoNombre: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.moradoOscuro,
    marginBottom: 5,
  },
  contactoRelacion: {
    fontSize: 12,
    color: colores.gris,
    marginBottom: 10,
  },
  contactoLlamar: {
    backgroundColor: colores.morado,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
  },
  contactoLlamarText: {
    fontSize: 12,
    color: colores.blanco,
    fontWeight: "600",
  },
  configItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colores.rosaClaro,
  },
  configInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  configIcon: {
    fontSize: 18,
  },
  configText: {
    fontSize: 14,
    color: colores.moradoOscuro,
  },
  botonEmergencia: {
    backgroundColor: colores.rojo,
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: colores.rojo,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  botonEmergenciaIcon: {
    fontSize: 24,
    color: colores.blanco,
  },
  botonEmergenciaText: {
    fontSize: 16,
    fontWeight: "800",
    color: colores.blanco,
    letterSpacing: 1,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    backgroundColor: colores.rosaClaro,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colores.rosa,
  },
  logoutIcon: {
    fontSize: 18,
    color: colores.moradoOscuro,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.moradoOscuro,
  },
  bottomSpace: {
    height: 20,
  },
});
