import { useState } from "react";
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { colores } from "../styles/colores";

const { width } = Dimensions.get("window");

const HomeScreen = ({ navigation }) => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const TarjetaAuth = ({ tipo, titulo, icono, color, onRegistro, onLogin }) => (
    <View
      style={[styles.tarjeta, tipo === "vendedora" && styles.tarjetavendedora]}
    >
      <View style={styles.tarjetaHeader}>
        <Text style={styles.tarjetaIcono}>{icono}</Text>
        <Text
          style={[
            styles.tarjetaTitulo,
            tipo === "vendedora" && styles.textoBlanco,
          ]}
        >
          {titulo}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.btnRegistro,
          tipo === "vendedora" ? styles.btnvendedora : styles.btnPrincipal,
        ]}
        onPress={onRegistro}
      >
        <Text style={styles.btnIcono}>📝</Text>
        <Text
          style={[styles.btnTexto, tipo === "vendedora" && styles.textoBlanco]}
        >
          Registrarme
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.btnLogin,
          tipo === "vendedora" && styles.btnLoginvendedora,
        ]}
        onPress={onLogin}
      >
        <Text style={styles.btnIcono}>🔑</Text>
        <Text
          style={[styles.btnTexto, tipo === "vendedora" && styles.textoBlanco]}
        >
          Iniciar sesión
        </Text>
      </TouchableOpacity>

      {tipo === "vendedora" && (
        <Text style={styles.notavendedora}>
          ✅ Únete a nuestra red de vendedoras confiables
        </Text>
      )}
    </View>
  );

  const TarjetaCaracteristica = ({ icono, titulo, descripcion, color }) => (
    <View style={styles.tarjetaCaracteristica}>
      <View style={[styles.iconoWrapper, { backgroundColor: color }]}>
        <Text style={styles.iconoCaracteristica}>{icono}</Text>
      </View>
      <Text style={styles.caracteristicaTitulo}>{titulo}</Text>
      <Text style={styles.caracteristicaDescripcion}>{descripcion}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colores.rosaClaro} barStyle="dark-content" />

      {/* Navbar */}
      <View style={styles.navbar}>
        <View style={styles.navbarContainer}>
          <Text style={styles.logo}>
            Safe<Text style={styles.logoRosa}>HER</Text>
          </Text>

          <TouchableOpacity
            style={styles.menuHamburguesa}
            onPress={() => setMenuAbierto(!menuAbierto)}
          >
            <Icon name="menu" size={28} color={colores.moradoOscuro} />
          </TouchableOpacity>
        </View>

        {/* Menú desplegable */}
        {menuAbierto && (
          <View style={styles.menuDesplegable}>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuTexto}>Inicio</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuTexto}>Características</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuTexto}>Contacto</Text>
            </TouchableOpacity>

            <View style={styles.menuBotones}>
              <TouchableOpacity
                style={styles.btnMenuUsuaria}
                onPress={() => {
                  setMenuAbierto(false);
                  navigation.navigate("RegistroUsuaria");
                }}
              >
                <Text style={styles.btnMenuTexto}>👤 Registro Usuaria</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnMenuvendedora}>
                <Text style={styles.btnMenuTexto}>💼 Registro vendedora</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.heroContenido}>
            <Text style={styles.heroTitulo}>
              Tu seguridad,{"\n"}
              <Text style={styles.heroDestacado}>nuestra prioridad</Text>
            </Text>

            <Text style={styles.heroDescripcion}>
              SafeHER es la plataforma de seguridad diseñada especialmente para
              mujeres. Conectamos usuarias con vendedoras de productos de
              seguridad.
            </Text>

            {/* Tarjetas de autenticación */}
            <View style={styles.tarjetasContainer}>
              <TarjetaAuth
                tipo="usuaria"
                titulo="¿Eres usuaria?"
                icono="👤"
                color={colores.morado}
                onRegistro={() => navigation.navigate("RegistroUsuaria")}
                onLogin={() => alert("Próximamente...")}
              />

              <TarjetaAuth
                tipo="vendedora"
                titulo="¿Eres vendedora?"
                icono="💼"
                color={colores.rosa}
                onRegistro={() => alert("Próximamente registro vendedoras...")}
                onLogin={() => alert("Próximamente...")}
              />
            </View>

            {/* Estadísticas */}
            <View style={styles.estadisticas}>
              <View style={styles.estadistica}>
                <Text style={styles.numero}>10K+</Text>
                <Text style={styles.etiqueta}>👤 Usuarias</Text>
              </View>
              <View style={styles.estadistica}>
                <Text style={styles.numero}>500+</Text>
                <Text style={styles.etiqueta}>💼 vendedoras</Text>
              </View>
              <View style={styles.estadistica}>
                <Text style={styles.numero}>24/7</Text>
                <Text style={styles.etiqueta}>🛡️ Protección</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Características */}
        <View style={styles.caracteristicas}>
          <Text style={styles.tituloSeccion}>
            ¿Por qué elegir <Text style={styles.destacado}>SafeHER</Text>?
          </Text>

          <View style={styles.gridCaracteristicas}>
            <TarjetaCaracteristica
              icono="🚨"
              titulo="Botón de emergencia"
              descripcion="Alerta inmediata a tus contactos"
              color={colores.morado}
            />
            <TarjetaCaracteristica
              icono="🛍️"
              titulo="Marketplace seguro"
              descripcion="Compra de vendedoras verificadas"
              color={colores.rosa}
            />
            <TarjetaCaracteristica
              icono="👥"
              titulo="Red de apoyo"
              descripcion="Conecta con otras mujeres"
              color={colores.lila}
            />
            <TarjetaCaracteristica
              icono="📚"
              titulo="Recursos educativos"
              descripcion="Guías y consejos de expertas"
              color={colores.moradoClaro}
            />
          </View>
        </View>

        {/* Cómo funciona */}
        <View style={styles.comoFunciona}>
          <Text style={styles.tituloSeccion}>
            Cómo <Text style={styles.destacado}>funciona</Text>
          </Text>

          <View style={styles.pasos}>
            {[
              {
                num: "1",
                icono: "📝",
                titulo: "Regístrate",
                desc: "En menos de 2 minutos",
              },
              {
                num: "2",
                icono: "⚙️",
                titulo: "Configura",
                desc: "Tus contactos de confianza",
              },
              {
                num: "3",
                icono: "🤝",
                titulo: "Conéctate",
                desc: "Con la comunidad",
              },
              {
                num: "4",
                icono: "🛡️",
                titulo: "Protégete",
                desc: "Herramientas de seguridad",
              },
            ].map((paso, index) => (
              <View key={index} style={styles.paso}>
                <View style={styles.numeroPaso}>
                  <Text style={styles.numeroPasoTexto}>{paso.num}</Text>
                </View>
                <Text style={styles.pasoIcono}>{paso.icono}</Text>
                <Text style={styles.pasoTitulo}>{paso.titulo}</Text>
                <Text style={styles.pasoDescripcion}>{paso.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Sección vendedoras */}
        <View style={styles.vendedoras}>
          <View style={styles.contenidovendedora}>
            <Text style={styles.titulovendedoras}>
              ¿Eres vendedora de productos de seguridad?
            </Text>
            <Text style={styles.descripcionvendedoras}>
              Únete a nuestra red de vendedoras confiables y llega a miles de
              mujeres que buscan protegerse.
            </Text>

            <View style={styles.beneficios}>
              {[
                "✅ Verificación",
                "✅ Perfil destacado",
                "✅ Soporte 24/7",
              ].map((ben, index) => (
                <View key={index} style={styles.beneficio}>
                  <Text style={styles.beneficioTexto}>{ben}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={styles.btnvendedoraGrande}
              onPress={() => alert("Próximamente...")}
            >
              <Text style={styles.btnvendedoraxto}>💼 Quiero ser vendedora/Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerContenido}>
            <View style={styles.footerSeccion}>
              <Text style={styles.footerLogo}>
                Safe<Text style={styles.logoRosa}>HER</Text>
              </Text>
              <Text style={styles.footerTexto}>
                Protegiendo y empoderando a mujeres
              </Text>
            </View>

            <View style={styles.footerSeccion}>
              <Text style={styles.footerTitulo}>Contacto</Text>
              <Text style={styles.footerTexto}>📧 info@safeher.com</Text>
              <Text style={styles.footerTexto}>📞 +52 55 1234 5678</Text>
            </View>
          </View>

          <Text style={styles.copyright}>
            © 2024 SafeHER. Todos los derechos reservados.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.rosaClaro,
  },
  navbar: {
    backgroundColor: colores.blanco,
    borderBottomWidth: 1,
    borderBottomColor: colores.rosaClaro,
    zIndex: 1000,
  },
  navbarContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  logo: {
    fontSize: 24,
    fontWeight: "800",
    color: colores.moradoOscuro,
  },
  logoRosa: {
    color: colores.morado,
    fontWeight: "400",
  },
  menuHamburguesa: {
    padding: 5,
  },
  menuDesplegable: {
    backgroundColor: colores.blanco,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colores.rosaClaro,
  },
  menuItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colores.rosaClaro,
  },
  menuTexto: {
    fontSize: 16,
    color: colores.gris,
  },
  menuBotones: {
    marginTop: 15,
    gap: 10,
  },
  btnMenuUsuaria: {
    backgroundColor: colores.morado,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  btnMenuvendedora: {
    backgroundColor: colores.rosa,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  btnMenuTexto: {
    color: colores.blanco,
    fontWeight: "600",
  },
  hero: {
    padding: 20,
  },
  heroContenido: {
    flex: 1,
  },
  heroTitulo: {
    fontSize: 32,
    fontWeight: "800",
    color: colores.moradoOscuro,
    marginBottom: 15,
  },
  heroDestacado: {
    color: colores.morado,
    fontWeight: "600",
  },
  heroDescripcion: {
    fontSize: 14,
    color: colores.gris,
    lineHeight: 22,
    marginBottom: 25,
  },
  tarjetasContainer: {
    gap: 20,
    marginBottom: 30,
  },
  tarjeta: {
    backgroundColor: colores.blanco,
    padding: 20,
    borderRadius: 20,
    shadowColor: colores.moradoOscuro,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  tarjetavendedora: {
    backgroundColor: colores.moradoClaro,
  },
  tarjetaHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
  },
  tarjetaIcono: {
    fontSize: 28,
  },
  tarjetaTitulo: {
    fontSize: 18,
    fontWeight: "600",
    color: colores.moradoOscuro,
  },
  textoBlanco: {
    color: colores.blanco,
  },
  btnRegistro: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  btnPrincipal: {
    backgroundColor: colores.moradoOscuro,
  },
  btnvendedora: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 2,
    borderColor: colores.blanco,
  },
  btnLogin: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: colores.blanco,
    borderWidth: 2,
    borderColor: colores.morado,
  },
  btnLoginvendedora
    backgroundColor: "transparent",
    bordervendedora
  },
  btnIcono: {
    fontSize: 16,
  },
  btnTexto: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.moradoOscuro,
  },
  notavendedora: {
    fontSize: 12,
    covendedoras.blanco,
    textAlign: "center",
    marginTop: 10,
    opacity: 0.9,
  },
  estadisticas: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  estadistica: {
    alignItems: "center",
  },
  numero: {
    fontSize: 24,
    fontWeight: "800",
    color: colores.moradoOscuro,
  },
  etiqueta: {
    fontSize: 12,
    color: colores.gris,
  },
  caracteristicas: {
    padding: 20,
    backgroundColor: colores.blanco,
  },
  tituloSeccion: {
    fontSize: 24,
    fontWeight: "700",
    color: colores.moradoOscuro,
    textAlign: "center",
    marginBottom: 30,
  },
  destacado: {
    color: colores.morado,
  },
  gridCaracteristicas: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  tarjetaCaracteristica: {
    width: (width - 50) / 2,
    backgroundColor: colores.blanco,
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    shadowColor: colores.moradoOscuro,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  iconoWrapper: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  iconoCaracteristica: {
    fontSize: 24,
    color: colores.blanco,
  },
  caracteristicaTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.moradoOscuro,
    marginBottom: 5,
  },
  caracteristicaDescripcion: {
    fontSize: 12,
    color: colores.gris,
    lineHeight: 18,
  },
  comoFunciona: {
    padding: 20,
    backgroundColor: colores.rosaClaro,
  },
  pasos: {
    gap: 15,
  },
  paso: {
    backgroundColor: colores.blanco,
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
  },
  numeroPaso: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colores.morado,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  numeroPasoTexto: {
    color: colores.blanco,
    fontWeight: "bold",
  },
  pasoIcono: {
    fontSize: 30,
    marginBottom: 5,
  },
  pasoTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.moradoOscuro,
    marginBottom: 3,
  },
  pasoDescripcion: {
    fontSize: 12,
    color: colores.gris,
  },
  vendedoras: {
    padding: 20,
    vendedorarundColor: colores.blanco,
  },
  contenidovendedoras: {
    backgroundColor: colores.lila,
    padding: 30,
    borderRadius: 30,
    alignItems: "center",
  },
  titulovendedoras: {
    fontSize: 20,
    fontWeight: "700",
    color: colores.blanco,
    textAlign: "center",
    marginBottom: 15,
  },
  descripcionvendedoras: {
    fontSize: 14,
    color: colores.blanco,
    textAlign: "center",
    marginBottom: 20,
    opacity: 0.9,
  },
  beneficios: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: 25,
  },
  beneficio: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  beneficioTexto: {
    color: colores.blanco,
    fontSize: 12,
  },
  btnvendedora: {
    backgroundColor: colores.blanco,
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 25,
  },
  btnvendedoraexto: {
    color: colores.moradoOscuro,
    fontWeight: "600",
    fontSize: 16,
  },
  footer: {
    backgroundColor: colores.moradoOscuro,
    padding: 20,
  },
  footerContenido: {
    gap: 20,
    marginBottom: 20,
  },
  footerSeccion: {
    gap: 5,
  },
  footerLogo: {
    fontSize: 20,
    fontWeight: "800",
    color: colores.blanco,
    marginBottom: 5,
  },
  footerTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: colores.blanco,
    marginBottom: 5,
  },
  footerTexto: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
  },
  copyright: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    textAlign: "center",
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
  },
});

export default HomeScreen;
