import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colores } from '../styles/colores';

const RegistroUsuariaScreen = ({ navigation }) => {
  const [pasoActual, setPasoActual] = useState(1);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmPassword, setMostrarConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    telefono: '',
    password: '',
    confirmPassword: '',
    fechaNacimiento: '',
    ciudad: '',
    aceptaTerminos: false,
  });

  const [errores, setErrores] = useState({});

  const ciudades = [
    'Ciudad de México',
    'Guadalajara',
    'Monterrey',
    'Puebla',
    'Tijuana',
  ];

  const handleChange = (campo, valor) => {
    setFormData({ ...formData, [campo]: valor });
    if (errores[campo]) {
      setErrores({ ...errores, [campo]: '' });
    }
  };

  const validarPaso = () => {
    const nuevosErrores = {};

    if (pasoActual === 1) {
      if (!formData.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio';
      if (!formData.apellidos.trim()) nuevosErrores.apellidos = 'Los apellidos son obligatorios';
      if (!formData.fechaNacimiento) nuevosErrores.fechaNacimiento = 'La fecha es obligatoria';
      if (!formData.ciudad) nuevosErrores.ciudad = 'La ciudad es obligatoria';
    } else if (pasoActual === 2) {
      if (!formData.email.trim()) {
        nuevosErrores.email = 'El email es obligatorio';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        nuevosErrores.email = 'Email no válido';
      }
      if (!formData.telefono.trim()) {
        nuevosErrores.telefono = 'El teléfono es obligatorio';
      } else if (!/^\d{10}$/.test(formData.telefono)) {
        nuevosErrores.telefono = 'Debe tener 10 dígitos';
      }
    } else if (pasoActual === 3) {
      if (!formData.password) {
        nuevosErrores.password = 'La contraseña es obligatoria';
      } else if (formData.password.length < 6) {
        nuevosErrores.password = 'Mínimo 6 caracteres';
      }
      if (formData.password !== formData.confirmPassword) {
        nuevosErrores.confirmPassword = 'Las contraseñas no coinciden';
      }
      if (!formData.aceptaTerminos) {
        nuevosErrores.aceptaTerminos = 'Debes aceptar los términos';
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
      Alert.alert(
        '¡Registro exitoso!',
        'Bienvenida a SafeHER',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Home'),
          },
        ]
      );
    }
  };

  const Paso1 = () => (
    <View style={styles.pasoContenido}>
      <Text style={styles.pasoTitulo}>Datos personales</Text>

      <View style={styles.campo}>
        <Text style={styles.label}>
          <Text style={styles.labelIcono}>👤</Text> Nombre
        </Text>
        <TextInput
          style={[styles.input, errores.nombre && styles.inputError]}
          value={formData.nombre}
          onChangeText={(text) => handleChange('nombre', text)}
          placeholder="Tu nombre"
        />
        {errores.nombre && <Text style={styles.errorTexto}>{errores.nombre}</Text>}
      </View>

      <View style={styles.campo}>
        <Text style={styles.label}>
          <Text style={styles.labelIcono}>👥</Text> Apellidos
        </Text>
        <TextInput
          style={[styles.input, errores.apellidos && styles.inputError]}
          value={formData.apellidos}
          onChangeText={(text) => handleChange('apellidos', text)}
          placeholder="Tus apellidos"
        />
        {errores.apellidos && <Text style={styles.errorTexto}>{errores.apellidos}</Text>}
      </View>

      <View style={styles.campo}>
        <Text style={styles.label}>
          <Text style={styles.labelIcono}>🎂</Text> Fecha de nacimiento
        </Text>
        <TextInput
          style={[styles.input, errores.fechaNacimiento && styles.inputError]}
          value={formData.fechaNacimiento}
          onChangeText={(text) => handleChange('fechaNacimiento', text)}
          placeholder="DD/MM/AAAA"
        />
        {errores.fechaNacimiento && <Text style={styles.errorTexto}>{errores.fechaNacimiento}</Text>}
      </View>

      <View style={styles.campo}>
        <Text style={styles.label}>
          <Text style={styles.labelIcono}>📍</Text> Ciudad
        </Text>
        <View style={styles.pickerContainer}>
          {ciudades.map((ciudad) => (
            <TouchableOpacity
              key={ciudad}
              style={[
                styles.ciudadOption,
                formData.ciudad === ciudad && styles.ciudadOptionSelected,
              ]}
              onPress={() => handleChange('ciudad', ciudad)}
            >
              <Text
                style={[
                  styles.ciudadTexto,
                  formData.ciudad === ciudad && styles.ciudadTextoSelected,
                ]}
              >
                {ciudad}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {errores.ciudad && <Text style={styles.errorTexto}>{errores.ciudad}</Text>}
      </View>
    </View>
  );

  const Paso2 = () => (
    <View style={styles.pasoContenido}>
      <Text style={styles.pasoTitulo}>Información de contacto</Text>

      <View style={styles.campo}>
        <Text style={styles.label}>
          <Text style={styles.labelIcono}>📧</Text> Correo electrónico
        </Text>
        <TextInput
          style={[styles.input, errores.email && styles.inputError]}
          value={formData.email}
          onChangeText={(text) => handleChange('email', text)}
          placeholder="tucorreo@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errores.email && <Text style={styles.errorTexto}>{errores.email}</Text>}
      </View>

      <View style={styles.campo}>
        <Text style={styles.label}>
          <Text style={styles.labelIcono}>📱</Text> Teléfono (10 dígitos)
        </Text>
        <TextInput
          style={[styles.input, errores.telefono && styles.inputError]}
          value={formData.telefono}
          onChangeText={(text) => handleChange('telefono', text)}
          placeholder="5512345678"
          keyboardType="phone-pad"
          maxLength={10}
        />
        {errores.telefono && <Text style={styles.errorTexto}>{errores.telefono}</Text>}
      </View>
    </View>
  );

  const Paso3 = () => (
    <View style={styles.pasoContenido}>
      <Text style={styles.pasoTitulo}>Configura tu cuenta</Text>

      <View style={styles.campo}>
        <Text style={styles.label}>
          <Text style={styles.labelIcono}>🔒</Text> Contraseña
        </Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, styles.passwordInput, errores.password && styles.inputError]}
            value={formData.password}
            onChangeText={(text) => handleChange('password', text)}
            placeholder="Mínimo 6 caracteres"
            secureTextEntry={!mostrarPassword}
          />
          <TouchableOpacity
            style={styles.verPassword}
            onPress={() => setMostrarPassword(!mostrarPassword)}
          >
            <Icon
              name={mostrarPassword ? 'visibility' : 'visibility-off'}
              size={24}
              color={colores.morado}
            />
          </TouchableOpacity>
        </View>
        {errores.password && <Text style={styles.errorTexto}>{errores.password}</Text>}
      </View>

      <View style={styles.campo}>
        <Text style={styles.label}>
          <Text style={styles.labelIcono}>✓</Text> Confirmar contraseña
        </Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, styles.passwordInput, errores.confirmPassword && styles.inputError]}
            value={formData.confirmPassword}
            onChangeText={(text) => handleChange('confirmPassword', text)}
            placeholder="Repite tu contraseña"
            secureTextEntry={!mostrarConfirmPassword}
          />
          <TouchableOpacity
            style={styles.verPassword}
            onPress={() => setMostrarConfirmPassword(!mostrarConfirmPassword)}
          >
            <Icon
              name={mostrarConfirmPassword ? 'visibility' : 'visibility-off'}
              size={24}
              color={colores.morado}
            />
          </TouchableOpacity>
        </View>
        {errores.confirmPassword && <Text style={styles.errorTexto}>{errores.confirmPassword}</Text>}
      </View>

      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => handleChange('aceptaTerminos', !formData.aceptaTerminos)}
      >
        <View style={[styles.checkbox, formData.aceptaTerminos && styles.checkboxChecked]}>
          {formData.aceptaTerminos && <Icon name="check" size={16} color={colores.blanco} />}
        </View>
        <Text style={styles.checkboxLabel}>
          Acepto los términos y condiciones y la política de privacidad
        </Text>
      </TouchableOpacity>
      {errores.aceptaTerminos && <Text style={styles.errorTexto}>{errores.aceptaTerminos}</Text>}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colores.rosaClaro} barStyle="dark-content" />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Icon name="arrow-back" size={24} color={colores.moradoOscuro} />
            </TouchableOpacity>
            
            <Text style={styles.titulo}>
              Safe<Text style={styles.tituloRosa}>HER</Text>
            </Text>
            <Text style={styles.subtitulo}>Únete a nuestra comunidad</Text>

            <View style={styles.progreso}>
              {[1, 2, 3].map((num) => (
                <React.Fragment key={num}>
                  <View style={[styles.pasoIndicator, pasoActual