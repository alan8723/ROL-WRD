import './Inicio.css';

export function Inicio({ onNavegar }) {
  return (
    <div className="contenedor-inicio">
      <header>
        <h1>SISTEMA IX</h1>
        <p className="subtitulo-inicio">Un universo de rol táctico, magia y leyenda</p>
      </header>

      <main>
        <section className="descripcion-inicio">
          <p>
            Bienvenido viajero. Aquí comienza tu leyenda en el planeta IX. Forja tu héroe,
            combina razas ancestrales con rasgos únicos y prepárate para enfrentar los peligros
            que aguardan en cada campaña.
          </p>
          <p>
            Diseña tu personaje con cálculo automático de atributos, recursos y equipamiento
            inicial, y prepárate para entrar en la mesa virtual.
          </p>
        </section>

        <section className="pilares-juego">
          <div className="pilar-card">
            <h3>1. Forja tu Héroe</h3>
            <p>
              Elige entre Ángeles, Demonios, Elfos, Kenko o Enanos, define tu clase y personaliza
              hasta 5 rasgos únicos.
            </p>
          </div>
          <div className="pilar-card">
            <h3>2. Sistema Ágil</h3>
            <p>
              Atributos y subatributos interconectados con cálculo automático de Vida, Maná, dotes
              y equipo de trasfondo.
            </p>
          </div>
          <div className="pilar-card">
            <h3>3. Sala de Juego</h3>
            <p>
              Próximamente: mesa virtual sincronizada con pantalla de Master, campañas jugables y
              bestiario integrado.
            </p>
          </div>
        </section>

        <div className="botones-accion">
          <button
            type="button"
            className="btn-inicio btn-primario-ix"
            onClick={() => onNavegar('personaje')}
          >
            Crear Personaje
          </button>
          <button
            type="button"
            className="btn-inicio btn-secundario-ix"
            onClick={() => onNavegar('sala')}
          >
            Ir a la Sala de Juego
          </button>
        </div>
      </main>
    </div>
  );
}
