export function Features() {
  const problems = [
    {
      id: 1,
      emoji: '❌',
      title: 'Pierdes Clientes Todos los Días',
      description: 'Sin presencia digital profesional, estás INVISIBLE ante tus clientes ideales. Cada día que pasa es dinero que no llega a tu bolsillo.'
    },
    {
      id: 2,
      emoji: '📉',
      title: 'Tus Competidores te Roban Clientes',
      description: 'Aparecen primero en Google con páginas que SÍ convierten. Mientras tanto, tus clientes ideales los encuentran a ellos, no a ti.'
    },
    {
      id: 3,
      emoji: '😟',
      title: 'Los Clientes Dudan de Ti',
      description: 'Sin página web profesional, pierden confianza. Solo redes sociales te hace verse como principiante, no como profesional establecido.'
    },
    {
      id: 4,
      emoji: '💤',
      title: 'Tu Negocio Se Detiene Cuando Tú Te Detienes',
      description: 'Dependes 100% del boca a boca. No generas leads mientras duermes. Sin máquina de generación de clientes, estás limitado a tu tiempo.'
    }
  ];

  const solutions = [
    {
      id: 1,
      title: 'Máquina de Generar Clientes 24/7',
      description: 'Tu página convierte visitantes en leads automáticamente, incluso mientras duermes'
    },
    {
      id: 2,
      title: 'Fórmula Probada de Conversión',
      description: 'Copywriting persuasivo diseñado específicamente para contadores. Genera DESEO por tus servicios'
    },
    {
      id: 3,
      title: 'Diferenciación Total',
      description: 'Comunica claramente POR QUÉ elegirte a ti y no a la competencia'
    },
    {
      id: 4,
      title: 'Propuesta de Valor Personalizada',
      description: 'Adaptada específicamente a tu negocio y especialidad contable'
    },
    {
      id: 5,
      title: 'Contacto Instantáneo',
      description: 'Botón WhatsApp flotante + formulario optimizado para máximas conversiones'
    },
    {
      id: 6,
      title: 'Posicionamiento como Experto',
      description: 'Comunica beneficios, no solo servicios. Te posiciona como autoridad en tu nicho'
    },
    {
      id: 7,
      title: 'Credibilidad Instantánea',
      description: 'Los clientes confían más en contadores con presencia digital profesional'
    },
    {
      id: 8,
      title: 'Control Total Sin Dependencia',
      description: 'Tutorial incluido para actualizar contenido tú mismo. Accesos completos, sin bloqueos'
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      {/* SUBSECCIÓN 1: EL PROBLEMA */}
      <div className="max-w-7xl mx-auto mb-20">
        {/* Header Problema */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-red-50 border border-red-200 rounded-full text-red-700 font-semibold text-sm mb-6">
            ⚠️ Sin Presencia Digital
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            El Reto que Enfrentas como Contador
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Reconoce los problemas que te están costando clientes ahora mismo
          </p>
        </div>

        {/* Grid de Problemas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {problems.map((problem) => (
            <div
              key={problem.id}
              className="bg-red-50 border border-red-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{problem.emoji}</div>
              <h3 className="text-base font-bold text-red-800 mb-3">
                {problem.title}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Separador visual */}
      <div className="max-w-7xl mx-auto mb-20">
        <div className="h-px bg-gray-200"></div>
      </div>

      {/* SUBSECCIÓN 2: NUESTRA SOLUCIÓN */}
      <div className="max-w-7xl mx-auto">
        {/* Header Solución */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-teal-50 border border-teal-200 rounded-full text-teal-700 font-semibold text-sm mb-6">
            ✨ Tus Herramientas
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Lo Que Obtienes con Nosotros
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Una solución integral diseñada específicamente para contadores ecuatorianos que quieren generar clientes automáticamente
          </p>
        </div>

        {/* Grid de Soluciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {solutions.map((solution) => (
            <div
              key={solution.id}
              className="bg-teal-50 border border-teal-200 rounded-lg p-5 flex flex-col items-start min-h-[140px] hover:shadow-md transition-shadow"
            >
              <div className="text-2xl text-teal-600 mb-3">✅</div>
              <h3 className="text-sm font-bold text-teal-700 mb-2">
                {solution.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {solution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
