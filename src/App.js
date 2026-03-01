import { useState } from "react";
import {
  Link,
  Route,
  BrowserRouter as Router,
  Routes,
  useNavigate,
} from "react-router-dom";
import "./App.css";
import RegistroUsuaria from "./screens/RegistroUsuariaScreen";

// Componente de la página principal
function PaginaPrincipal() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="pagina-principal">
      {/* BARRA DE NAVEGACIÓN */}
      <nav className="navbar">
        <div className="nav-container">
          {/* Logo */}
          <div className="logo">
            <Link to="/">
              <h1>
                Safe<span className="logo-rosa">HER</span>
              </h1>
            </Link>
          </div>

          {/* Menú hamburguesa (solo en móvil) */}
          <button
            className="menu-hamburguesa"
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            ☰
          </button>

          {/* Enlaces de navegación */}
          <div className={`nav-enlaces ${menuAbierto ? "activo" : ""}`}>
            <a href="#inicio" onClick={() => setMenuAbierto(false)}>
              Inicio
            </a>
            <a href="#caracteristicas" onClick={() => setMenuAbierto(false)}>
              Características
            </a>
            <a href="#contacto" onClick={() => setMenuAbierto(false)}>
              Contacto
            </a>

            {/* Botones en móvil */}
            <div className="nav-botones-movil">
              <button
                className="btn-movil btn-usuaria"
                onClick={() => {
                  navigate("/registro-usuaria");
                  setMenuAbierto(false);
                }}
              >
                👤 Registro Usuaria
              </button>
              <button className="btn-movil btn-vendedora">
                💼 Registro vendedora
              </button>
            </div>
          </div>

          {/* Botones de escritorio */}
          <div className="nav-botones">
            <button
              className="btn-icono"
              title="Iniciar sesión"
              onClick={() => alert("Próximamente...")}
            >
              🔑
            </button>
            <button
              className="btn-vendedora-pequeno"
              onClick={() => alert("Próximamente...")}
            >
              💼 vendedora
            </button>
          </div>
        </div>
      </nav>

      {/* SECCIÓN PRINCIPAL (HERO) */}
      <section id="inicio" className="hero">
        <div className="hero-contenido">
          <div className="hero-texto">
            <h1 className="hero-titulo">
              Tu seguridad,
              <span className="hero-destacado"> nuestra prioridad</span>
            </h1>

            <p className="hero-descripcion">
              SafeHER es la plataforma de seguridad diseñada especialmente para
              mujeres. Conectamos usuarias con vendedoras de productos de
              seguridad.
            </p>

            {/* TARJETAS DE REGISTRO/LOGIN */}
            <div className="tarjetas-auth">
              {/* Tarjeta para usuarias */}
              <div className="tarjeta tarjeta-usuaria">
                <div className="tarjeta-header">
                  <span className="tarjeta-icono">👤</span>
                  <h3>¿Eres usuaria?</h3>
                </div>
                <button
                  className="btn-principal btn-bloque"
                  onClick={() => navigate("/registro-usuaria")}
                >
                  <span>📝</span> Registrarme
                </button>
                <button
                  className="btn-secundario btn-bloque"
                  onClick={() => alert("Próximamente...")}
                >
                  <span>🔑</span> Iniciar sesión
                </button>
              </div>

              {/* Tarjeta para vendedoras */}
              <div className="tarjeta tarjeta-vendedora">
                <div className="tarjeta-header">
                  <span className="tarjeta-icono">💼</span>
                  <h3>¿Eres vendedora?</h3>
                </div>
                <button
                  className="btn-vendedora btn-bloque"
                  onClick={() =>
                    alert("Próximamente registro de vendedoras...")
                  }
                >
                  <span>💼</span> Registrarme como vendedora
                </button>
                <p className="nota-vendedora">
                  ✅ Únete a nuestra red de vendedoras confiables
                </p>
              </div>
            </div>

            {/* Estadísticas rápidas */}
            <div className="estadisticas">
              <div className="estadistica">
                <span className="numero">10K+</span>
                <span className="etiqueta">👤 Usuarias</span>
              </div>
              <div className="estadistica">
                <span className="numero">500+</span>
                <span className="etiqueta">💼 vendedoras</span>
              </div>
              <div className="estadistica">
                <span className="numero">24/7</span>
                <span className="etiqueta">🛡️ Protección</span>
              </div>
            </div>
          </div>

          {/* Imagen decorativa */}
          <div className="hero-imagen">
            <div className="circulo morado"></div>
            <div className="circulo rosa"></div>
            <div className="circulo lila"></div>
            <div className="tarjetas-flotantes">
              <div className="flotante flotante1">🚨 Emergencia</div>
              <div className="flotante flotante2">🛍️ Marketplace</div>
              <div className="flotante flotante3">👥 Comunidad</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN DE CARACTERÍSTICAS */}
      <section id="caracteristicas" className="caracteristicas">
        <h2 className="titulo-seccion">
          ¿Por qué elegir <span className="destacado">SafeHER</span>?
        </h2>

        <div className="grid-caracteristicas">
          <div className="tarjeta-caracteristica">
            <div className="icono-wrapper morado">
              <span className="icono">🚨</span>
            </div>
            <h3>Botón de emergencia</h3>
            <p>Alerta inmediata a tus contactos de confianza</p>
          </div>

          <div className="tarjeta-caracteristica">
            <div className="icono-wrapper rosa">
              <span className="icono">🛍️</span>
            </div>
            <h3>Marketplace seguro</h3>
            <p>Compra productos de vendedoras verificadas</p>
          </div>

          <div className="tarjeta-caracteristica">
            <div className="icono-wrapper lila">
              <span className="icono">👥</span>
            </div>
            <h3>Red de apoyo</h3>
            <p>Conecta con otras mujeres en un espacio seguro</p>
          </div>

          <div className="tarjeta-caracteristica">
            <div className="icono-wrapper morado-claro">
              <span className="icono">📚</span>
            </div>
            <h3>Recursos educativos</h3>
            <p>Accede a guías y consejos de expertas</p>
          </div>
        </div>
      </section>

      {/* SECCIÓN CÓMO FUNCIONA */}
      <section className="como-funciona">
        <h2 className="titulo-seccion">
          Cómo <span className="destacado">funciona</span>
        </h2>

        <div className="pasos">
          <div className="paso">
            <div className="numero-paso">1</div>
            <span className="icono-paso">📝</span>
            <h4>Regístrate</h4>
            <p>En menos de 2 minutos</p>
          </div>
          <div className="paso">
            <div className="numero-paso">2</div>
            <span className="icono-paso">⚙️</span>
            <h4>Configura</h4>
            <p>Tus contactos de confianza</p>
          </div>
          <div className="paso">
            <div className="numero-paso">3</div>
            <span className="icono-paso">🤝</span>
            <h4>Conéctate</h4>
            <p>Con la comunidad</p>
          </div>
          <div className="paso">
            <div className="numero-paso">4</div>
            <span className="icono-paso">🛡️</span>
            <h4>Protégete</h4>
            <p>Con herramientas de seguridad</p>
          </div>
        </div>
      </section>

      {/* SECCIÓN PARA vendedoraS */}
      <section className="para-vendedoras">
        <div className="contenido-vendedoras">
          <h2>¿Eres vendedora de productos de seguridad?</h2>
          <p>
            Únete a nuestra red de vendedoras confiables y llega a miles de
            mujeres que buscan protegerse.
          </p>
          <div className="beneficios">
            <span className="beneficio">✅ Verificación</span>
            <span className="beneficio">✅ Perfil destacado</span>
            <span className="beneficio">✅ Soporte 24/7</span>
          </div>
          <button
            className="btn-vendedora-grande"
            onClick={() => alert("Próximamente registro de vendedoras...")}
          >
            <span>💼</span> Quiero ser vendedora
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-contenido">
          <div className="footer-seccion">
            <h3>
              Safe<span className="logo-rosa">HER</span>
            </h3>
            <p>Protegiendo y empoderando a mujeres</p>
          </div>
          <div className="footer-seccion">
            <h4>Enlaces</h4>
            <a href="#inicio">Inicio</a>
            <a href="#caracteristicas">Características</a>
            <a href="#contacto">Contacto</a>
          </div>
          <div className="footer-seccion">
            <h4>Contacto</h4>
            <p>📧 info@safeher.com</p>
            <p>📞 +52 55 1234 5678</p>
          </div>
          <div className="footer-seccion">
            <h4>Síguenos</h4>
            <div className="sociales">
              <a href="#">📘</a>
              <a href="#">📷</a>
              <a href="#">🐦</a>
            </div>
          </div>
        </div>
        <div className="footer-copyright">
          <p>© 2024 SafeHER. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

// Componente principal con las rutas
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PaginaPrincipal />} />
        <Route path="/registro-usuaria" element={<RegistroUsuaria />} />
        {/* Aquí puedes agregar más rutas después */}
        {/* <Route path="/registro-vendedora" element={<Registrovendedora />} /> */}
        {/* <Route path="/login" element={<Login />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
