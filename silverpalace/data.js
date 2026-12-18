// ============================================================
//  Silver Palace Guía rápida — datos de personajes (Silver Palace 1.0)
//  21 personajes. Añadido 18-dic-2026 (lanzamiento 14-dic-2026). Kit: Kaiden.gg; tiers: promedio de Game8, Icy Veins y Prydwen (AxeeTech); builds: guías de lanzamiento, aún cambiantes.
// ============================================================
const CHARACTERS = [
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "cinderella",
    "nombre": "Cinderella",
    "rango": "S",
    "elemento": "Ignis",
    "rol": "DPS (Striker)",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Burning Stone Mystery",
        "en": "The Burning Stone Mystery",
        "nota": "Motive de afinidad (Outlaw, 5★): el mejor según la mayoría de guías. Una guía le atribuye 30% de Prob. Crítico a R1 y Daño Crítico acumulable con golpes básicos (sin verificar)",
        "best": true
      },
      {
        "es": "The Little Red Riding Hood Mystery",
        "en": "The Little Red Riding Hood Mystery",
        "nota": "Otro Motive de la identidad Outlaw: alternativa si no tienes el de afinidad (sin ranking fiable)"
      }
    ],
    "cartuchos": [
      {
        "es": "Embers and Flame ×4",
        "en": "Embers and Flame ×4",
        "nota": "4 piezas: sube mucho el Daño Crítico durante 20 s tras la Ultimate, justo en su ventana de Quenched (una guía)",
        "best": true
      },
      {
        "es": "The Last Leaf",
        "en": "The Last Leaf",
        "nota": "Alternativa que citan algunas guías (sin detalle verificado)"
      },
      {
        "es": "White Beast of the Deep",
        "en": "White Beast of the Deep",
        "nota": "Alternativa que citan algunas guías (sin detalle verificado)"
      }
    ],
    "consola": "Epiphany: «Cinderella» (una guía). Ojo con «The Cinderella Mystery»: es un Motive de la identidad Guardian, así que a ella (Outlaw) le da las estadísticas pero no el efecto. Una guía dice que gana Prob. Crítico extra durante Quenched, por eso conviene no pasarse invirtiendo en Prob. Crítico; las cifras cambian entre guías, compruébalas en el juego.",
    "equipos": [
      {
        "nombre": "Ignis burst (la mejor)",
        "agentes": "Cinderella · Cordelia · Cynthia II · Gratia",
        "best": true
      },
      {
        "nombre": "Con Red Rose",
        "agentes": "Cinderella · Red Rose · un rompedor (Cordelia) · un sanador (Gratia o Firtho)"
      },
      {
        "nombre": "Alba / Break",
        "agentes": "Cinderella · Tinsley · Cynthia II · Gratia"
      }
    ],
    "consejo": "DPS en campo de Ignis con la mejor puntuación al lanzamiento (Tier S, promedio de Game8, Icy Veins y Prydwen según AxeeTech; Kaiden la pone T0). Fuera de Quenched junta Vengeful Flame con los básicos y usa Re-Smelt (Habilidad mantenida) para convertirla en Overheat; su Ultimate «Carriage of Conflagration» abre Quenched 12 s (daño de Ignis cada segundo) y «All to Ashes» cierra la ventana con un golpe enorme. Con Overheat lleno, el Ataque Cargado mejorado hace gran daño. Prepara los buffs del equipo antes de entrar en Quenched: si te interrumpen la ventana pierdes gran parte de la rotación. Ascensiones clave: la 5ª da +15% Daño de Ignis al equipo 50 s al entrar en Quenched y la 6ª ignora 55% de DEF durante Quenched. Kaiden la llama «Ashley»; su Job es Cinderella. Build de guías de lanzamiento, sin datos oficiales: el Motive y los equipos coinciden entre fuentes, los Implements no."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "red-rose",
    "nombre": "Red Rose",
    "rango": "S",
    "elemento": "Ignis",
    "rol": "Apoyo",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Bloodbath Mystery",
        "en": "The Bloodbath Mystery",
        "nota": "Motive de afinidad (Saviour, 5★): el pick de la mayoría de guías, aunque una lo trata como un lujo sobre un apoyo ya excelente",
        "best": true
      },
      {
        "es": "The Fine Stitches Mystery",
        "en": "The Fine Stitches Mystery",
        "nota": "Opción F2P (Saviour, 4★) sólida según una guía"
      }
    ],
    "cartuchos": [
      {
        "es": "Pre-Argent Light ×4",
        "en": "Pre-Argent Light ×4",
        "nota": "4 piezas: el pick consistente de las guías (una lo llama Best in Slot)",
        "best": true
      }
    ],
    "consola": "Epiphany: «The Red Shoes» (la preferida en general por su Daño Crítico universal; da al equipo «Sanguine Step», hasta +12% de Daño de Ignis). Alternativa para equipos solo-Ignis: «Frustrations of Youth». Una guía usa tres Reactor Catalysts con un orden fijo de Psyche. Meta: unos 160%+ de Daño Crítico con buffs y equipo activos para que el set de 4 piezas rinda del todo.",
    "equipos": [
      {
        "nombre": "Ignis (la mejor)",
        "agentes": "Cinderella · Red Rose · Cordelia · Gratia",
        "best": true
      },
      {
        "nombre": "Con Cynthia II",
        "agentes": "Cinderella · Red Rose · Cynthia II · Gratia"
      }
    ],
    "consejo": "Apoyo de Ignis (identidad Saviour) y pieza clave de los equipos de Cinderella: su valor está en tres buffs de equipo de 50 s (daño y Daño Crítico), no en su propio daño. Llena Rose Petals con Tactical Assault, sigue con «War of the Roses» y «Crimson Bloom» para el buff de daño, y «Grand Finale» suma Daño Crítico de equipo y más Rose Blooms; después cede el campo al DPS. Los compañeros de Ignis detonan los Blooms. Rinde menos en equipos con poca inversión en crítico. Kaiden la pone T0 como apoyo; no figura en el promedio de AxeeTech. Build de guías de lanzamiento (varias coinciden en Epiphany, Implements y Motive)."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "rex",
    "nombre": "Rex",
    "rango": "S",
    "elemento": "Fulmen",
    "rol": "DPS (Resonance)",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Ordinance Mystery",
        "en": "The Ordinance Mystery",
        "nota": "Motive de afinidad (Hero, 5★): el primero de Mobalytics y la opción mayoritaria",
        "best": true
      },
      {
        "es": "The Doppelganger Mystery",
        "en": "The Doppelganger Mystery",
        "nota": "Segundo Motive de la identidad Hero"
      },
      {
        "es": "The Stolen Silver Mystery",
        "en": "The Stolen Silver Mystery",
        "nota": "Tercera opción de Mobalytics"
      }
    ],
    "cartuchos": [
      {
        "es": "To Serve and Protect ×4",
        "en": "To Serve and Protect ×4",
        "nota": "4 piezas (una sola guía: allthings.how)",
        "best": true
      }
    ],
    "consola": "Epiphany: «The Cursed Hound». Catalysts: Nightshine Pearl, Asphaltnium y Fluorescent Uranium (una guía). Prydwen avisa de que su guía de Rex estaba en construcción con datos de la beta CBT2; contrasta con el juego.",
    "equipos": [
      {
        "nombre": "Fulmen Resonance (la mejor)",
        "agentes": "Rex · Grimm · Lorin · Gratia",
        "best": true
      },
      {
        "nombre": "Con Cynthia II y Morgane",
        "agentes": "Rex · Lorin · Cynthia II · Morgane"
      }
    ],
    "consejo": "DPS Resonance de Fulmen (Tier S, promedio de Game8, Icy Veins y Prydwen según AxeeTech; Kaiden lo pone T0). Gasta Rage en ramas sucesivas de su Habilidad y su Ultimate rellena Rage para reiniciar la cadena: planea los cambios de personaje en torno a esa recarga. Rinde mucho con compañeros de Fulmen que amplifiquen el atributo o apliquen Resonance (Grimm, Lorin) y tiene techo más bajo si el equipo no apoya Fulmen Resonance. Según Beebom es de los pocos DPS buenos al lanzamiento pero podría quedar superado pronto. Datos de guías de lanzamiento; Implements y Epiphany de una sola fuente."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Prob. Crítico",
      "Daño Crítico",
      "ATQ%",
      "Bono de Daño Gravitas",
      "Eficiencia de carga de Ultimate"
    ],
    "id": "detective-munin",
    "nombre": "Detective · Munin",
    "rango": "S",
    "elemento": "Gravitas",
    "rol": "DPS (Striker)",
    "estado": "ok",
    "discos": [
      {
        "es": "The Doppelganger Mystery",
        "en": "The Doppelganger Mystery",
        "nota": "Motive 5★ de la identidad Hero: el que coinciden en recomendar las guías. Sube el ATQ, suma Daño Gravitas tras Tactical Assault y acumula daño cuando la Habilidad conecta",
        "best": true
      },
      {
        "es": "The Ordinance Mystery",
        "en": "The Ordinance Mystery",
        "nota": "Segundo Motive de la identidad Hero"
      }
    ],
    "cartuchos": [
      {
        "es": "Embers and Flame ×4",
        "en": "Embers and Flame ×4",
        "nota": "4 piezas: sube mucho el Daño Crítico durante 20 s tras la Ultimate (una guía)",
        "best": true
      },
      {
        "es": "Queen's Divine Right ×4",
        "en": "Queen's Divine Right ×4",
        "nota": "Alternativa de Mobalytics; su efecto completo pide 50% de Prob. Crítico"
      }
    ],
    "consola": "Prioridad de estadísticas de una guía: Prob. Crítico = Daño Crítico > ATQ% > Bono de Daño Gravitas > Eficiencia de carga de Ultimate. El protagonista parte con 5% de Prob. Crítico y 50% de Daño Crítico. Las fuentes discrepan en los Implements.",
    "equipos": [
      {
        "nombre": "Con Lorin, Alf y Firtho",
        "agentes": "Detective · Lorin · Alf · Firtho",
        "best": true
      },
      {
        "nombre": "Con Captain Kaboom y Susan",
        "agentes": "Detective · Captain Kaboom · Susan · Firtho"
      },
      {
        "nombre": "Inicio gratis",
        "agentes": "Detective · Feys · Susan · Captain Kaboom"
      }
    ],
    "consejo": "Protagonista (versión femenina, Munin): DPS de Gravitas gratuito (Tier S, promedio de Game8, Icy Veins y Prydwen según AxeeTech). Alterna básicos y «Raven Slayer» para reponer Ammunition y llenar Gravity Overdrive; sus disparos cargados son el premio del bucle y «One-Half of a Retaliation» crea un Gravity Field con Time Dilation que mantiene a varios enemigos dentro. Con él solo se puede avanzar casi todo el contenido inicial y medio, y las guías recomiendan subirlo primero. Munin y Hugin comparten kit y se eligen al empezar (Hugin tiene el golpe básico final de mayor multiplicador). Build de guías de lanzamiento con Implements en discusión."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Prob. Crítico",
      "Daño Crítico",
      "ATQ%",
      "Bono de Daño Gravitas",
      "Eficiencia de carga de Ultimate"
    ],
    "id": "detective-hugin",
    "nombre": "Detective · Hugin",
    "rango": "S",
    "elemento": "Gravitas",
    "rol": "DPS (Striker)",
    "estado": "ok",
    "discos": [
      {
        "es": "The Doppelganger Mystery",
        "en": "The Doppelganger Mystery",
        "nota": "Motive 5★ de la identidad Hero: el que coinciden en recomendar las guías",
        "best": true
      },
      {
        "es": "The Ordinance Mystery",
        "en": "The Ordinance Mystery",
        "nota": "Segundo Motive de la identidad Hero"
      }
    ],
    "cartuchos": [
      {
        "es": "Embers and Flame ×4",
        "en": "Embers and Flame ×4",
        "nota": "4 piezas: sube mucho el Daño Crítico durante 20 s tras la Ultimate (una guía)",
        "best": true
      },
      {
        "es": "Queen's Divine Right ×4",
        "en": "Queen's Divine Right ×4",
        "nota": "Alternativa de Mobalytics; su efecto completo pide 50% de Prob. Crítico"
      }
    ],
    "consola": "Misma build que Munin: Prob. Crítico = Daño Crítico > ATQ% > Bono de Daño Gravitas > Eficiencia de carga de Ultimate (una guía).",
    "equipos": [
      {
        "nombre": "Con Lorin, Alf y Firtho",
        "agentes": "Detective · Lorin · Alf · Firtho",
        "best": true
      },
      {
        "nombre": "Con Captain Kaboom y Susan",
        "agentes": "Detective · Captain Kaboom · Susan · Firtho"
      }
    ],
    "consejo": "Protagonista (versión masculina, Hugin): usa el mismo bucle de Ammunition y Overdrive que Munin con otros multiplicadores. Su quinto golpe básico tiene el multiplicador mayor de los dos y «Raven Slayer» puede enlazar directo a él tras el segundo disparo, así que no hace falta recorrer todo el combo. Guarda el Gravity Field para enemigos que se queden dentro. Pierde valor si lo interrumpen antes del golpe final. Tier: Tier S, promedio de Game8, Icy Veins y Prydwen según AxeeTech."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "tinsley",
    "nombre": "Tinsley",
    "rango": "S",
    "elemento": "Alba",
    "rol": "Rompedor (Resonance)",
    "estado": "parcial",
    "discos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "Su Motive de afinidad no aparece en los datos; una guía dice que el mejor apoya su aturdimiento y su daño, sin nombrarlo."
      }
    ],
    "cartuchos": [
      {
        "es": "Centuries of Wisdom ×4",
        "en": "Centuries of Wisdom ×4",
        "nota": "4 piezas, Best in Slot según una sola guía",
        "best": true
      }
    ],
    "consola": "Epiphany y Motive sin datos fiables en las guías de lanzamiento.",
    "equipos": [
      {
        "nombre": "Alba Break (la mejor)",
        "agentes": "Tinsley · Cynthia II · Gucia · Firtho",
        "best": true
      },
      {
        "nombre": "Con Morgane",
        "agentes": "Tinsley · Morgane · Cynthia II · Gratia"
      }
    ],
    "consejo": "Mejor rompedora del lanzamiento y la única del banner permanente en el SS de Beebom (Tier S, promedio de Game8, Icy Veins y Prydwen según AxeeTech). Entra en Artillery Form con munición y gasta disparos para construir Piercing Gaze; «Recalibration» consume los acumulados en una ráfaga y su pasiva de Break abre las ventanas de Stun. Depende de preparar Piercing Gaze antes de que el objetivo se mueva o termine la ventana. Con Gucia y Cynthia II se apilan daños de Alba sobre ella y es la opción de quienes no tienen a Cinderella. Hay debate entre usarla de DPS o de rompedora. Faltan Motive y Epiphany verificados."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "cynthia-ii",
    "nombre": "Cynthia II",
    "rango": "S",
    "elemento": "Alba",
    "rol": "Apoyo",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Daydream Mystery",
        "en": "The Daydream Mystery",
        "nota": "Motive de afinidad (Witness, 5★); una guía lo marca como Best in Slot",
        "best": true
      },
      {
        "es": "The Sleeping Beauty Mystery",
        "en": "The Sleeping Beauty Mystery",
        "nota": "Segundo Motive de la identidad Witness"
      }
    ],
    "cartuchos": [
      {
        "es": "Queen's Divine Right ×4",
        "en": "Queen's Divine Right ×4",
        "nota": "4 piezas, Best in Slot según una sola guía",
        "best": true
      }
    ],
    "consola": "Epiphany: «The Metamorphosis» (una sola guía; Icy Veins aún la tenía vacía).",
    "equipos": [
      {
        "nombre": "Ignis",
        "agentes": "Cinderella · Cordelia · Cynthia II · Gratia",
        "best": true
      },
      {
        "nombre": "Alba Break",
        "agentes": "Tinsley · Cynthia II · Gucia · Firtho"
      }
    ],
    "consejo": "Apoyo universal de Alba, de las 5★ gratis por recompensas de inicio de sesión al lanzamiento (Tier S, promedio de Game8, Icy Veins y Prydwen según AxeeTech). Su Tactical Assault llena Fluffiness y permite entrar directo a «Boosted Leaping Strike» para el buff de equipo; «Crescent Boon» agrupa objetivos móviles para que un DPS de área golpee a más enemigos. Contra un solo jefe el agrupamiento vale poco, pero el buff de daño sigue funcionando. Build de una sola fuente."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "gratia",
    "nombre": "Gratia",
    "rango": "S",
    "elemento": "Glacies",
    "rol": "Sanador",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Chivalry Mystery",
        "en": "The Chivalry Mystery",
        "nota": "Motive de afinidad (Guardian, 5★): el mejor según una guía, que pide priorizar PV máx. para reforzar Flowing Shield",
        "best": true
      },
      {
        "es": "The Heart Rate Mystery",
        "en": "The Heart Rate Mystery",
        "nota": "Otro Motive de la identidad Guardian (sin ranking)"
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Prioriza PV máx.: el escudo Flowing Shield escala con él (una guía).",
    "equipos": [
      {
        "nombre": "Con Cinderella",
        "agentes": "Cinderella · Cordelia · Cynthia II · Gratia",
        "best": true
      },
      {
        "nombre": "Con Rex",
        "agentes": "Rex · Grimm · Lorin · Gratia"
      }
    ],
    "consejo": "Mejor sanadora del lanzamiento (Tier S, promedio de Game8, Icy Veins y Prydwen según AxeeTech): protege con un escudo de equipo antes de que llegue el daño, amplifica el daño y ayuda a cargar las Ultimates, también fuera de equipos Glacies. Convierte Muscle Memory en el escudo «Flowing Shield» y usa «Spear of Glory» para preparar la siguiente ventana de daño. No cura vida ya perdida: úsala antes de la secuencia peligrosa. Sin Implements verificados."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "firtho",
    "nombre": "Firtho",
    "rango": "A",
    "elemento": "Radiatio",
    "rol": "Sanador",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Heart Rate Mystery",
        "en": "The Heart Rate Mystery",
        "nota": "Motive de afinidad (Guardian): lo recomiendan dos guías",
        "best": true
      }
    ],
    "cartuchos": [
      {
        "es": "Hippocratic Oath ×4",
        "en": "Hippocratic Oath ×4",
        "nota": "4 piezas: coinciden dos guías",
        "best": true
      }
    ],
    "consola": "Epiphany: «Return From the Underworld» (dos guías coinciden).",
    "equipos": [
      {
        "nombre": "Con Cinderella",
        "agentes": "Cinderella · Cordelia · Cynthia II · Firtho",
        "best": true
      },
      {
        "nombre": "Con Rex",
        "agentes": "Rex · Grimm · Lorin · Firtho"
      },
      {
        "nombre": "Inicio gratis",
        "agentes": "Detective · Feys · Firtho · Captain Kaboom"
      }
    ],
    "consejo": "Única sanadora 4★ del lanzamiento y gratis (Tier S, promedio de Game8, Icy Veins y Prydwen según AxeeTech; Icy Veins y Prydwen la ponen entre los mejores, incluso sobre 5★). Prepara Special Serum para «Second Heart»: durante el lanzamiento da un buff de ATQ de equipo apilable y al terminar cura al equipo con el tiempo; recibir un golpe enemigo acorta el setup. Cura con el tiempo, así que protege menos de inmediato que un escudo. Es la sanadora obligada hasta que salga otra y el complemento de Gratia."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "morgane",
    "nombre": "Morgane",
    "rango": "S",
    "elemento": "Ferrugo",
    "rol": "Apoyo",
    "estado": "parcial",
    "discos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "Sin Motive recomendado en las guías de lanzamiento (identidad Victim)."
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Epiphany y Catalysts: las guías existen pero no se pudieron verificar.",
    "equipos": [
      {
        "nombre": "Con Rex",
        "agentes": "Rex · Lorin · Cynthia II · Morgane",
        "best": true
      },
      {
        "nombre": "Con Tinsley",
        "agentes": "Tinsley · Morgane · Cynthia II · Gratia"
      }
    ],
    "consejo": "Apoyo Resonance de Ferrugo, 5★ con puntuación muy dispar: S en Icy Veins, T1.5 en Prydwen y B en Game8 (AxeeTech la deja en A; Beebom, en B por falta de sinergia con los DPS actuales). Gasta Thoughts para construir Torment y lo detona con un ataque cargado para subir el Resonance CRIT del equipo; su Ultimate cambia a un compañero y deja una flor atacando en campo. Úsala en rotaciones que no vuelvan a ella demasiado pronto. Su valor puede subir con nuevos DPS."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "captain-kaboom",
    "nombre": "Captain Kaboom",
    "rango": "A",
    "elemento": "Radiatio",
    "rol": "Rompedor (Skill)",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Would-Be Adult Mystery",
        "en": "The Would-Be Adult Mystery",
        "nota": "Motive de afinidad (Saviour, 4★)",
        "best": true
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Con Skink y Firtho",
        "agentes": "Captain Kaboom · Skink · Firtho · un DPS",
        "best": true
      },
      {
        "nombre": "Con Detective",
        "agentes": "Detective · Captain Kaboom · Susan · Firtho"
      }
    ],
    "consejo": "Rompedora 4★ de Radiatio muy valiosa en el meta de lanzamiento, como una versión 4★ de Tinsley (Tier A, promedio de Game8, Icy Veins y Prydwen según AxeeTech; T0.5 en Prydwen pero B en Game8). Convierte Maximum Current en Pressure con «Captain's Ambush»; Tactical Assault también da Pressure, así que es un buen inicio de secuencia. Si se queda sin Pressure se acaba su ataque: cámbiala a tiempo para que el DPS use la ventana de Stun. Su importancia probablemente baje en próximas versiones."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "grimm",
    "nombre": "Grimm",
    "rango": "A",
    "elemento": "Fulmen",
    "rol": "Apoyo",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Flashbulb Mystery",
        "en": "The Flashbulb Mystery",
        "nota": "Motive de afinidad (Witness, 4★)",
        "best": true
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Fulmen Resonance",
        "agentes": "Rex · Grimm · Lorin · Gratia",
        "best": true
      }
    ],
    "consejo": "Único apoyo de Fulmen del lanzamiento (Tier A, promedio de Game8, Icy Veins y Prydwen según AxeeTech): su valor gira en torno a Rex. Tactical Assault le da First-Hand Intel para las dos etapas de «Explosive Scoop»; la segunda aplica Relentless Tail y el objetivo recibe más daño de Fulmen. Su cámara contribuye fuera de campo cuando los aliados usan Tactical Assault y su Ultimate da un buff de daño general. Cambia al DPS en cuanto la marca esté puesta. Subirá si salen más DPS de Fulmen."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "lorin",
    "nombre": "Lorin",
    "rango": "A",
    "elemento": "Fulmen",
    "rol": "Rompedor (Resonance)",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Formalism Mystery",
        "en": "The Formalism Mystery",
        "nota": "Motive de afinidad (Guardian, 4★)",
        "best": true
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Fulmen Resonance",
        "agentes": "Rex · Grimm · Lorin · Gratia",
        "best": true
      },
      {
        "nombre": "Con Detective",
        "agentes": "Detective · Lorin · Alf · Firtho"
      }
    ],
    "consejo": "Rompedor gratuito de Fulmen (Tier A, promedio de Game8, Icy Veins y Prydwen según AxeeTech), correcto para el contenido inicial y medio y fácil de meter en casi cualquier equipo; no inviertas demasiado porque su valor bajará. Tactical Assault le rellena Street Smarts para «Strategic Retreat» y convierte Combat Instinct en «Silverfist Wallop»; con «Conflict Interception» un cambio bien medido se salta la parte más lenta del setup. Úsalo para abrir la ventana de Stun antes de que el DPS lance su ráfaga."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "cordelia",
    "nombre": "Cordelia",
    "rango": "A",
    "elemento": "Ignis",
    "rol": "Rompedor (Skill)",
    "estado": "parcial",
    "discos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "Sin Motive recomendado en las guías de lanzamiento (identidad Victim)."
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Ignis",
        "agentes": "Cinderella · Cordelia · Cynthia II · Gratia",
        "best": true
      }
    ],
    "consejo": "De los pocos rompedores 4★ de Ignis, de gran valor con Cinderella como mejor DPS (Tier A, promedio de Game8, Icy Veins y Prydwen según AxeeTech). Construye Chainsaw Speed con «Lesson Served» y su Ultimate acelera el bucle; al llegar al umbral los básicos ganan un seguimiento y aturdir reembolsa Reactor Energy gracias a su pasiva. Cabalgar consume Stamina y necesita espacio para conectar. Kaiden la deja pendiente de colocar."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "feys",
    "nombre": "Feys",
    "rango": "A",
    "elemento": "Gravitas",
    "rol": "Sanador",
    "estado": "parcial",
    "discos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "Sin Motive recomendado en las guías de lanzamiento (identidad Guardian)."
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado. Una guía la lista aún en pruebas de lanzamiento."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Inicio gratis",
        "agentes": "Detective · Feys · Susan · Captain Kaboom",
        "best": true
      },
      {
        "nombre": "Con Cinderella",
        "agentes": "Cinderella · Feys · Cordelia · Cynthia II"
      }
    ],
    "consejo": "Sanadora 4★ de Gravitas con escudo de equipo basado en DEF y utilidad de carga de Ultimate (Tier A, promedio de Game8, Icy Veins y Prydwen según AxeeTech). Gasta Languor en estado Shooting para ganar Snooze y usa «Stress Relief» con Snooze lleno para el escudo; Tactical Assault le da Languor y reaccionar con «Troubles Away» acelera el setup. Su valor depende de lo rápido que levante el escudo antes de que el DPS lo necesite."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "susan",
    "nombre": "Susan",
    "rango": "A",
    "elemento": "Gravitas",
    "rol": "Apoyo",
    "estado": "parcial",
    "discos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "Sin Motive recomendado en las guías de lanzamiento (identidad Guardian)."
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Inicio gratis",
        "agentes": "Detective · Feys · Susan · Captain Kaboom",
        "best": true
      }
    ],
    "consejo": "Apoyo de Gravitas que agrupa enemigos con «Urgent Delivery» y «Final Delivery» (Tier B, promedio de Game8, Icy Veins y Prydwen según AxeeTech; A en Icy Veins, T1 en Prydwen, B en Game8). Tactical Assault aplica además un buff de daño general al equipo y su Ultimate favorece a los atacantes de Gravitas. Las dos atracciones cortas pierden valor contra un enemigo solo o inmóvil. Va muy bien con el Detective."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "gucia",
    "nombre": "Gucia",
    "rango": "A",
    "elemento": "Alba",
    "rol": "Apoyo",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Ivory Tower Mystery",
        "en": "The Ivory Tower Mystery",
        "nota": "Motive de afinidad (Saviour, 4★)",
        "best": true
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Alba Break",
        "agentes": "Tinsley · Cynthia II · Gucia · Firtho",
        "best": true
      }
    ],
    "consejo": "Apoyo de Alba con debuff de objetivo y una Ultimate que buffea a todo el equipo (Tier B, promedio de Game8, Icy Veins y Prydwen según AxeeTech). Empieza el setup con «Inter-Disciplinary», que da Intellectual Zeal y Research Findings; con Zeal lleno, la Habilidad mantenida aplica vulnerabilidad de Alba. Tactical Assault le ayuda a llenar recursos. Sus mejores compañeros son de Alba, como Tinsley y Cynthia II: con DPS de otros elementos el debuff rinde menos."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "alf",
    "nombre": "Alf",
    "rango": "A",
    "elemento": "Ignis",
    "rol": "DPS (Resonance)",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Curiosity Mystery",
        "en": "The Curiosity Mystery",
        "nota": "Motive de afinidad (Hero, 4★)",
        "best": true
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "Hay una ficha de build de Alf en una guía, pero no se pudo verificar su contenido."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Con Cordelia",
        "agentes": "Alf · Cordelia · Cynthia II · Firtho",
        "best": true
      },
      {
        "nombre": "Con Detective",
        "agentes": "Detective · Lorin · Alf · Firtho"
      }
    ],
    "consejo": "Especialista en escopeta de Ignis (Tier B, promedio de Game8, Icy Veins y Prydwen según AxeeTech): su daño depende de mantener Reserve Ammo y de que los enemigos estén a su alcance. Usa «Zeroth Shell» para convertir Reserve Ammo en disparos sostenidos y Special Ammo; Tactical Assault y esquivar un destello rojo la reabastecen. La postura de disparo se acaba cuando no queda Reserve Ammo y necesita combate cercano. En la beta tenía rol de rompedor, así que no extrapoles de ahí."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "bentham",
    "nombre": "Bentham",
    "rango": "A",
    "elemento": "Glacies",
    "rol": "DPS (Resonance)",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Office Mystery",
        "en": "The Office Mystery",
        "nota": "Motive de afinidad (Outlaw, 4★)",
        "best": true
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "Hay guías de build de Bentham, pero no se pudo verificar su contenido."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Glacies",
        "agentes": "Bentham · Argos · Gratia · un rompedor",
        "best": true
      }
    ],
    "consejo": "DPS de Resonance de Glacies que obliga a montar el equipo alrededor de su atributo (Tier C, promedio de Game8, Icy Veins y Prydwen según AxeeTech). «Spot Check» convierte Funds en Liquid Assets que gasta en seguimientos; «Set Schedule» añade instancias de daño a Glacies Resonance. Argos ayuda a aprovechar esa especialización y Gratia aporta escudo. Su bono de Resonance es exclusivo de Glacies y el bucle de Funds y Assets pide espacio en la rotación."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "argos",
    "nombre": "Argos",
    "rango": "A",
    "elemento": "Glacies",
    "rol": "Apoyo",
    "estado": "parcial",
    "discos": [
      {
        "es": "The Duplicity Mystery",
        "en": "The Duplicity Mystery",
        "nota": "Motive de afinidad (Witness, 4★)",
        "best": true
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Glacies",
        "agentes": "Bentham · Argos · Gratia · un rompedor",
        "best": true
      }
    ],
    "consejo": "Apoyo flexible de Glacies con buff de daño de equipo, debuffs al objetivo y una forma de interrumpir ataques de destello amarillo (Tier C, promedio de Game8, Icy Veins y Prydwen según AxeeTech; Kaiden lo pone T1). Con «Champagne Bubbles» alterna disparos simples y disparos que aplican vulnerabilidad de Glacies; su Ultimate rellena Bubbles y activa el buff de daño de equipo, que sirve a cualquier DPS. Los debuffs rinden más en equipos Glacies."
  },
  {
    "version": "1.0",
    "statPriority": [
      "Por confirmar (guías de lanzamiento sin datos fiables)"
    ],
    "id": "skink",
    "nombre": "Skink",
    "rango": "A",
    "elemento": "Radiatio",
    "rol": "Apoyo",
    "estado": "parcial",
    "discos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "Sin Motive recomendado en las guías de lanzamiento (identidad Outlaw)."
      }
    ],
    "cartuchos": [
      {
        "es": "Sin recomendación fiable",
        "en": "Sin recomendación fiable",
        "nota": "No se encontró un set de Implements verificado."
      }
    ],
    "consola": "Sin Epiphany ni Implements verificados.",
    "equipos": [
      {
        "nombre": "Radiatio",
        "agentes": "Captain Kaboom · Skink · Firtho · un DPS",
        "best": true
      }
    ],
    "consejo": "Apoyo de Radiatio, el único del tier C del lanzamiento (Tier C, promedio de Game8, Icy Veins y Prydwen según AxeeTech; Beebom dice que ningún equipo lo necesita). Tactical Assault le da Short Darts y la Habilidad mantenida gasta el suministro completo para «Shadow Gaze» y un buff de daño general; su Ultimate añade daño de Radiatio al equipo. Pensado para un DPS de Radiatio, de los que aún no hay."
  }
];
