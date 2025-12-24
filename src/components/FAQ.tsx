import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

const objections = [
  {
    id: 1,
    emoji: '💰',
    question: '$180 no es muy caro para mi presupuesto como contador?',
    answer: `Analicemos el valor REAL de lo que incluye:

🔹 Hosting Premium: $80-120/año en otros proveedores
🔹 Dominio .com: incluido (normalmente $80-120/año)
🔹 Desarrollo profesional: GRATIS en nuestro paquete
🔹 Copywriting persuasivo que CONVIERTE: GRATIS en nuestro paquete
🔹 Personalización completa: GRATIS en nuestro paquete

➜ CONCLUSIÓN: Otros proveedores cobran $80-120/año SOLO por hosting y dominio. Tú obtienes TODA una máquina de generar clientes.

Solo necesitas 1 cliente nuevo en el año para recuperar la inversión COMPLETA.`,
    color: 'teal'
  },
  {
    id: 2,
    emoji: '📧',
    question: '$39/año no es demasiado solo para correo corporativo?',
    answer: `$39 anuales = $3.25 al mes

¿Cuánto cuesta un café? Aproximadamente $2-3.

Inviertes menos que un café mensual en:
✅ 5 cuentas de email profesionales
✅ Tu marca en cada comunicación
✅ Credibilidad ante clientes empresariales
✅ Cifrado de seguridad
✅ Backup automático

UN SOLO cliente empresarial que ganes (de $500/mes en adelante) recupera la inversión COMPLETA en el año.

¿Cuál es la probabilidad de que consigas 1 cliente extra al año con email profesional?
Nosotros decimos: 100%`,
    color: 'orange'
  },
  {
    id: 3,
    emoji: '💸',
    question: '$200 no es una inversión muy grande de una sola vez?',
    answer: `Entendemos la preocupación. Veamos números:

$200 INCLUYE:
🌐 Landing Page Profesional: valor $180
📧 5 Emails Corporativos: valor $39/año
💼 Copywriting persuasivo
🎯 Propuesta de valor personalizada
⚙️ Hosting + dominio + mantenimiento técnico
🤖 Máquina de generar clientes 24/7

VALOR TOTAL: $219+ 
TÚ PAGAS: $200
AHORRAS: $19 inmediatamente

OTROS PROVEEDORES COBRAN:
• Hosting + dominio: $134-174/año
• Desarrollo: $500+
• Emails: $39/año

CONCLUSIÓN: Es más barato ir todo junto que comprar separado.

ROI: Solo necesitas 2-3 clientes nuevos al año para recuperar la inversión COMPLETA.

¿Es realista conseguir 2-3 clientes nuevos al año con una presencia digital profesional?

Nuestros clientes reportan: SÍ, en el PRIMER MES.`,
    color: 'purple'
  },
  {
    id: 4,
    emoji: '⏰',
    question: 'Y después del primer año qué pasa con mi página?',
    answer: `Buena pregunta. La diferencia CLARA entre nosotros y otros:

OTROS PROVEEDORES:
❌ Anual: $180
❌ Renovación: $180/año
❌ Hosting y dominio: $80-120/año EXTRA
❌ Soporte: Pago adicional
❌ Total anual: $260-300

NOSOTROS:
✅ Pago único: $180
✅ La página es TUYA para SIEMPRE
✅ Sin renovaciones obligatorias
✅ Sin compromisos permanentes
✅ Solo pagas si quieres actualizaciones mayores

RENOVACIÓN ANUAL OPCIONAL:
• Paquete Completo: $200/año (incluye hosting, dominio, emails, mantenimiento)
• Pero NO es obligatorio
• Tu página sigue funcionando aunque no renueves

DIFERENCIA CLAVE: Otros te obligan a pagar cada año o pierdes TODO. Con nosotros, la página es tuya.`,
    color: 'blue'
  },
  {
    id: 5,
    emoji: '🤔',
    question: 'No soy bueno con tecnología. ¿Podré manejar esto?',
    answer: `Esta es una preocupación común. La respuesta: SÍ, absolutamente.

DISEÑADO PARA CONTADORES, NO PROGRAMADORES:
✅ Sin código necesario
✅ Sin conocimientos técnicos requeridos
✅ Editor visual tipo "arrastrar y soltar"
✅ Tutorial en video paso a paso
✅ Soporte técnico incluido

NUESTROS CLIENTES DICEN:
"Si puedes usar WhatsApp, puedes usar nuestra plataforma"

LO QUE PUEDES EDITAR TÚ MISMO:
• Textos y descripciones
• Imágenes
• Información de contacto
• Servicios que ofreces
• Precios
• Testimonios

LO QUE NOSOTROS MANEJAMOS:
• Hosting y servidores
• Seguridad
• Actualizaciones técnicas
• Copias de seguridad automáticas

Tú te enfocas en TU NEGOCIO, nosotros en la tecnología.`,
    color: 'green'
  },
  {
    id: 6,
    emoji: '⏱️',
    question: 'No tengo tiempo para esto ahora. ¿Puedo empezar después?',
    answer: `Entendemos que estás ocupado. Por eso creamos esto:

TIEMPO REAL DE SETUP: 2 minutos

Pero cada día que esperas:
❌ Pierdes clientes potenciales buscando en Google
❌ Tu competencia con presencia digital te gana prospectos
❌ Dejas dinero sobre la mesa

COSTO DE OPORTUNIDAD:
Si captas solo 1 cliente nuevo al mes = $500-1000/mes
En un año = $6,000-12,000

¿Cuánto cuesta esperar "el momento perfecto"?

NUESTRA GARANTÍA:
Setup en 2 minutos. 
Si no tienes 2 minutos hoy, ¿cuándo los tendrás?

ADEMÁS:
Una vez configurado, trabaja 24/7 SIN tu intervención.
Está activo mientras tú duermes, comes o trabajas con clientes.

El mejor momento fue AYER.
El segundo mejor momento es AHORA.`,
    color: 'red'
  },
  {
    id: 7,
    emoji: '🔍',
    question: 'Ya tengo redes sociales. ¿Para qué necesito una página web?',
    answer: `Excelente pregunta. Las redes sociales son importantes, pero:

LIMITACIONES DE REDES SOCIALES:
❌ No eres dueño del contenido (Instagram/Facebook pueden cerrar tu cuenta)
❌ Alcance orgánico cada vez menor (solo 5-10% de tus seguidores te ven)
❌ No apareces en Google cuando alguien busca "contador en [tu ciudad]"
❌ Difícil convertir seguidores en clientes pagos
❌ Contenido desaparece en 24-48 horas

VENTAJAS DE TU PROPIA WEB:
✅ TÚ eres el dueño 100%
✅ Apareces en búsquedas de Google
✅ Disponible 24/7 sin algoritmos que limiten alcance
✅ Credibilidad profesional 10x mayor
✅ Convierte visitantes en leads directamente

LA ESTRATEGIA GANADORA:
Redes sociales → Generan awareness
Tu web → Convierte en clientes

Úsalas juntas. No una u otra.

ESTADÍSTICA CLAVE:
El 89% de ecuatorianos investiga online antes de contratar.
Si no tienes web, no existes en esa búsqueda.`,
    color: 'pink'
  },
  {
    id: 8,
    emoji: '👥',
    question: 'Mi negocio funciona bien solo con referidos. ¿Por qué cambiar?',
    answer: `Los referidos son excelentes. Pero tienen límites:

LIMITACIONES DEL MODELO REFERIDOS:
❌ Crecimiento lento y limitado
❌ Dependes de terceros para nuevos clientes
❌ No escalable
❌ Un mal mes de referidos = Crisis de ingresos

MODELO HÍBRIDO (Referidos + Web):
✅ Referidos siguen llegando
✅ ADEMÁS captas clientes de Google/búsquedas
✅ Crecimiento 2x-3x más rápido
✅ Diversificas fuentes de ingreso
✅ Menos vulnerable a cambios de mercado

CASO REAL:
Contador con solo referidos: 5-8 clientes nuevos/año
Mismo contador + web optimizada: 15-25 clientes nuevos/año

PREGUNTA CRÍTICA:
¿Qué pasa si tu fuente principal de referidos se seca?
¿Tienes un plan B?

Tu web ES ese plan B.
Y en muchos casos, se convierte en tu plan A.`,
    color: 'indigo'
  },
  {
    id: 9,
    emoji: '🛡️',
    question: '¿Qué pasa si no me gusta el resultado final?',
    answer: `Riesgo CERO para ti. Aquí está por qué:

NUESTRAS GARANTÍAS:
✅ Plantillas probadas con cientos de contadores
✅ Vista previa ANTES de publicar
✅ Puedes hacer ajustes ilimitados
✅ Garantía de satisfacción 30 días

SI NO TE GUSTA:
1. Te devolvemos el 100% de tu dinero
2. Sin preguntas incómodas
3. Sin penalizaciones

PERO LA REALIDAD:
Tasa de satisfacción actual: 98%
Devoluciones en 2024: Menos del 2%

¿POR QUÉ TAN ALTA SATISFACCIÓN?
• Plantillas diseñadas específicamente para contadores
• Copywriting persuasivo incluido
• Soporte técnico durante setup
• Ajustes ilimitados

PROCESO:
1. Ves la plantilla antes de comprar (demos disponibles)
2. Apruebas el diseño
3. Publicamos
4. Haces ajustes según necesites

El riesgo está de NUESTRO lado, no del tuyo.`,
    color: 'emerald'
  },
  {
    id: 10,
    emoji: '💼',
    question: 'Soy un contador pequeño. ¿Esto es solo para contadores grandes?',
    answer: `ABSOLUTAMENTE NO. De hecho, es lo opuesto:

PARA QUIÉN ES ESTO:
✅ Contadores independientes
✅ Profesionales recién iniciando
✅ Despachos de 1-5 personas
✅ Contadores que quieren CRECER

PARA QUIÉN NO ES:
❌ Grandes firmas con departamento de marketing
❌ Quienes ya tienen presencia digital sólida

POR QUÉ ES PERFECTO PARA CONTADORES PEQUEÑOS:

1. INVERSIÓN ACCESIBLE
$180 vs $5,000+ de desarrollo custom
Recuperable con 1 cliente

2. COMPETIR CON GRANDES
Misma calidad de diseño que firmas grandes
Sin el costo de firmas grandes

3. NIVELACIÓN DEL CAMPO DE JUEGO
Antes: Solo grandes podían permitirse web profesional
Ahora: Tú también puedes

4. CASO DE ÉXITO TÍPICO:
Contador independiente, 8 clientes mensuales
Después de web: 18 clientes mensuales en 6 meses
ROI: 500%+

VERDAD INCÓMODA:
Los contadores grandes YA tienen presencia digital.
Los pequeños que no actúan, quedan ATRÁS.

Esta es tu oportunidad de competir.`,
    color: 'cyan'
  }
];

