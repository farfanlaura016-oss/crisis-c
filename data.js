// Banco de retos. Cada pregunta tiene una sola respuesta correcta.
const BRAND = {
  "title": "EXPEDICIÓN ATLAS",
  "subtitle": "Recupera el mapa de exploración",
  "tagline": "LABORATORIO DE EXPLORACIÓN",
  "accent": "#d1a45b",
  "dark": "#202d26",
  "intro": "Los registros de la expedición están corruptos. Repara los algoritmos y consigue llegar a la cumbre."
};
const LEVELS = [
  {
    "id": 1,
    "name": "Bosque",
    "questions": [
      {
        "id": "C-N1-P1",
        "text": "¿Cuál es un objeto válido en JavaScript?",
        "options": [
          "[1,2]",
          "{nombre: \"Ana\"}",
          "<Text />",
          "let = 2"
        ],
        "correct": 1
      },
      {
        "id": "C-N1-P2",
        "text": "¿Qué evento suele manejar un botón Pressable?",
        "options": [
          "onPress",
          "onHover",
          "onSQL",
          "onInstall"
        ],
        "correct": 0
      },
      {
        "id": "C-N1-P3",
        "text": "¿Qué herramienta ejecuta el servidor de Expo?",
        "options": [
          "npm clean",
          "npx expo start",
          "git commit",
          "node reset"
        ],
        "correct": 1
      },
      {
        "id": "C-N1-P4",
        "text": "¿Qué hook permite efectos y limpieza?",
        "options": [
          "useEffect",
          "useMemo solo",
          "useRef solo",
          "useContext solo"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": 2,
    "name": "Montaña",
    "questions": [
      {
        "id": "C-N2-P1",
        "text": "¿Qué retorna filter sobre un arreglo?",
        "options": [
          "Una copia filtrada",
          "Una cadena siempre",
          "Un número solamente",
          "Un error siempre"
        ],
        "correct": 0
      },
      {
        "id": "C-N2-P2",
        "text": "¿Qué representa el estado en React?",
        "options": [
          "Datos que provocan renderizado",
          "El color del cable",
          "Un archivo binario",
          "Un dominio"
        ],
        "correct": 0
      },
      {
        "id": "C-N2-P3",
        "text": "¿Cuál comparación verifica 5 mayor que 3?",
        "options": [
          "5 < 3",
          "5 >= 9",
          "5 > 3",
          "5 === 3"
        ],
        "correct": 2
      },
      {
        "id": "C-N2-P4",
        "text": "¿Cómo impedir vidas negativas?",
        "options": [
          "Restar sin validar",
          "Usar Math.max(0, vidas - 1)",
          "Sumar 10",
          "Borrar la pantalla"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": 3,
    "name": "Cumbre",
    "questions": [
      {
        "id": "C-N3-P1",
        "text": "¿Qué evento causa un render al cambiar estado?",
        "options": [
          "Actualizar state",
          "Abrir WhatsApp",
          "Cerrar WiFi",
          "Cambiar wallpaper"
        ],
        "correct": 0
      },
      {
        "id": "C-N3-P2",
        "text": "¿Cómo reiniciar un juego correctamente?",
        "options": [
          "Restablecer todas las variables de partida",
          "Solo cambiar botón",
          "Solo cambiar nombre",
          "Solo borrar historial"
        ],
        "correct": 0
      },
      {
        "id": "C-N3-P3",
        "text": "¿Qué implica no mutar estado directamente?",
        "options": [
          "Usar objetos o arreglos nuevos",
          "No usar funciones",
          "No usar estilos",
          "No usar componentes"
        ],
        "correct": 0
      },
      {
        "id": "C-N3-P4",
        "text": "¿Qué caso de prueba valida el final de la partida?",
        "options": [
          "Una entrada válida al inicio",
          "Todas las preguntas respondidas",
          "Elegir un color",
          "Pegar texto"
        ],
        "correct": 1
      }
    ]
  }
];
module.exports = { BRAND, LEVELS };