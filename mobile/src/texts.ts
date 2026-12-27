/**
 * Todos los textos visibles de la app, centralizados.
 * Para cambiar cualquier texto: edita este archivo y listo.
 */

export const T = {
  common: {
    confirm: 'Confirmar',
    cancel: 'Cancelar',
    save: 'Guardar',
    close: 'Cerrar',
    yes: 'Sí',
    months: [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
    ],
    monthsShort: ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],
    weekdaysShort: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  },

  screenTitles: {
    home: 'Inicio',
    catalogo: 'Ejercicios',
    ejercicioDetalle: 'Detalle',
    rutinasList: 'Mis rutinas',
    rutinaDetalle: 'Rutina',
    registrarSerie: 'Registrar serie',
    progresoEjercicio: 'Progreso',
    mediciones: 'Mediciones',
    medicionForm: 'Nueva medición',
    perfil: 'Mi perfil',
    asistencia: 'Asistencia',
    legal: 'Aviso importante',
    register: 'Crear cuenta',
  },

  login: {
    title: 'Gym App',
    subtitle: 'Dale candela, asere',
    usernamePlaceholder: 'Usuario',
    passwordPlaceholder: 'Contraseña',
    submit: 'Entrar',
    noAccount: '¿No tienes cuenta? Regístrate',
    errors: {
      emptyFields: 'Pon usuario y contraseña',
      loginFailed: 'No se pudo entrar',
    },
  },

  register: {
    title: 'Crear cuenta',
    usernamePlaceholder: 'Usuario',
    passwordPlaceholder: 'Contraseña (mínimo 6)',
    submit: 'Registrarme',
    back: 'Ya tengo cuenta — volver',
    errors: {
      shortUsername: 'Usuario muy corto (mínimo 3 caracteres)',
      shortPassword: 'Contraseña muy corta (mínimo 6 caracteres)',
      registerFailed: 'No se pudo registrar',
    },
  },

  home: {
    greeting: (username: string) => `¿Qué bolá, ${username}?`,
    subtitle: 'Aquí empieza la fiesta',
    bannerNever: '📏 Aún no te has medido. ¡Empieza hoy!',
    bannerOld: (days: number) => `📏 Hace ${days} días que no te mides`,
    imcLabel: 'TU IMC',
    imcWeight: (kg: number) => `Peso actual: ${kg} kg`,
    imcSee: 'Ver',
    cards: {
      catalogo: {
        title: 'Catálogo de ejercicios',
        sub: '50 ejercicios con técnica explicada',
      },
      rutinas: {
        title: 'Mis rutinas',
        sub: 'Crea y organiza tus entrenamientos',
      },
      registrar: {
        title: 'Registrar serie',
        sub: 'Apunta tu peso y reps',
      },
      mediciones: {
        title: 'Mediciones',
        sub: 'Lleva el control de tu cuerpo',
      },
      asistencia: {
        title: 'Asistencia',
        sub: 'Marca los días que entrenaste',
      },
      perfil: {
        title: 'Mi perfil',
        sub: 'Peso, altura, fecha de nacimiento',
      },
    },
    logout: 'Cerrar sesión',
  },

  catalogo: {
    errorLoading: 'Error cargando catálogo',
    errorHint: '¿Está uvicorn corriendo en el puerto 8000 con --host 0.0.0.0?',
  },

  ejercicioDetalle: {
    howToTitle: 'Cómo se hace',
    correctTitle: '¿Lo estás haciendo bien?',
  },

  rutinasList: {
    empty: 'No tienes rutinas todavía. Púlsale al botón de abajo para crear una.',
    fab: '+ Nueva rutina',
    modalTitle: 'Nueva rutina',
    namePlaceholder: 'Nombre (ej. Full body 4 días)',
    dayCount: (n: number) => (n === 1 ? '1 día' : `${n} días`),
    create: 'Crear',
    confirmDelete: (name: string) => `¿Eliminar "${name}"?`,
    errors: {
      nameTooShort: 'Nombre muy corto (mínimo 3)',
      createFailed: 'No se pudo crear',
      deleteFailed: 'No se pudo eliminar',
      loadFailed: 'Error cargando rutinas',
    },
  },

  rutinaDetalle: {
    dayTitle: (n: number) => `Día ${n}`,
    emptyDay: 'Sin ejercicios todavía',
    addExercise: '+ Añadir ejercicio',
    addDay: '+ Añadir día',
    deleteRoutine: 'Eliminar rutina',
    exerciseFallback: (id: number) => `Ejercicio #${id}`,
    confirmDeleteDay: '¿Eliminar este día y todos sus ejercicios?',
    confirmDeleteRoutine: (name: string) => `¿Eliminar la rutina "${name}"?`,
    picker: {
      title: (n: number) => `Añadir al Día ${n}`,
      search: 'Buscar ejercicio...',
    },
    menu: {
      record: '🏆 Récord',
      noRecords: 'Sin registros',
      registerSerie: 'Registrar serie',
      seeProgress: 'Ver progreso',
      editObjectives: 'Editar objetivos',
    },
    objectives: {
      title: 'Objetivos',
      seriesLabel: 'Series objetivo',
      repsLabel: 'Repeticiones objetivo',
      seriesPlaceholder: 'ej. 4',
      repsPlaceholder: 'ej. 8',
    },
    objectivesSummary: (s: number | null, r: number | null): string | null => {
      if (s != null && r != null) return `${s}×${r}`;
      if (s != null) return `${s} series`;
      if (r != null) return `${r} reps`;
      return null;
    },
    recordKg: (kg: number) => `${kg} kg`,
    errors: {
      loadFailed: 'Error cargando rutina',
      addDay: 'No se pudo añadir día',
      removeDay: 'No se pudo eliminar día',
      addExercise: 'No se pudo añadir ejercicio',
      removeExercise: 'No se pudo quitar ejercicio',
      saveObjectives: 'No se pudo guardar',
      deleteRoutine: 'No se pudo eliminar rutina',
    },
  },

  registrarSerie: {
    recordCurrent: (kg: number) => `🏆 Récord actual: ${kg} kg`,
    noRecords: 'Sin registros todavía — ¡este es el primero!',
    labels: {
      weight: 'Peso (kg)',
      reps: 'Repeticiones',
      sets: 'Series',
      notes: 'Notas (opcional)',
    },
    placeholders: {
      weight: 'ej. 80',
      reps: 'ej. 8',
      sets: 'ej. 4',
      notes: 'ej. Me sentí fuerte, subir 2.5 kg la próxima',
    },
    errors: {
      invalidWeight: 'Peso inválido',
      invalidReps: 'Repeticiones inválidas',
      invalidSets: 'Series inválidas',
      saveFailed: 'No se pudo guardar',
    },
  },

  progreso: {
    recordLabel: '🏆 RÉCORD',
    noRecord: '—',
    noRecordsMeta: 'Aún no hay registros',
    stats: {
      sessions: 'Sesiones',
      first: 'Primera',
      last: 'Última',
    },
    addBtn: '+ Registrar nueva serie',
    historyTitle: 'Historial',
    emptyHistory: 'Sin registros todavía',
    errorLoading: 'Error cargando historial',
  },

  mediciones: {
    imcLabel: 'IMC ACTUAL',
    currentWeight: (kg: number) => `Peso: ${kg} kg`,
    historyTitle: 'Historial',
    empty: 'Sin mediciones todavía. Registra la primera abajo.',
    fab: '+ Nueva medición',
    errorLoading: 'Error cargando mediciones',
    itemFormats: {
      weight: (kg: number) => `⚖️ ${kg} kg`,
      arm: (cm: number) => `💪 ${cm} cm`,
      torso: (cm: number) => `📏 torso ${cm} cm`,
      waist: (cm: number) => `📏 cintura ${cm} cm`,
      leg: (cm: number) => `🦵 ${cm} cm`,
    },
  },

  medicionForm: {
    labels: {
      date: 'Fecha',
      weight: 'Peso (kg)',
      arm: 'Brazo (cm)',
      torso: 'Torso (cm)',
      waist: 'Cintura (cm)',
      leg: 'Pierna (cm)',
    },
    placeholders: {
      weight: 'ej. 75.5',
      arm: 'ej. 35',
      torso: 'ej. 100',
      waist: 'ej. 82',
      leg: 'ej. 58',
    },
    errors: {
      invalidDate: 'Fecha inválida (ej. 2026-12-25)',
      noMeasurements: 'Pon al menos una medida',
      invalidMeasurement: 'Alguna medida es inválida',
      saveFailed: 'No se pudo guardar',
    },
  },

  perfil: {
    sections: {
      physical: 'Datos físicos',
      notifications: 'Notificaciones',
      legal: 'Legal',
    },
    labels: {
      weight: 'Peso (kg)',
      height: 'Altura (cm)',
      birthDate: 'Fecha de nacimiento',
      sex: 'Sexo',
    },
    placeholders: {
      weight: 'ej. 75',
      height: 'ej. 178',
    },
    sexOptions: [
      { value: 'M', label: 'Masculino' },
      { value: 'F', label: 'Femenino' },
      { value: 'Otro', label: 'Otro' },
    ],
    imcLabel: 'IMC calculado',
    notificationsHelp: 'Se programa un recordatorio mensual para medirte. El botón de abajo envía una notificación de prueba en 5 segundos (solo Android nativo).',
    testButton: 'Probar notificación',
    testProgrammed: 'Notificación programada. Debería llegar en ~5 segundos.',
    testFailed: 'No se pudo programar. ¿Permiso de notificaciones denegado?',
    testWebOnly: 'Las notificaciones solo funcionan en Android nativo',
    legalButton: 'Aviso importante y privacidad',
    savedOk: 'Perfil guardado',
    errors: {
      invalidWeight: 'Peso inválido',
      invalidHeight: 'Altura inválida',
      invalidBirthDate: 'Fecha de nacimiento inválida (ej. 1995-06-15)',
      saveFailed: 'No se pudo guardar',
    },
  },

  asistencia: {
    days: 'Días',
    attendance: 'Asistencia',
    hint: 'Toca un día para marcarlo como entrenado. Tócalo otra vez para desmarcarlo.',
    errors: {
      loadFailed: 'Error cargando asistencia',
      markFailed: 'No se pudo marcar',
    },
  },

  legal: {
    title: 'Aviso importante',
    sections: {
      notCoach: {
        title: 'No sustituye a un entrenador',
        body: 'Esta aplicación es una herramienta para registrar tus entrenamientos y consultar información técnica básica. No sustituye la supervisión de un entrenador titulado ni el consejo de un profesional de la salud. Las rutinas que crees son responsabilidad tuya.',
      },
      noInjuryPrevention: {
        title: 'No previene lesiones',
        body: 'Ninguna información de esta app garantiza evitar lesiones. Los ejercicios, las descripciones técnicas y los indicadores de ejecución correcta son orientativos. Si sientes dolor, mareo o molestia anormal, detén la actividad y consulta a un médico.',
      },
      consultDoctor: {
        title: 'Consulta a un médico',
        body: 'Antes de comenzar un programa de ejercicio físico, especialmente si tienes alguna condición de salud, lesión previa, embarazo o dudas sobre tu estado físico, consulta con un médico.',
      },
      privacy: {
        title: 'Datos y privacidad',
        body: 'Tus datos se guardan en el servidor de la aplicación: nombre de usuario, contraseña cifrada, perfil físico y registros de entrenamiento. No compartimos tus datos con terceros. Puedes solicitar el borrado de tu cuenta contactando al desarrollador.',
      },
      minimumAge: {
        title: 'Edad mínima',
        body: 'Esta aplicación está pensada para personas mayores de edad o para menores con supervisión de un adulto responsable y de un profesional del ejercicio.',
      },
    },
    footer: 'Si no estás de acuerdo con estos términos, no uses la aplicación.',
  },

  imc: {
    categories: {
      under: 'Bajo peso',
      normal: 'Normal',
      overweight: 'Sobrepeso',
      obese: 'Obesidad',
    },
  },

  dateInput: {
    yearChar: 'A',
    monthChar: 'M',
    dayChar: 'D',
    separator: '-',
  },

  notifications: {
    channelName: 'Recordatorios de mediciones',
    reminder: {
      title: '📏 Hora de medirte',
      body: 'Entra a la app y apunta tus medidas del mes.',
    },
    test: {
      title: '📏 Prueba de recordatorio',
      body: 'Si ves esto, las notificaciones funcionan.',
    },
  },
};