export function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-full text-red-700 font-bold text-sm mb-6">
            💡 Resolvemos Tus Objeciones
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            ¿Aún Tienes <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Dudas?</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Estas son las <strong className="text-gray-900">PREOCUPACIONES REALES</strong> de contadores como tú en Ecuador. 
            Lee respuestas honestas y directas basadas en experiencias de nuestros clientes. 
            Si aún tienes dudas, estaremos encantados de ayudarte.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {objections.map((objection) => (
            <div
              key={objection.id}
              className={`bg-white rounded-xl border-2 overflow-hidden transition-all hover:shadow-lg ${
                openId === objection.id 
                  ? 'border-teal-400 shadow-md' 
                  : 'border-gray-200'
              }`}
            >
              <button
                onClick={() => setOpenId(openId === objection.id ? null : objection.id)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-gray-900 pr-8 text-base sm:text-lg">
                  {objection.emoji} {objection.question}
                </span>
                <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  openId === objection.id
                    ? 'bg-teal-600'
                    : 'bg-teal-100'
                }`}>
                  {openId === objection.id ? (
                    <Minus className="w-5 h-5 text-white" />
                  ) : (
                    <Plus className="w-5 h-5 text-teal-600" />
                  )}
                </div>
              </button>

              {openId === objection.id && (
                <div className="px-6 pb-6 pt-2 bg-gray-50">
                  <div className="prose prose-sm max-w-none">
                    <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                      {objection.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 rounded-2xl p-8 border-2 border-teal-200 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            ¿Resolvimos todas tus dudas?
          </h3>
          <p className="text-gray-700 mb-6 text-lg">
            Si aún tienes preguntas, nuestro equipo está listo para ayudarte.
            <br />
            <span className="font-semibold text-teal-700">
              O mejor aún: Empieza ahora y descubre por qué el 98% de nuestros clientes están satisfechos.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register"
              className="px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all uppercase"
            >
              Asegura Tu Página Hoy
            </Link>
            <button className="px-8 py-4 bg-white border-2 border-teal-600 text-teal-700 rounded-xl font-bold hover:bg-teal-50 transition-all">
              Chatear con Asesor
            </button>
          </div>
          
          <p className="mt-6 text-sm text-gray-600 italic">
            ⚡ 150+ contadores activos ya generan clientes 24/7 con su presencia digital
          </p>
        </div>
      </div>
    </section>
  );
}