import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useState } from "react";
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
import { colores } from "../../constants/colores";

export default function RegistroVendedorScreen() {
  const [pasoActual, setPasoActual] = useState(1);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmPassword, setMostrarConfirmPassword] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);
  const [searchCity, setSearchCity] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [planSeleccionado, setPlanSeleccionado] = useState(null);

  // Estados para el DatePicker
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [fechaTemporal, setFechaTemporal] = useState(new Date());

  const [formData, setFormData] = useState({
    // Datos personales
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

    // Datos del negocio
    nombreNegocio: "",
    tipoNegocio: "",
    descripcionNegocio: "",
    direccionNegocio: "",
    sitioWeb: "",
    redesSociales: "",

    // Datos de suscripción
    plan: "",
    metodoPago: "",
    numeroTarjeta: "",
    nombreTarjeta: "",
    fechaExpiracion: "",
    cvv: "",
    aceptaTerminos: false,
  });

  const [errores, setErrores] = useState({});

  // Planes de suscripción
  const planesSuscripcion = [
    {
      id: "basico",
      nombre: "Plan Básico",
      precio: "$199",
      periodo: "mes",
      icono: "🌱",
      color: "#4CAF50",
      popular: false,
      caracteristicas: [
        "1 producto destacado",
        "Estadísticas básicas",
        "Soporte por email",
        "Perfil de negocio",
      ],
    },
    {
      id: "profesional",
      nombre: "Plan Profesional",
      precio: "$399",
      periodo: "mes",
      icono: "💼",
      color: colores.morado,
      popular: true,
      caracteristicas: [
        "5 productos destacados",
        "Estadísticas avanzadas",
        "Soporte prioritario",
        "Promociones especiales",
        "Certificación de calidad",
      ],
    },
    {
      id: "premium",
      nombre: "Plan Premium",
      precio: "$699",
      periodo: "mes",
      icono: "👑",
      color: "#FF69B4",
      popular: false,
      caracteristicas: [
        "Productos ilimitados",
        "Estadísticas en tiempo real",
        "Soporte 24/7",
        "Campañas de marketing",
        "Verificación de identidad",
        "Eventos exclusivos",
      ],
    },
  ];

  // Tipos de negocio
  const tiposNegocio = [
    "Ropa y accesorios",
    "Calzado",
    "Bolsas y carteras",
    "Joyería",
    "Cosméticos y cuidado personal",
    "Productos artesanales",
    "Alimentos y bebidas",
    "Servicios de belleza",
    "Bienestar y salud",
    "Otro",
  ];

  const ciudades = [
    { id: "1", nombre: "Ciudad de México", estado: "CDMX" },
    { id: "2", nombre: "Guadalajara", estado: "Jalisco" },
    { id: "3", nombre: "Monterrey", estado: "Nuevo León" },
    { id: "4", nombre: "Puebla", estado: "Puebla" },
    { id: "5", nombre: "Tijuana", estado: "Baja California" },
    { id: "6", nombre: "Cancún", estado: "Quintana Roo" },
    { id: "7", nombre: "Mérida", estado: "Yucatán" },
    { id: "8", nombre: "Querétaro", estado: "Querétaro" },
    { id: "9", nombre: "León", estado: "Guanajuato" },
    { id: "10", nombre: "San Luis Potosí", estado: "San Luis Potosí" },
  ];

  const ciudadesFiltradas = ciudades.filter(
    (ciudad) =>
      ciudad.nombre.toLowerCase().includes(searchCity.toLowerCase()) ||
      ciudad.estado.toLowerCase().includes(searchCity.toLowerCase()),
  );

  const handleChange = (campo, valor) => {
    setFormData({ ...formData, [campo]: valor });
    if (errores[campo]) {
      const nuevosErrores = { ...errores };
      delete nuevosErrores[campo];
      setErrores(nuevosErrores);
    }
  };

  const selectCity = (ciudad) => {
    setFormData({
      ...formData,
      ciudad: ciudad.id,
      ciudadNombre: `${ciudad.nombre}, ${ciudad.estado}`,
    });
    setShowCityModal(false);
    setSearchCity("");
  };

  const selectPlan = (plan) => {
    setPlanSeleccionado(plan);
    handleChange("plan", plan.id);
    setShowPaymentModal(true);
  };

  // Función para mostrar el DatePicker
  const showDatepicker = () => {
    setShowDatePicker(true);
  };

  // Función para manejar el cambio de fecha
  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || formData.fechaNacimientoObj;

    // En iOS, no cerramos automáticamente
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }

    setFechaTemporal(currentDate);

    // Formatear fecha para mostrarla
    const fechaFormateada = currentDate.toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    setFormData({
      ...formData,
      fechaNacimiento: fechaFormateada,
      fechaNacimientoObj: currentDate,
    });
  };

  // Función para confirmar la fecha en iOS
  const confirmarFechaiOS = () => {
    setShowDatePicker(false);
    const fechaFormateada = fechaTemporal.toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    setFormData({
      ...formData,
      fechaNacimiento: fechaFormateada,
      fechaNacimientoObj: fechaTemporal,
    });
  };

  const validarPaso = () => {
    const nuevosErrores = {};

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
      if (!formData.password) {
        nuevosErrores.password = "La contraseña es obligatoria";
      } else if (formData.password.length < 6) {
        nuevosErrores.password = "Mínimo 6 caracteres";
      }
      if (formData.password !== formData.confirmPassword) {
        nuevosErrores.confirmPassword = "Las contraseñas no coinciden";
      }
    } else if (pasoActual === 3) {
      if (!formData.nombreNegocio.trim())
        nuevosErrores.nombreNegocio = "El nombre del negocio es obligatorio";
      if (!formData.tipoNegocio)
        nuevosErrores.tipoNegocio = "Selecciona el tipo de negocio";
      if (!formData.descripcionNegocio.trim())
        nuevosErrores.descripcionNegocio = "La descripción es obligatoria";
      if (!formData.direccionNegocio.trim())
        nuevosErrores.direccionNegocio = "La dirección es obligatoria";
    } else if (pasoActual === 4) {
      if (!formData.plan) {
        nuevosErrores.plan = "Debes seleccionar un plan";
      }
      if (!formData.aceptaTerminos) {
        nuevosErrores.aceptaTerminos =
          "Debes aceptar los términos y condiciones";
      }
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const validarPago = () => {
    const nuevosErrores = {};

    if (!formData.metodoPago) {
      nuevosErrores.metodoPago = "Selecciona un método de pago";
    }
    if (!formData.numeroTarjeta?.replace(/\s/g, "").match(/^\d{16}$/)) {
      nuevosErrores.numeroTarjeta = "Número de tarjeta inválido";
    }
    if (!formData.nombreTarjeta.trim()) {
      nuevosErrores.nombreTarjeta = "Nombre en la tarjeta es obligatorio";
    }
    if (!formData.fechaExpiracion?.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
      nuevosErrores.fechaExpiracion = "Formato MM/AA";
    }
    if (!formData.cvv?.match(/^\d{3,4}$/)) {
      nuevosErrores.cvv = "CVV inválido";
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

  const handleProcesarPago = () => {
    if (validarPago()) {
      setShowPaymentModal(false);
      Alert.alert(
        "¡Suscripción exitosa!",
        `Bienvenido a SafeHER como vendedor ${planSeleccionado?.nombre}`,
        [
          {
            text: "Continuar",
            onPress: () => {
              Alert.alert(
                "¡Registro completado!",
                "Tu cuenta de vendedor ha sido creada. Pronto recibirás un correo de confirmación.",
                [
                  {
                    text: "Ir al panel",
                    onPress: () => router.push("/(tabs)/vendedor"),
                  },
                ],
              );
            },
          },
        ],
      );
    }
  };

  const handleSubmit = () => {
    if (validarPaso()) {
      if (!planSeleccionado) {
        Alert.alert("Error", "Por favor selecciona un plan");
        return;
      }
      Alert.alert(
        "Confirma tu suscripción",
        `Has seleccionado el plan ${planSeleccionado?.nombre} por ${planSeleccionado?.precio}/${planSeleccionado?.periodo}`,
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Proceder al pago",
            onPress: () => setShowPaymentModal(true),
          },
        ],
      );
    }
  };

  // Componente selector de fecha unificado para todas las plataformas
  const DatePickerComponent = () => {
    if (Platform.OS === "web") {
      return (
        <input
          type="date"
          value={formData.fechaNacimiento}
          onChange={(e) => handleChange("fechaNacimiento", e.target.value)}
          style={{
            width: "100%",
            padding: 15,
            fontSize: 14,
            borderWidth: 1,
            borderColor: errores.fechaNacimiento
              ? colores.error
              : colores.rosaClaro,
            borderRadius: 12,
            backgroundColor: colores.blanco,
            color: colores.gris,
            fontFamily: "inherit",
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
          <Text
            style={
              formData.fechaNacimiento
                ? styles.dateText
                : styles.placeholderText
            }
          >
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
            {Platform.OS === "ios" && (
              <TouchableOpacity
                style={styles.confirmDateButton}
                onPress={confirmarFechaiOS}
              >
                <Text style={styles.confirmDateButtonText}>
                  Confirmar fecha
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    );
  };

  // Modal de selección de ciudad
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
              placeholder="Buscar ciudad..."
              value={searchCity}
              onChangeText={setSearchCity}
              placeholderTextColor={colores.grisClaro}
            />
          </View>

          <FlatList
            data={ciudadesFiltradas}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.cityItem,
                  formData.ciudad === item.id && styles.cityItemSelected,
                ]}
                onPress={() => selectCity(item)}
              >
                <View>
                  <Text
                    style={[
                      styles.cityName,
                      formData.ciudad === item.id && styles.cityTextSelected,
                    ]}
                  >
                    {item.nombre}
                  </Text>
                  <Text
                    style={[
                      styles.cityState,
                      formData.ciudad === item.id && styles.cityTextSelected,
                    ]}
                  >
                    {item.estado}
                  </Text>
                </View>
                {formData.ciudad === item.id && (
                  <Text style={styles.checkIcon}>✓</Text>
                )}
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View style={styles.noResults}>
                <Text style={styles.noResultsText}>
                  No se encontraron ciudades
                </Text>
              </View>
            }
            contentContainerStyle={styles.cityList}
          />
        </View>
      </View>
    </Modal>
  );

  // Modal de pago
  const PaymentModal = () => (
    <Modal
      visible={showPaymentModal}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowPaymentModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, styles.paymentModalContent]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Detalles de pago</Text>
            <TouchableOpacity
              onPress={() => setShowPaymentModal(false)}
              style={styles.modalCloseButton}
            >
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          {planSeleccionado && (
            <View
              style={[
                styles.selectedPlanBadge,
                { backgroundColor: planSeleccionado.color + "20" },
              ]}
            >
              <Text style={styles.selectedPlanIcon}>
                {planSeleccionado.icono}
              </Text>
              <View>
                <Text style={styles.selectedPlanName}>
                  {planSeleccionado.nombre}
                </Text>
                <Text style={styles.selectedPlanPrice}>
                  {planSeleccionado.precio}/{planSeleccionado.periodo}
                </Text>
              </View>
            </View>
          )}

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.paymentForm}>
              <Text style={styles.paymentSectionTitle}>Método de pago</Text>

              <View style={styles.paymentMethods}>
                {["Visa", "Mastercard", "American Express"].map((metodo) => (
                  <TouchableOpacity
                    key={metodo}
                    style={[
                      styles.paymentMethod,
                      formData.metodoPago === metodo &&
                        styles.paymentMethodSelected,
                    ]}
                    onPress={() => handleChange("metodoPago", metodo)}
                  >
                    <Text
                      style={[
                        styles.paymentMethodText,
                        formData.metodoPago === metodo &&
                          styles.paymentMethodTextSelected,
                      ]}
                    >
                      {metodo}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              {errores.metodoPago && (
                <Text style={styles.errorTexto}>{errores.metodoPago}</Text>
              )}

              <View style={styles.campo}>
                <Text style={styles.label}>💳 Número de tarjeta</Text>
                <TextInput
                  style={[
                    styles.input,
                    errores.numeroTarjeta && styles.inputError,
                  ]}
                  value={formData.numeroTarjeta}
                  onChangeText={(text) => {
                    const formatted = text
                      .replace(/\s/g, "")
                      .replace(/(\d{4})/g, "$1 ")
                      .trim();
                    handleChange("numeroTarjeta", formatted);
                  }}
                  placeholder="1234 5678 9012 3456"
                  keyboardType="numeric"
                  maxLength={19}
                />
                {errores.numeroTarjeta && (
                  <Text style={styles.errorTexto}>{errores.numeroTarjeta}</Text>
                )}
              </View>

              <View style={styles.campo}>
                <Text style={styles.label}>👤 Nombre en la tarjeta</Text>
                <TextInput
                  style={[
                    styles.input,
                    errores.nombreTarjeta && styles.inputError,
                  ]}
                  value={formData.nombreTarjeta}
                  onChangeText={(text) => handleChange("nombreTarjeta", text)}
                  placeholder="Como aparece en la tarjeta"
                  autoCapitalize="characters"
                />
                {errores.nombreTarjeta && (
                  <Text style={styles.errorTexto}>{errores.nombreTarjeta}</Text>
                )}
              </View>

              <View style={styles.row}>
                <View style={[styles.campo, styles.halfWidth]}>
                  <Text style={styles.label}>📅 Fecha exp.</Text>
                  <TextInput
                    style={[
                      styles.input,
                      errores.fechaExpiracion && styles.inputError,
                    ]}
                    value={formData.fechaExpiracion}
                    onChangeText={(text) => {
                      let formatted = text.replace(/\D/g, "");
                      if (formatted.length >= 2) {
                        formatted =
                          formatted.slice(0, 2) + "/" + formatted.slice(2, 4);
                      }
                      handleChange("fechaExpiracion", formatted);
                    }}
                    placeholder="MM/AA"
                    keyboardType="numeric"
                    maxLength={5}
                  />
                  {errores.fechaExpiracion && (
                    <Text style={styles.errorTexto}>
                      {errores.fechaExpiracion}
                    </Text>
                  )}
                </View>

                <View style={[styles.campo, styles.halfWidth]}>
                  <Text style={styles.label}>🔒 CVV</Text>
                  <TextInput
                    style={[styles.input, errores.cvv && styles.inputError]}
                    value={formData.cvv}
                    onChangeText={(text) =>
                      handleChange("cvv", text.replace(/\D/g, ""))
                    }
                    placeholder="123"
                    keyboardType="numeric"
                    maxLength={4}
                    secureTextEntry
                  />
                  {errores.cvv && (
                    <Text style={styles.errorTexto}>{errores.cvv}</Text>
                  )}
                </View>
              </View>

              <View style={styles.paymentSummary}>
                <Text style={styles.paymentSummaryTitle}>Resumen</Text>
                <View style={styles.paymentSummaryRow}>
                  <Text style={styles.paymentSummaryLabel}>
                    Plan {planSeleccionado?.nombre}
                  </Text>
                  <Text style={styles.paymentSummaryValue}>
                    {planSeleccionado?.precio}
                  </Text>
                </View>
                <View style={styles.paymentSummaryRow}>
                  <Text style={styles.paymentSummaryLabel}>Periodo</Text>
                  <Text style={styles.paymentSummaryValue}>Mensual</Text>
                </View>
                <View
                  style={[styles.paymentSummaryRow, styles.paymentSummaryTotal]}
                >
                  <Text style={styles.paymentSummaryTotalLabel}>
                    Total a pagar
                  </Text>
                  <Text style={styles.paymentSummaryTotalValue}>
                    {planSeleccionado?.precio}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.paymentButton}
                onPress={handleProcesarPago}
              >
                <Text style={styles.paymentButtonText}>
                  💰 Procesar pago de {planSeleccionado?.precio}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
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
            <Text style={styles.subtitulo}>Conviértete en vendedor</Text>

            {/* Barra de progreso */}
            <View style={styles.progreso}>
              {[1, 2, 3, 4].map((num) => (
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
                  {num < 4 && (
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
            <Text style={styles.pasoDescripcion}>
              {pasoActual === 1 && "Datos personales"}
              {pasoActual === 2 && "Cuenta y contacto"}
              {pasoActual === 3 && "Información del negocio"}
              {pasoActual === 4 && "Plan y suscripción"}
            </Text>
          </View>

          <View style={styles.formContainer}>
            {/* Paso 1: Datos personales */}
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

            {/* Paso 2: Cuenta y contacto */}
            {pasoActual === 2 && (
              <View>
                <Text style={styles.pasoTitulo}>Configura tu cuenta</Text>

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
              </View>
            )}

            {/* Paso 3: Información del negocio */}
            {pasoActual === 3 && (
              <View>
                <Text style={styles.pasoTitulo}>Información de tu negocio</Text>

                <View style={styles.campo}>
                  <Text style={styles.label}>🏢 Nombre del negocio</Text>
                  <TextInput
                    style={[
                      styles.input,
                      errores.nombreNegocio && styles.inputError,
                    ]}
                    value={formData.nombreNegocio}
                    onChangeText={(text) => handleChange("nombreNegocio", text)}
                    placeholder="Ej: Boutique María"
                  />
                  {errores.nombreNegocio && (
                    <Text style={styles.errorTexto}>
                      {errores.nombreNegocio}
                    </Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>📋 Tipo de negocio</Text>
                  <View style={styles.tiposNegocioContainer}>
                    {tiposNegocio.map((tipo) => (
                      <TouchableOpacity
                        key={tipo}
                        style={[
                          styles.tipoNegocioOption,
                          formData.tipoNegocio === tipo &&
                            styles.tipoNegocioSelected,
                        ]}
                        onPress={() => handleChange("tipoNegocio", tipo)}
                      >
                        <Text
                          style={[
                            styles.tipoNegocioText,
                            formData.tipoNegocio === tipo &&
                              styles.tipoNegocioTextSelected,
                          ]}
                        >
                          {tipo}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  {errores.tipoNegocio && (
                    <Text style={styles.errorTexto}>{errores.tipoNegocio}</Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>📝 Descripción del negocio</Text>
                  <TextInput
                    style={[
                      styles.input,
                      styles.textArea,
                      errores.descripcionNegocio && styles.inputError,
                    ]}
                    value={formData.descripcionNegocio}
                    onChangeText={(text) =>
                      handleChange("descripcionNegocio", text)
                    }
                    placeholder="Cuéntanos sobre tu negocio, productos, servicios..."
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />
                  {errores.descripcionNegocio && (
                    <Text style={styles.errorTexto}>
                      {errores.descripcionNegocio}
                    </Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>📍 Dirección del negocio</Text>
                  <TextInput
                    style={[
                      styles.input,
                      errores.direccionNegocio && styles.inputError,
                    ]}
                    value={formData.direccionNegocio}
                    onChangeText={(text) =>
                      handleChange("direccionNegocio", text)
                    }
                    placeholder="Calle, número, colonia, CP"
                  />
                  {errores.direccionNegocio && (
                    <Text style={styles.errorTexto}>
                      {errores.direccionNegocio}
                    </Text>
                  )}
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>🌐 Sitio web (opcional)</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.sitioWeb}
                    onChangeText={(text) => handleChange("sitioWeb", text)}
                    placeholder="https://tusitio.com"
                    keyboardType="url"
                    autoCapitalize="none"
                  />
                </View>

                <View style={styles.campo}>
                  <Text style={styles.label}>📱 Redes sociales (opcional)</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.redesSociales}
                    onChangeText={(text) => handleChange("redesSociales", text)}
                    placeholder="Instagram, Facebook, TikTok..."
                  />
                </View>
              </View>
            )}

            {/* Paso 4: Planes y suscripción */}
            {pasoActual === 4 && (
              <View>
                <Text style={styles.pasoTitulo}>Elige tu plan</Text>
                <Text style={styles.planesSubtitulo}>
                  Todos los planes incluyen acceso a la plataforma y
                  herramientas básicas
                </Text>

                <View style={styles.planesContainer}>
                  {planesSuscripcion.map((plan) => (
                    <TouchableOpacity
                      key={plan.id}
                      style={[
                        styles.planCard,
                        formData.plan === plan.id && styles.planCardSelected,
                        { borderColor: plan.color },
                      ]}
                      onPress={() => selectPlan(plan)}
                    >
                      {plan.popular && (
                        <View
                          style={[
                            styles.popularBadge,
                            { backgroundColor: plan.color },
                          ]}
                        >
                          <Text style={styles.popularText}>MÁS POPULAR</Text>
                        </View>
                      )}

                      <View style={styles.planHeader}>
                        <Text style={styles.planIcon}>{plan.icono}</Text>
                        <View>
                          <Text style={styles.planName}>{plan.nombre}</Text>
                          <Text style={styles.planPrice}>
                            {plan.precio}
                            <Text style={styles.planPeriod}>
                              /{plan.periodo}
                            </Text>
                          </Text>
                        </View>
                      </View>

                      <View style={styles.planFeatures}>
                        {plan.caracteristicas.map((caract, index) => (
                          <View key={index} style={styles.featureItem}>
                            <Text style={styles.featureBullet}>•</Text>
                            <Text style={styles.featureText}>{caract}</Text>
                          </View>
                        ))}
                      </View>

                      <View
                        style={[
                          styles.planSelectButton,
                          formData.plan === plan.id &&
                            styles.planSelectButtonSelected,
                          { backgroundColor: plan.color },
                        ]}
                      >
                        <Text style={styles.planSelectButtonText}>
                          {formData.plan === plan.id
                            ? "✓ SELECCIONADO"
                            : "SELECCIONAR"}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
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
                    Acepto los términos y condiciones para vendedores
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

              {pasoActual < 4 ? (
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
                    💳 Continuar al pago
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
      <PaymentModal />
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
  pasoDescripcion: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.morado,
    textAlign: "center",
    marginTop: 10,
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
    width: 30,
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
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  inputError: {
    borderColor: colores.error,
  },
  errorTexto: {
    color: colores.error,
    fontSize: 12,
    marginTop: 5,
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
  confirmDateButton: {
    backgroundColor: colores.morado,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
  },
  confirmDateButtonText: {
    color: colores.blanco,
    fontSize: 14,
    fontWeight: "600",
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
  // Estilos para tipos de negocio
  tiposNegocioContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  tipoNegocioOption: {
    backgroundColor: colores.blanco,
    borderWidth: 1,
    borderColor: colores.rosaClaro,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  tipoNegocioSelected: {
    backgroundColor: colores.morado,
    borderColor: colores.morado,
  },
  tipoNegocioText: {
    fontSize: 13,
    color: colores.gris,
  },
  tipoNegocioTextSelected: {
    color: colores.blanco,
  },
  // Estilos para planes
  planesSubtitulo: {
    fontSize: 14,
    color: colores.gris,
    textAlign: "center",
    marginBottom: 20,
  },
  planesContainer: {
    gap: 20,
  },
  planCard: {
    backgroundColor: colores.blanco,
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    position: "relative",
  },
  planCardSelected: {
    backgroundColor: colores.morado + "10",
    borderWidth: 3,
  },
  popularBadge: {
    position: "absolute",
    top: -12,
    right: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
    zIndex: 1,
  },
  popularText: {
    color: colores.blanco,
    fontSize: 12,
    fontWeight: "bold",
  },
  planHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 15,
  },
  planIcon: {
    fontSize: 40,
  },
  planName: {
    fontSize: 18,
    fontWeight: "700",
    color: colores.moradoOscuro,
  },
  planPrice: {
    fontSize: 24,
    fontWeight: "800",
    color: colores.morado,
  },
  planPeriod: {
    fontSize: 14,
    fontWeight: "400",
    color: colores.gris,
  },
  planFeatures: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  featureBullet: {
    fontSize: 16,
    color: colores.morado,
  },
  featureText: {
    fontSize: 14,
    color: colores.gris,
    flex: 1,
  },
  planSelectButton: {
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    opacity: 0.8,
  },
  planSelectButtonSelected: {
    opacity: 1,
  },
  planSelectButtonText: {
    color: colores.blanco,
    fontWeight: "700",
    fontSize: 14,
  },
  // Estilos para modales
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
  paymentModalContent: {
    maxHeight: "90%",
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
  cityList: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  cityItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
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
    color: colores.gris,
  },
  // Estilos para pago
  selectedPlanBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 12,
  },
  selectedPlanIcon: {
    fontSize: 30,
  },
  selectedPlanName: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.moradoOscuro,
  },
  selectedPlanPrice: {
    fontSize: 14,
    color: colores.gris,
  },
  paymentForm: {
    padding: 20,
  },
  paymentSectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.moradoOscuro,
    marginBottom: 15,
  },
  paymentMethods: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  paymentMethod: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colores.rosaClaro,
    alignItems: "center",
  },
  paymentMethodSelected: {
    backgroundColor: colores.morado,
    borderColor: colores.morado,
  },
  paymentMethodText: {
    fontSize: 13,
    color: colores.gris,
  },
  paymentMethodTextSelected: {
    color: colores.blanco,
  },
  row: {
    flexDirection: "row",
    gap: 15,
  },
  halfWidth: {
    flex: 1,
  },
  paymentSummary: {
    backgroundColor: colores.rosaClaro,
    padding: 15,
    borderRadius: 12,
    marginVertical: 20,
  },
  paymentSummaryTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.moradoOscuro,
    marginBottom: 10,
  },
  paymentSummaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  paymentSummaryLabel: {
    fontSize: 14,
    color: colores.gris,
  },
  paymentSummaryValue: {
    fontSize: 14,
    fontWeight: "500",
    color: colores.moradoOscuro,
  },
  paymentSummaryTotal: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colores.blanco,
  },
  paymentSummaryTotalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: colores.moradoOscuro,
  },
  paymentSummaryTotalValue: {
    fontSize: 18,
    fontWeight: "800",
    color: colores.morado,
  },
  paymentButton: {
    backgroundColor: "#4CAF50",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  paymentButtonText: {
    color: colores.blanco,
    fontSize: 16,
    fontWeight: "700",
  },
});
