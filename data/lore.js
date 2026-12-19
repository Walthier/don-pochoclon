/**
 * Biblia de lore y datos editables de "Don Pochoclón" (negocio e historia 100% ficticios).
 * Editá este archivo para cambiar textos, precios, fechas, nombres provisorios o documentos
 * sin necesidad de tocar index.html.
 */

export const LORE = {
  brand: {
    name: 'Don Pochoclón',
    monogram: 'DP',
    since: 'Desde 2003',
    tagline: 'La pollería del barrio, desde 2003',
    founderMotto: 'Pochoclos que no se terminan nunca',
    gameUrl: 'https://walthier.github.io/cinco-noches-en-don-pochoclon/',
    portfolioUrl: 'https://walthier.github.io/Curriculum/',
    arcadeUrl: 'https://walthier.github.io/sala-de-juegos',
    contactEmail: 'kevintobiasmartinez@gmail.com',
    // Clave de SOLO LECTURA compartida en el mismo dominio walthier.github.io
    gameSaveStorageKey: 'donPochoclon_save_v1',
  },

  // Lugares del local (mismos espacios del universo del juego)
  places: [
    'Salón',
    'Cocina',
    'Mostrador y pochoclera',
    'Depósito',
    'Pasillo de servicio',
    'Oficina de seguridad',
  ],

  // 5 combos del menú ilustrativo
  combos: [
    {
      id: 'clasico',
      name: 'Combo Clásico',
      price: '$5.000',
      tag: 'El de siempre',
      description: 'Cono de pollo crocante + salsa cheddar tradicional.',
      image: './img/combo-clasico.svg',
      todoImage: './img/combo-clasico.webp',
      alt: 'Ilustración provisional del Combo Clásico: cono a rayas rojas y crema con bocados de pollo crocante y salsa cheddar',
    },
    {
      id: 'picante',
      name: 'Combo Picante',
      price: '$6.500',
      tag: 'Receta de la casa',
      description: 'Pollo crocante rebozado con especias y salsa especial picante.',
      image: './img/combo-picante.svg',
      todoImage: './img/combo-picante.webp',
      alt: 'Ilustración provisional del Combo Picante: porción de pollo crocante con salsa roja especial',
    },
    {
      id: 'familiar',
      name: 'Combo Familiar',
      price: '$9.500',
      tag: 'Para compartir',
      description: 'Doble porción de pollo y pochoclos salados + 3 salsas a elección.',
      image: './img/combo-familiar.svg',
      todoImage: './img/combo-familiar.webp',
      alt: 'Ilustración provisional del Combo Familiar: balde grande a rayas con doble porción y tres cazuelas de salsas',
    },
    {
      id: 'cheddar',
      name: 'Combo Cheddar',
      price: '$6.200',
      tag: 'Desde 2012',
      description: 'Cono de pollo con salsa cheddar burbujeante recién salida de la cocina.',
      image: './img/combo-cheddar.svg',
      todoImage: './img/combo-cheddar.webp',
      alt: 'Ilustración provisional del Combo Cheddar: cono de pollo cubierto con abundante salsa cheddar burbujeante',
    },
    {
      id: 'salerito',
      name: 'Combo Salerito',
      price: '$4.200',
      tag: 'Clásico del domingo',
      description: 'Pochoclos recién hechos con sal fina y mezcla secreta de condimentos.',
      image: './img/combo-salerito.svg',
      todoImage: './img/combo-salerito.webp',
      alt: 'Ilustración provisional del Combo Salerito: caja a rayas repleta de pochoclos recién salados con condimentos',
    },
  ],

  // Cronología oficial del local (1998 – Hoy)
  timeline: [
    {
      year: '1998',
      title: 'El carrito frente al cine',
      place: 'Mostrador y pochoclera',
      text: 'Don Aurelio arranca vendiendo conos de pochoclos en un carrito en la puerta de un cine de barrio. Su lema pintado a mano: «Pochoclos que no se terminan nunca».',
      eerie: false,
    },
    {
      year: '2003',
      title: 'Abre Don Pochoclón y nace El Fundador',
      place: 'Salón · Depósito',
      text: 'Inaugura el local propio con cocina y salón. Con piezas de la vieja máquina de pochoclos del cine, Aurelio arma su primera mascota: el Pochoclo, una caja a rayas con ojos de lamparita.',
      eerie: false,
    },
    {
      year: '2008',
      title: 'El menú de pollo y la llegada del Pollo «DP»',
      place: 'Salón',
      text: 'Se suma el pollo crocante al menú y debuta el Pollo «DP» (por Don Pochoclón), encargado de recibir a las familias y animar los cumpleaños de los sábados.',
      eerie: false,
    },
    {
      year: '2012',
      title: 'La salsa secreta de Cheddar',
      place: 'Cocina',
      text: 'Nace la receta secreta de cheddar. El viejo dosificador metálico de la cocina se convierte en una mascota más: Cheddar, del que decían que «burbujea cuando está contento».',
      eerie: false,
    },
    {
      year: '2015',
      title: 'Los domingos con Salerito',
      place: 'Mostrador y pochoclera',
      text: 'Para el show de los domingos se suma Salerito, un salero marioneta de hilos que Beto, el encargado, maneja desde atrás del mostrador al compás de una cajita musical.',
      eerie: false,
    },
    {
      year: '2019',
      title: 'Aurelio no vuelve',
      place: 'Pasillo de servicio · Cocina',
      text: 'Una tarde, Don Aurelio «sale a comprar sal y no vuelve». Beto queda a cargo del local. Al poco tiempo empiezan las quejas de vecinos: ruidos de madrugada, la freidora prendida sola y luces encendidas en el salón con las persianas bajas.',
      eerie: true,
      hasBetoNote: true,
    },
    {
      year: '2021',
      title: 'Cierre «temporal» por reformas',
      place: 'Depósito',
      text: 'El local baja las persianas por reformas que nunca empiezan. En el inventario final falta el Pochoclo, aunque la planilla confirmaba que había quedado guardado bajo llave en el depósito. Nadie firmó su retiro.',
      eerie: true,
    },
    {
      year: 'Hoy',
      title: 'Persianas bajas, teléfono encendido',
      place: 'Oficina de seguridad',
      text: 'El local sigue cerrado al público, pero la luz de la oficina de seguridad se prende cada medianoche. Se necesita alguien que cuide el lugar hasta las 6 AM.',
      eerie: true,
      isHiring: true,
    },
  ],

  // Mascotas y figuras del local (sin revelar mecánicas de juego)
  family: [
    {
      id: 'pollo-dp',
      name: 'Pollo «DP»',
      role: 'El rostro del local · 2008',
      quote: '«Siempre te saluda. Siempre.»',
      image: './img/mascota-pollo-dp.svg',
      todoImage: './img/mascota-pollo-dp.webp',
      alt: 'Retrato provisional del Pollo DP con cresta roja y delantal de la pollería Don Pochoclón',
    },
    {
      id: 'cheddar',
      name: 'Cheddar',
      role: 'Nacido en la cocina · 2012',
      quote: '«Mejor no tocar lo que burbujea.»',
      image: './img/mascota-cheddar.svg',
      todoImage: './img/mascota-cheddar.webp',
      alt: 'Retrato provisional de Cheddar, el dispensador de salsa cheddar con ojos grandes y gotas brillantes',
    },
    {
      id: 'salerito',
      name: 'Salerito',
      role: 'El salero de hilos · 2015',
      quote: '«Si la música se frena, no lo mires.»',
      image: './img/mascota-salerito.svg',
      todoImage: './img/mascota-salerito.webp',
      alt: 'Retrato provisional de Salerito, la marioneta de salero suspendida de hilos oscuros',
    },
  ],

  founderMascot: {
    id: 'pochoclo',
    name: 'Pochoclo (El Fundador)',
    role: 'Primera mascota · 2003',
    quote: '«Primera mascota. Nadie sabe dónde está.»',
    note: 'Armado por Don Aurelio con piezas de la vieja pochoclera del cine. Figura como ausente desde el inventario del cierre de 2021.',
    image: './img/mascota-pochoclo.svg',
    todoImage: './img/mascota-pochoclo.webp',
    alt: 'Fotografía borrosa provisional de Pochoclo, la primera mascota a rayas rojas y crema con ojos de lamparita',
  },

  staffMentions: [
    {
      name: 'Beto',
      role: 'Encargado del local',
      detail: 'Manejaba a Salerito los domingos y quedó al frente tras la partida de Aurelio. Dejó notas pegadas por todo el local y grabaciones en el contestador.',
    },
    {
      name: 'Don Aurelio',
      role: 'Fundador (sin fotografía en archivo)',
      detail: 'Empezó con un carrito en 1998 y diseñó cada rincón del salón. Desde 2019 nadie volvió a verlo, aunque su firma sigue en las cartas del depósito.',
    },
  ],

  betoStickyNote: {
    heading: 'Nota pegada en el mostrador',
    body: '«Dejé las llaves en la caja registradora. Si suena el teléfono a la noche, contestá.»',
    signature: '— Beto',
  },

  // 5 documentos del Archivo del local (modales accesibles)
  archiveDocs: [
    {
      id: 'carta-aurelio',
      stamp: 'ARCHIVO 01 · 2018',
      kind: 'Carta manuscrita',
      title: 'Carta de Don Aurelio',
      preview: 'Encontrada doblada detrás del cartel de precios del mostrador.',
      meta: 'Fecha: 14 de octubre de 2018 · Ubicación: Mostrador y pochoclera',
      paragraphs: [
        'Querido Beto:',
        'Te dejo esta carta por si algún día me tomo unos días largos y no llego a despedirme como corresponde. Este local arrancó con cuatro ruedas, una olla de chapa y la promesa de que los pochoclos no se terminan nunca.',
        'Cuidame mucho el salón y, sobre todo, cuidá al Pochoclo. Aunque ahora los chicos se saquen fotos con el Pollo DP, el Pochoclo fue mi primer amigo acá adentro. Lo armé con mis manos cuando todavía olía a película vieja.',
        'Una sola cosa te pido, Beto, y no te rías: no apagues nunca la máquina de pochoclos del todo. Dejala en piloto. Cuando el local queda completamente en silencio, los aparatos se ponen inquietos.',
      ],
      signature: 'Un abrazo grande, Don Aurelio.',
    },
    {
      id: 'acta-inspeccion',
      stamp: 'ARCHIVO 02 · 2019',
      kind: 'Acta municipal',
      title: 'Acta de inspección N.° 408-B',
      preview: 'Observaciones inusuales registradas durante un control de rutina.',
      meta: 'Fecha: 22 de noviembre de 2019 · Inspector: Héctor Roldán (ficticio)',
      paragraphs: [
        'EXPEDIENTE: Control bromatológico y eléctrico — Local «Don Pochoclón».',
        '1) Cocina: instalaciones limpias, pero la freidora principal se encontraba encendida a las 06:40 hs sin personal en el sector. El encargado afirma haberla desconectado la noche anterior.',
        '2) Depósito: durante el conteo de bolsas de maíz se escucharon pasos secos detrás de las estanterías metálicas. Al revisar el pasillo de servicio no se halló a ninguna persona.',
        '3) Salón y mostrador: se encontró un salero de madera con hilos enredados sobre la mesa 4, a doce metros de su vitrina habitual. Sin explicación asentada.',
        'RESOLUCIÓN: Se solicita revisión del tablero eléctrico y nuevo control en 30 días.',
      ],
      signature: 'Firma: Insp. Héctor Roldán — División de Control Urbano (ficticio).',
    },
    {
      id: 'nota-beto',
      stamp: 'ARCHIVO 03 · 2021',
      kind: 'Nota adhesiva',
      title: 'Nota pegada de Beto',
      preview: 'Papel amarillo adherido al vidrio de la oficina de seguridad.',
      meta: 'Fecha: Sin fecha (hallada en 2021) · Ubicación: Oficina de seguridad',
      paragraphs: [
        'Dejé las llaves en la caja registradora. Si suena el teléfono a la noche, contestá. —Beto',
        '[Agregado al dorso en lápiz más fino:]',
        'No dejes la puerta del pasillo abierta si escuchás el ventilador bajar de revoluciones. Y si ves el cartel de la cocina parpadear, no vayas a revisar a pie: mirá primero por el monitor.',
      ],
      signature: '— Beto (Encargado)',
    },
    {
      id: 'recorte-diario',
      stamp: 'ARCHIVO 04 · 2020',
      kind: 'Recorte de diario barrial',
      title: '«El Eco del Barrio» — Vecinos denuncian luces y ruidos',
      preview: 'Recorte amarillento pegado en el tablero del pasillo de servicio.',
      meta: 'Edición local · Sección Interés General (medio ficticio)',
      paragraphs: [
        'VECINOS DENUNCIAN LUCES Y RUIDOS EN LA POLLERÍA CERRADA',
        'Frentistas de la cuadra aseguraron ayer que, pese a las persianas bajas de Don Pochoclón, casi todas las madrugadas se percibe un zumbido eléctrico y música suave de cajita proveniente del interior.',
        '«A las dos de la mañana se prende una luz roja detrás del vidrio esmerilado y se oye como si movieran sillas en el salón», comentó una vecina que prefirió no dar su nombre.',
        'Consultado por este medio, el encargado sostuvo que solo se trata de «pruebas de mantenimiento» y aclaró que el comercio permanece cerrado por reformas.',
      ],
      signature: 'Redacción — El Eco del Barrio (publicación ficticia).',
    },
    {
      id: 'libro-quejas',
      stamp: 'ARCHIVO 05 · 2018–2020',
      kind: 'Libro de quejas',
      title: 'Libro de sugerencias y quejas',
      preview: 'Tres páginas marcadas con clips oxidados antes del cierre.',
      meta: 'Mostrador principal · Entradas de clientes ficticios',
      paragraphs: [
        '18/05/2018 — Cliente: M. Domínguez: «Muy rico el Combo Clásico, pero el pollo me miró toda la cena. Cuando me cambié de mesa, juro que tenía la cabeza girada para el otro lado.»',
        '03/02/2019 — Cliente: S. Pereyra: «La salsa cheddar estaba espectacular, aunque el dispensador hacía un ruido raro, como si suspirara cada vez que nadie estaba cerca de la cocina.»',
        '11/09/2020 — Cliente: L. Farías: «Fui un domingo pensando que ya habían reabierto porque se oía música adentro. Toqué el vidrio y la música se frenó en seco. El salero del mostrador estaba mirando hacia la calle.»',
      ],
      signature: 'Archivo cerrado en 2021.',
    },
  ],

  // EXTRA OPCIONAL (solo lectura de donPochoclon_save_v1): se desbloquean al completar Noche 3 y Noche 5
  unlockableDocs: [
    {
      id: 'extra-inventario-2021',
      requiredNight: 3,
      stamp: 'EXPEDIENTE EXTRA · NOCHE 3',
      kind: 'Planilla de depósito',
      title: 'Anexo del inventario final (2021)',
      preview: 'Desbloqueado por superar la Noche 3 en Cinco noches en Don Pochoclón.',
      meta: 'Ubicación: Depósito · Registro interno',
      paragraphs: [
        'CONTROL DE CIERRE — DEPÓSITO TRASERO:',
        '• Estantería A: 14 bolsas de maíz pisingallo selladas.',
        '• Estantería B: caja de repuestos de luces de emergencia y fusibles.',
        '• Sector C (bajo lona): Mascota «Pochoclo» (El Fundador) — AUSENTE.',
        'Observación de Beto: «El candado del depósito estaba cerrado por fuera. Lo único que quedó en el piso fue una lamparita tibia y un rastro de sal hacia el pasillo de servicio.»',
      ],
      signature: 'Verificado por el turno nocturno (Noche 3 superada).',
    },
    {
      id: 'extra-cinta-beto',
      requiredNight: 5,
      stamp: 'EXPEDIENTE EXTRA · NOCHE 5',
      kind: 'Transcripción de cinta',
      title: 'Cinta sin etiquetar de la oficina',
      preview: 'Desbloqueado por superar la Noche 5 en Cinco noches en Don Pochoclón.',
      meta: 'Ubicación: Oficina de seguridad · Grabación final',
      paragraphs: [
        '[Ruido de cinta magnética y zumbido de ventilador]',
        '«Si llegaste a escuchar esto es porque aguantaste los cinco turnos. No pensé que alguien se quedara hasta la última campana de las seis.»',
        '«Aurelio nunca se fue lejos. Dejó algo de sí mismo en cada aparato que armó acá adentro, empezando por el viejo Pochoclo. Por eso el local nunca termina de apagarse.»',
        '«Dejé mi credencial sobre el escritorio. Cerrá la puerta de calle cuando salgas... y no mires los carteles al irte.»',
        '[Clic de grabación detenida]',
      ],
      signature: 'Archivo completo desbloqueado (Noche 5 superada).',
    },
  ],

  jobSection: {
    eyebrow: 'AVISO EN LA VIDRIERA',
    headline: 'SE BUSCA PERSONAL NOCTURNO',
    details: 'Turno 12 AM – 6 AM. Experiencia no excluyente. Sobrevivir, sí.',
    ctaLabel: 'Postularse — Jugar Cinco noches',
    safetyNotice: 'Contiene sustos y luces parpadeantes',
    platformNotice: 'Se juega en PC y celular',
    disclaimer: 'Juego original inspirado en el género de terror de supervivencia',
    image: './img/cinco-noches-preview.svg',
    todoImage: './img/cinco-noches-preview.webp',
    alt: 'Vista previa provisional de la oficina nocturna de Cinco noches en Don Pochoclón con monitores y luz roja de emergencia',
  },

  subtleClues: {
    footerWhisper: 'No mires los carteles.',
    endScrollLine: 'El teléfono sigue sonando.',
  },
};
