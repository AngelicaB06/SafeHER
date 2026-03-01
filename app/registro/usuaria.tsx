import { router } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { colores } from "../../constants/colores";

export default function RegistroUsuariaScreen() {
  const [pasoActual, setPasoActual] = useState(1);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmPassword, setMostrarConfirmPassword] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);
  const [searchCity, setSearchCity] = useState("");
  
  // Estados para el DatePicker
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [fechaTemporal, setFechaTemporal] = useState(new Date());

  const [formData, setFormData] = useState({
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    email: "",
    telefono: "",
    password: "",
    confirmPassword: "",
    fechaNacimiento: "",
    fechaNacimientoObj: new Date(),
    ciudad: "",
    ciudadNombre: "",
    aceptaTerminos: false,
  });

  const [errores, setErrores] = useState({});

  // Lista ampliada de ciudades de México
  const todasLasCiudades = [
    // Ciudades principales
    {
      id: "1",
      nombre: "Ciudad de México",
      estado: "CDMX",
      poblacion: "Grande",
    },
    { id: "2", nombre: "Guadalajara", estado: "Jalisco", poblacion: "Grande" },
    { id: "3", nombre: "Monterrey", estado: "Nuevo León", poblacion: "Grande" },
    { id: "4", nombre: "Puebla", estado: "Puebla", poblacion: "Grande" },
    {
      id: "5",
      nombre: "Tijuana",
      estado: "Baja California",
      poblacion: "Grande",
    },
    { id: "6", nombre: "Cancún", estado: "Quintana Roo", poblacion: "Grande" },
    { id: "7", nombre: "Mérida", estado: "Yucatán", poblacion: "Grande" },
    { id: "8", nombre: "Querétaro", estado: "Querétaro", poblacion: "Grande" },
    {
      id: "9",
      nombre: "Ciudad Juárez",
      estado: "Chihuahua",
      poblacion: "Grande",
    },
    { id: "10", nombre: "León", estado: "Guanajuato", poblacion: "Grande" },

    // Ciudades medianas
    {
      id: "11",
      nombre: "Toluca",
      estado: "Estado de México",
      poblacion: "Mediana",
    },
    {
      id: "12",
      nombre: "San Luis Potosí",
      estado: "San Luis Potosí",
      poblacion: "Mediana",
    },
    { id: "13", nombre: "Hermosillo", estado: "Sonora", poblacion: "Mediana" },
    {
      id: "14",
      nombre: "Mexicali",
      estado: "Baja California",
      poblacion: "Mediana",
    },
    { id: "15", nombre: "Culiacán", estado: "Sinaloa", poblacion: "Mediana" },
    {
      id: "16",
      nombre: "Aguascalientes",
      estado: "Aguascalientes",
      poblacion: "Mediana",
    },
    { id: "17", nombre: "Morelia", estado: "Michoacán", poblacion: "Mediana" },
    {
      id: "18",
      nombre: "Chihuahua",
      estado: "Chihuahua",
      poblacion: "Mediana",
    },
    { id: "19", nombre: "Saltillo", estado: "Coahuila", poblacion: "Mediana" },
    { id: "20", nombre: "Veracruz", estado: "Veracruz", poblacion: "Mediana" },

    // Más ciudades
    { id: "21", nombre: "Cuernavaca", estado: "Morelos", poblacion: "Mediana" },
    { id: "22", nombre: "Acapulco", estado: "Guerrero", poblacion: "Mediana" },
    { id: "23", nombre: "Oaxaca", estado: "Oaxaca", poblacion: "Mediana" },
    {
      id: "24",
      nombre: "Puerto Vallarta",
      estado: "Jalisco",
      poblacion: "Mediana",
    },
    { id: "25", nombre: "Mazatlán", estado: "Sinaloa", poblacion: "Mediana" },
    { id: "26", nombre: "Reynosa", estado: "Tamaulipas", poblacion: "Mediana" },
    {
      id: "27",
      nombre: "Irapuato",
      estado: "Guanajuato",
      poblacion: "Mediana",
    },
    { id: "28", nombre: "Celaya", estado: "Guanajuato", poblacion: "Mediana" },
    { id: "29", nombre: "Tampico", estado: "Tamaulipas", poblacion: "Mediana" },
    {
      id: "30",
      nombre: "Villahermosa",
      estado: "Tabasco",
      poblacion: "Mediana",
    },

    // Ciudades pequeñas
    { id: "31", nombre: "Colima", estado: "Colima", poblacion: "Pequeña" },
    {
      id: "32",
      nombre: "Zacatecas",
      estado: "Zacatecas",
      poblacion: "Pequeña",
    },
    { id: "33", nombre: "Durango", estado: "Durango", poblacion: "Pequeña" },
    { id: "34", nombre: "Campeche", estado: "Campeche", poblacion: "Pequeña" },
    {
      id: "35",
      nombre: "Chetumal",
      estado: "Quintana Roo",
      poblacion: "Pequeña",
    },
    {
      id: "36",
      nombre: "La Paz",
      estado: "Baja California Sur",
      poblacion: "Pequeña",
    },
    { id: "37", nombre: "Pachuca", estado: "Hidalgo", poblacion: "Pequeña" },
    { id: "38", nombre: "Tlaxcala", estado: "Tlaxcala", poblacion: "Pequeña" },
    { id: "39", nombre: "Xalapa", estado: "Veracruz", poblacion: "Pequeña" },
    {
      id: "40",
      nombre: "Tuxtla Gutiérrez",
      estado: "Chiapas",
      poblacion: "Pequeña",
    },
  ];

  // Filtrar ciudades basado en la búsqueda
  const ciudadesFiltradas = todasLasCiudades.filter(
    (ciudad) =>
      ciudad.nombre.toLowerCase().includes(searchCity.toLowerCase()) ||
      ciudad.estado.toLowerCase().includes(searchCity.toLowerCase()),
  );

  // Agrupar ciudades por población para mostrar secciones
  const ciudadesPorPoblacion = {
    Grande: ciudadesFiltradas.filter((c) => c.poblacion === "Grande"),
    Mediana: ciudadesFiltradas.filter((c) => c.poblacion === "Mediana"),
    Pequeña: ciudadesFiltradas.filter((c) => c.poblacion === "Pequeña"),
  };

  const handleChange = (campo: string, valor: any) => {
    setFormData({ ...formData, [campo]: valor });
    if (errores[campo]) {
      setErrores({ ...errores, [campo]: "" });
    }
  };

  const selectCity = (ciudad: (typeof todasLasCiudades)[0]) => {
    setFormData({
      ...formData,
      ciudad: ciudad.id,
      ciudadNombre: `${ciudad.nombre}, ${ciudad.estado}`,
    });
    setShowCityModal(false);
    setSearchCity("");
    if (errores.ciudad) {
      setErrores({ ...errores, ciudad: "" });
    }
  };

  // Función para mostrar el DatePicker
  const showDatepicker = () => {
    setShowDatePicker(true);
  };

  // Función para manejar el cambio de fecha
  const onDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || formData.fechaNacimientoObj;
    
    // En Android, se cierra automáticamente
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    
    setFechaTemporal(currentDate);
    
    // Formatear fecha para mostrarla
    const fechaFormateada = currentDate.toLocaleDateString('es-MX', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    
    setFormData({
      ...formData,
      fechaNacimiento: fechaFormateada,
      fechaNacimientoObj: currentDate
    });
  };

  // Función para confirmar la fecha en iOS
  const confirmarFechaiOS = () => {
    setShowDatePicker(false);
    const fechaFormateada = fechaTemporal.toLocaleDateString('es-MX', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    setFormData({
      ...formData,
      fechaNacimiento: fechaFormateada,
      fechaNacimientoObj: fechaTemporal
    });
  };

  const validarPaso = () => {
    const nuevosErrores: any = {};

    if (pasoActual === 1) {
      if (!formData.nombre.trim())
        nuevosErrores.nombre = "El nombre es obligatorio";
      if (!formData.apellidoPaterno.trim())
        nuevosErrores.apellidoPaterno = "El apellido paterno es obligatorio";
      if (!formData.apellidoMaterno.trim())
        nuevosErrores.apellidoMaterno = "El apellido materno es obligatorio";
      if (!formData.fechaNacimiento)
        nuevosErrores.fechaNacimiento = "La fecha es obligatoria";
      if (!formData.ciudad) nuevosErrores.ciudad = "La ciudad es obligatoria";
    } else if (pasoActual === 2) {
      if (!formData.email.trim()) {
        nuevosErrores.email = "El email es obligatorio";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        nuevosErrores.email = "Email no válido";
      }
      if (!formData.telefono.trim()) {
        nuevosErrores.telefono = "El teléfono es obligatorio";
      } else if (!/^\d{10}$/.test(formData.telefono)) {
        nuevosErrores.telefono = "Debe tener 10 dígitos";
      }
    } else if (pasoActual === 3) {
      if (!formData.password) {
        nuevosErrores.password = "La contraseña es obligatoria";
      } else if (formData.password.length < 6) {
        nuevosErrores.password = "Mínimo 6 caracteres";
      }
      if (formData.password !== formData.confirmPassword) {
        nuevosErrores.confirmPassword = "Las contraseñas no coinciden";
      }
      if (!formData.aceptaTerminos) {
        nuevosErrores.aceptaTerminos = "Debes aceptar los términos";
      }
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSiguiente = () => {
    if (validarPaso()) {
      setPasoActual(pasoActual + 1);
    }
  };

  const handleAnterior = () => {
    setPasoActual(pasoActual - 1);
  };

  const handleSubmit = () => {
    if (validarPaso()) {
      Alert.alert("¡Registro exitoso!", "Bienvenida a SafeHER", [
        {
          text: "OK",
          onPress: () => router.push("/(tabs)"),
        },
      ]);
    }
  };

  // Componente unificado para el selector de fecha
  const DatePickerComponent = () => {
    if (Platform.OS === 'web') {
      return (
        <input
          type="date"
          value={formData.fechaNacimiento}
          onChange={(e) => handleChange('fechaNacimiento', e.target.value)}
          style={{
            width: '100%',
            padding: 15,
            fontSize: 14,
            borderWidth: 1,
            borderColor: errores.fechaNacimiento ? colores.error : colores.rosaClaro,
            borderRadius: 12,
            backgroundColor: colores.blanco,
            color: colores.gris,
            fontFamily: 'inherit',
          }}
        />
      );
    }

    // Para iOS y Android
    return (
      <View>
        <TouchableOpacity
          style={[
            styles.input,
            styles.dateInput,
            errores.fechaNacimiento && styles.inputError,
          ]}
          onPress={showDatepicker}
        >
          <Text style={formData.fechaNacimiento ? styles.dateText : styles.placeholderText}>
            {formData.fechaNacimiento || "Selecciona tu fecha de nacimiento"}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <View>
            <DateTimePicker
              value={formData.fechaNacimientoObj}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onDateChange}
              maximumDate={new Date()}
            />
            
            {/* Botón de confirmar solo para iOS */}
            {Platform.OS === 'ios' && (
              <TouchableOpacity
                style={styles.confirmDateButton}
                onPress={confirmarFechaiOS}
              >
                <Text style={styles.confirmDateButtonText}>Confirmar fecha</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    );
  };

  // Componente para el selector de ciudad emergente
  const CityPickerModal = () => (
    <Modal
      visible={showCityModal}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowCityModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Selecciona tu ciudad</Text>
            <TouchableOpacity
              onPress={() => {
                setShowCityModal(false);
                setSearchCity("");
              }}
              style={styles.modalCloseButton}
            >
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar ciudad o estado..."
              value={searchCity}
              onChangeText={setSearchCity}
              placeholderTextColor={colores.grisClaro}
            />
            {searchCity.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchCity("")}
                style={styles.clearSearch}
              >
                <Text style={styles.clearSearchText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <FlatList
            data={[]}
            renderItem={null}
            ListHeaderComponent={
              <>
                {ciudadesPorPoblacion.Grande.length > 0 && (
                  <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>
                      🌟 Ciudades principales
                    </Text>
                    {ciudadesPorPoblacion.Grande.map((ciudad) => (
                      <TouchableOpacity
                        key={ciudad.id}
                        style={[
                          styles.cityItem,
                          formData.ciudad === ciudad.id &&
                            styles.cityItemSelected,
                        ]}
                        onPress={() => selectCity(ciudad)}
                      >
                        <View style={styles.cityInfo}>
                          <Text
                            style={[
                              styles.cityName,
                              formData.ciudad === ciudad.id &&
                                styles.cityTextSelected,
                            ]}
                          >
                            {ciudad.nombre}
                          </Text>
                          <Text
                            style={[
                              styles.cityState,
                              formData.ciudad === ciudad.id &&
                                styles.cityTextSelected,
                            ]}
                          >
                            {ciudad.estado}
                          </Text>
                        </View>
                        {formData.ciudad === ciudad.id && (
                          <Text style={styles.checkIcon}>✓</Text>
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {ciudadesPorPoblacion.Mediana.length > 0 && (
                  <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>
                      🏙️ Ciudades medianas
                    </Text>
                    {ciudadesPorPoblacion.Mediana.map((ciudad) => (
                      <TouchableOpacity
                        key={ciudad.id}
                        style={[
                          styles.cityItem,
                          formData.ciudad === ciudad.id &&
                            styles.cityItemSelected,
                        ]}
                        onPress={() => selectCity(ciudad)}
                      >
                        <View style={styles.cityInfo}>
                          <Text
                            style={[
                              styles.cityName,
                              formData.ciudad === ciudad.id &&
                                styles.cityTextSelected,
                            ]}
                          >
                            {ciudad.nombre}
                          </Text>
                          <Text
                            style={[
                              styles.cityState,
                              formData.ciudad === ciudad.id &&
                                styles.cityTextSelected,
                            ]}
                          >
                            {ciudad.estado}
                          </Text>
                        </View>
                        {formData.ciudad === ciudad.id && (
                          <Text style={styles.checkIcon}>✓</Text>
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {ciudadesPorPoblacion.Pequeña.length > 0 && (
                  <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>
                      🏡 Ciudades pequeñas
                    </Text>
                    {ciudadesPorPoblacion.Pequeña.map((ciudad) => (
                      <TouchableOpacity
                        key={ciudad.id}
                        style={[
                          styles.cityItem,
                          formData.ciudad === ciudad.id &&
                            styles.cityItemSelected,
                        ]}
                        onPress={() => selectCity(ciudad)}
                      >
                        <View style={styles.cityInfo}>
                          <Text
                            style={[
                              styles.cityName,
                              formData.ciudad === ciudad.id &&
                                styles.cityTextSelected,
                            ]}
                          >
                            {ciudad.nombre}
                          </Text>
                          <Text
                            style={[
                              styles.cityState,
                              formData.ciudad === ciudad.id &&
                                styles.cityTextSelected,
                            ]}
                          >
                            {ciudad.estado}
                          </Text>
                        </View>
                        {formData.ciudad === ciudad.id && (
                          <Text style={styles.checkIcon}>✓</Text>
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {ciudadesFiltradas.length === 0 && (
                  <View style={styles.noResults}>
                    <Text style={styles.noResultsText}>
                      😕 No se encontraron ciudades
                    </Text>
                    <Text style={styles.noResultsSubtext}>
                      Intenta con otra búsqueda
                    </Text>
                  </View>
                )}
              </>
            }
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.cityList}
          />
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colores.rosaClaro} barStyle="dark-content" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backButtonText}>←</Text>
            </TouchableOpacity>

            <Text style={styles.titulo}>
              Safe<Text style={styles.tituloRosa}>HER</Text>
            </Text>
            <Text style={styles.subtitulo}>Únete a nuestra comunidad</Text>

            {/* Barra de progreso */}
            <View style={styles.progreso}>
              {[1, 2, 3].map((num) => (
                <View key={num} style={styles.progresoItem}>
                  <View
                    style={[
                      styles.pasoNumero,
                      pasoActual >= num && styles.pasoActivo,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pasoNumeroTexto,
                        pasoActual >= num && styles.pasoNumeroTextoActivo,
                      ]}
                    >
                      {num}
                    </Text>
                  </View>
                  {num < 3 && (
                    <View
                      style={[
                        styles.pasoLinea,
                        pasoActual > num && styles.pasoLineaActiva,
                      ]}
                    />
                  )}
                </View>
              ))}
            </View>
          </View>

          <View style={styles.formContainer}>
            {pasoActual === 1 && (
              <View>
                <Text style={styles.pasoTitulo}>Datos personales</Text>

                <View style={styles.campo}>
                  <Text style={styles.label}>👤 Nombre</Text>
                  <TextInput
                    style={[styles.input, errores.nombre && styles.inputError]}
                    value={formData.nombre}
                    onChangeText={(text) => handleChange("nombre", text)}
                    placeholder="Tu nombre"
                  />
                  {errores.nombre && (
                    <Text style={styles.errorTexto}>{errores.nombre}</Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>👥 Apellido paterno</Text>
                  <TextInput
                    style={[
                      styles.input,
                      errores.apellidoPaterno && styles.inputError,
                    ]}
                    value={formData.apellidoPaterno}
                    onChangeText={(text) =>
                      handleChange("apellidoPaterno", text)
                    }
                    placeholder="Apellido paterno"
                  />
                  {errores.apellidoPaterno && (
                    <Text style={styles.errorTexto}>
                      {errores.apellidoPaterno}
                    </Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>👥 Apellido materno</Text>
                  <TextInput
                    style={[
                      styles.input,
                      errores.apellidoMaterno && styles.inputError,
                    ]}
                    value={formData.apellidoMaterno}
                    onChangeText={(text) =>
                      handleChange("apellidoMaterno", text)
                    }
                    placeholder="Apellido materno"
                  />
                  {errores.apellidoMaterno && (
                    <Text style={styles.errorTexto}>
                      {errores.apellidoMaterno}
                    </Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>🎂 Fecha de nacimiento</Text>
                  <DatePickerComponent />
                  {errores.fechaNacimiento && (
                    <Text style={styles.errorTexto}>
                      {errores.fechaNacimiento}
                    </Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>📍 Ciudad</Text>
                  <TouchableOpacity
                    style={[
                      styles.input,
                      styles.dateInput,
                      errores.ciudad && styles.inputError,
                    ]}
                    onPress={() => setShowCityModal(true)}
                  >
                    <Text
                      style={
                        formData.ciudadNombre
                          ? styles.dateText
                          : styles.placeholderText
                      }
                    >
                      {formData.ciudadNombre || "Selecciona tu ciudad"}
                    </Text>
                  </TouchableOpacity>
                  {errores.ciudad && (
                    <Text style={styles.errorTexto}>{errores.ciudad}</Text>
                  )}
                </View>
              </View>
            )}

            {pasoActual === 2 && (
              <View>
                <Text style={styles.pasoTitulo}>Información de contacto</Text>

                <View style={styles.campo}>
                  <Text style={styles.label}>📧 Correo electrónico</Text>
                  <TextInput
                    style={[styles.input, errores.email && styles.inputError]}
                    value={formData.email}
                    onChangeText={(text) => handleChange("email", text)}
                    placeholder="tucorreo@ejemplo.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  {errores.email && (
                    <Text style={styles.errorTexto}>{errores.email}</Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>📱 Teléfono (10 dígitos)</Text>
                  <TextInput
                    style={[
                      styles.input,
                      errores.telefono && styles.inputError,
                    ]}
                    value={formData.telefono}
                    onChangeText={(text) => handleChange("telefono", text)}
                    placeholder="5512345678"
                    keyboardType="phone-pad"
                    maxLength={10}
                  />
                  {errores.telefono && (
                    <Text style={styles.errorTexto}>{errores.telefono}</Text>
                  )}
                </View>
              </View>
            )}

            {pasoActual === 3 && (
              <View>
                <Text style={styles.pasoTitulo}>Configura tu cuenta</Text>

                <View style={styles.campo}>
                  <Text style={styles.label}>🔒 Contraseña</Text>
                  <View style={styles.passwordContainer}>
                    <TextInput
                      style={[
                        styles.input,
                        styles.passwordInput,
                        errores.password && styles.inputError,
                      ]}
                      value={formData.password}
                      onChangeText={(text) => handleChange("password", text)}
                      placeholder="Mínimo 6 caracteres"
                      secureTextEntry={!mostrarPassword}
                    />
                    <TouchableOpacity
                      style={styles.verPassword}
                      onPress={() => setMostrarPassword(!mostrarPassword)}
                    >
                      <Text style={styles.verPasswordTexto}>
                        {mostrarPassword ? "👁️" : "👁️‍🗨️"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {errores.password && (
                    <Text style={styles.errorTexto}>{errores.password}</Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>✓ Confirmar contraseña</Text>
                  <View style={styles.passwordContainer}>
                    <TextInput
                      style={[
                        styles.input,
                        styles.passwordInput,
                        errores.confirmPassword && styles.inputError,
                      ]}
                      value={formData.confirmPassword}
                      onChangeText={(text) =>
                        handleChange("confirmPassword", text)
                      }
                      placeholder="Repite tu contraseña"
                      secureTextEntry={!mostrarConfirmPassword}
                    />
                    <TouchableOpacity
                      style={styles.verPassword}
                      onPress={() =>
                        setMostrarConfirmPassword(!mostrarConfirmPassword)
                      }
                    >
                      <Text style={styles.verPasswordTexto}>
                        {mostrarConfirmPassword ? "👁️" : "👁️‍🗨️"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {errores.confirmPassword && (
                    <Text style={styles.errorTexto}>
                      {errores.confirmPassword}
                    </Text>
                  )}
                </View>

                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() =>
                    handleChange("aceptaTerminos", !formData.aceptaTerminos)
                  }
                >
                  <View
                    style={[
                      styles.checkbox,
                      formData.aceptaTerminos && styles.checkboxChecked,
                    ]}
                  >
                    {formData.aceptaTerminos && (
                      <Text style={styles.checkIcon}>✓</Text>
                    )}
                  </View>
                  <Text style={styles.checkboxLabel}>
                    Acepto los términos y condiciones
                  </Text>
                </TouchableOpacity>
                {errores.aceptaTerminos && (
                  <Text style={styles.errorTexto}>
                    {errores.aceptaTerminos}
                  </Text>
                )}
              </View>
            )}

            <View style={styles.botonesContainer}>
              {pasoActual > 1 && (
                <TouchableOpacity
                  style={styles.btnAnterior}
                  onPress={handleAnterior}
                >
                  <Text style={styles.btnAnteriorTexto}>← Anterior</Text>
                </TouchableOpacity>
              )}

              {pasoActual < 3 ? (
                <TouchableOpacity
                  style={styles.btnSiguiente}
                  onPress={handleSiguiente}
                >
                  <Text style={styles.btnSiguienteTexto}>Siguiente →</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.btnRegistrar}
                  onPress={handleSubmit}
                >
                  <Text style={styles.btnRegistrarTexto}>
                    ✨ Completar registro
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity
              style={styles.linkContainer}
              onPress={() => router.push("/(tabs)")}
            >
              <Text style={styles.linkTexto}>
                ← Volver a la página principal
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <CityPickerModal />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.rosaClaro,
  },
  flex: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: colores.blanco,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: colores.moradoOscuro,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  backButton: {
    marginBottom: 15,
  },
  backButtonText: {
    fontSize: 24,
    color: colores.morado,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "800",
    color: colores.moradoOscuro,
    textAlign: "center",
  },
  tituloRosa: {
    color: colores.morado,
    fontWeight: "400",
  },
  subtitulo: {
    fontSize: 14,
    color: colores.gris,
    textAlign: "center",
    marginTop: 5,
    marginBottom: 20,
  },
  progreso: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  progresoItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  pasoNumero: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colores.grisClaro,
    justifyContent: "center",
    alignItems: "center",
  },
  pasoActivo: {
    backgroundColor: colores.morado,
  },
  pasoNumeroTexto: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.gris,
  },
  pasoNumeroTextoActivo: {
    color: colores.blanco,
  },
  pasoLinea: {
    width: 40,
    height: 2,
    backgroundColor: colores.grisClaro,
    marginHorizontal: 5,
  },
  pasoLineaActiva: {
    backgroundColor: colores.morado,
  },
  formContainer: {
    padding: 20,
  },
  pasoTitulo: {
    fontSize: 22,
    fontWeight: "600",
    color: colores.moradoOscuro,
    marginBottom: 25,
    textAlign: "center",
  },
  campo: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colores.moradoOscuro,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colores.blanco,
    borderWidth: 1,
    borderColor: colores.rosaClaro,
    borderRadius: 12,
    padding: 15,
    fontSize: 14,
    color: colores.gris,
  },
  dateInput: {
    justifyContent: "center",
    minHeight: 50,
  },
  dateText: {
    fontSize: 14,
    color: colores.gris,
  },
  placeholderText: {
    fontSize: 14,
    color: colores.grisClaro,
  },
  inputError: {
    borderColor: colores.error,
  },
  errorTexto: {
    color: colores.error,
    fontSize: 12,
    marginTop: 5,
  },
  confirmDateButton: {
    backgroundColor: colores.morado,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  confirmDateButtonText: {
    color: colores.blanco,
    fontSize: 14,
    fontWeight: '600',
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 50,
  },
  verPassword: {
    position: "absolute",
    right: 15,
    top: 15,
  },
  verPasswordTexto: {
    fontSize: 20,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 20,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colores.morado,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: colores.morado,
  },
  checkIcon: {
    color: colores.blanco,
    fontSize: 16,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 13,
    color: colores.gris,
  },
  botonesContainer: {
    flexDirection: "row",
    gap: 15,
    marginTop: 30,
  },
  btnAnterior: {
    flex: 1,
    backgroundColor: colores.grisClaro,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  btnAnteriorTexto: {
    color: colores.gris,
    fontWeight: "600",
  },
  btnSiguiente: {
    flex: 1,
    backgroundColor: colores.morado,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  btnSiguienteTexto: {
    color: colores.blanco,
    fontWeight: "600",
  },
  btnRegistrar: {
    flex: 1,
    backgroundColor: colores.rosa,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  btnRegistrarTexto: {
    color: colores.blanco,
    fontWeight: "600",
    fontSize: 16,
  },
  linkContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  linkTexto: {
    color: colores.moradoClaro,
    fontSize: 14,
  },
  // Estilos para el modal de ciudades
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: colores.blanco,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colores.rosaClaro,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colores.moradoOscuro,
  },
  modalCloseButton: {
    padding: 5,
  },
  modalCloseText: {
    fontSize: 22,
    color: colores.gris,
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: colores.rosaClaro,
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 12,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
    color: colores.gris,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colores.gris,
    padding: 0,
  },
  clearSearch: {
    padding: 5,
  },
  clearSearchText: {
    fontSize: 16,
    color: colores.blanco,
  },
  cityList: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.morado,
    marginBottom: 10,
    marginTop: 5,
  },
  cityItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: colores.blanco,
    borderRadius: 10,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: colores.rosaClaro,
  },
  cityItemSelected: {
    backgroundColor: colores.morado,
    borderColor: colores.morado,
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.gris,
    marginBottom: 2,
  },
  cityState: {
    fontSize: 12,
    color: colores.grisClaro,
  },
  cityTextSelected: {
    color: colores.blanco,
  },
  noResults: {
    alignItems: "center",
    padding: 40,
  },
  noResultsText: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.gris,
    marginBottom: 5,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: colores.grisClaro,
  },
});