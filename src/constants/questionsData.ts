import { Question } from '../types/gameTypes';

export const STATIC_QUESTIONS: Question[] = [
  // Nivel Básico (Level 1)
  {
    id: 'q1_1',
    questionText: '¿Cuál de las siguientes habilidades es más importante para un trabajo en equipo efectivo?',
    options: ['Competitividad', 'Comunicación', 'Individualismo', 'Dominio'],
    correctAnswerIndex: 1,
    level: 1,
    points: 100,
  },
  {
    id: 'q1_2',
    questionText: 'Si tienes una tarea urgente y otra importante, ¿cuál deberías priorizar primero?',
    options: ['La urgente', 'La importante', 'Ambas al mismo tiempo', 'Delegar ambas'],
    correctAnswerIndex: 1, // Importante suele ser más estratégica a largo plazo
    level: 1,
    points: 100,
  },
  {
    id: 'q1_3',
    questionText: '¿Qué significa "proactividad" en el ámbito laboral?',
    options: ['Esperar instrucciones', 'Tomar la iniciativa', 'Evitar problemas', 'Seguir la corriente'],
    correctAnswerIndex: 1,
    level: 1,
    points: 100,
  },

  // Nivel Intermedio (Level 2)
  {
    id: 'q2_1',
    questionText: 'Estás liderando un proyecto y un miembro del equipo no cumple con sus plazos. ¿Cuál es la mejor primera acción?',
    options: [
      'Asignar su tarea a otro miembro',
      'Ignorarlo y esperar que mejore',
      'Hablar con él en privado para entender la situación',
      'Reportarlo a la gerencia inmediatamente',
    ],
    correctAnswerIndex: 2,
    level: 2,
    points: 150,
  },
  {
    id: 'q2_2',
    questionText: 'En una negociación, ¿qué estrategia es más probable que conduzca a un acuerdo beneficioso para ambas partes?',
    options: [
      'Ganar a toda costa',
      'Ceder en todo',
      'Buscar soluciones de "ganar-ganar"',
      'Manipular la información',
    ],
    correctAnswerIndex: 2,
    level: 2,
    points: 150,
  },
  {
    id: 'q2_3',
    questionText: '¿Cuál es un indicador clave de una buena gestión del tiempo?',
    options: [
      'Trabajar muchas horas extras',
      'Completar tareas importantes antes de la fecha límite',
      'Tener una agenda llena de reuniones',
      'Responder correos electrónicos al instante',
    ],
    correctAnswerIndex: 1,
    level: 2,
    points: 150,
  },

  // Nivel Avanzado (Level 3)
  {
    id: 'q3_1',
    questionText: 'Tu empresa está considerando una nueva tecnología disruptiva. ¿Cuál es el enfoque más estratégico para evaluarla?',
    options: [
      'Adoptarla inmediatamente para no quedarse atrás',
      'Ignorarla hasta que sea un estándar de la industria',
      'Realizar un análisis de costo-beneficio y un piloto a pequeña escala',
      'Esperar a que la competencia la implemente primero',
    ],
    correctAnswerIndex: 2,
    level: 3,
    points: 200,
  },
  {
    id: 'q3_2',
    questionText: '¿Qué principio es fundamental para fomentar una cultura de innovación en una organización?',
    options: [
      'Castigar los errores rápidamente',
      'Fomentar la experimentación y aprender del fracaso',
      'Mantener la jerarquía estricta',
      'Recompensar solo los éxitos rotundos',
    ],
    correctAnswerIndex: 1,
    level: 3,
    points: 200,
  },
  {
    id: 'q3_3',
    questionText: 'Como líder, ¿cómo manejarías la resistencia al cambio dentro de tu equipo ante una nueva iniciativa importante?',
    options: [
      'Imponer el cambio sin discusión',
      'Ignorar la resistencia y seguir adelante',
      'Comunicar claramente los beneficios, escuchar preocupaciones y ofrecer apoyo',
      'Despedir a los miembros resistentes',
    ],
    correctAnswerIndex: 2,
    level: 3,
    points: 200,
  },
];
