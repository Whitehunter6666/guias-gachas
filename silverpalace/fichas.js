// Fichas de personajes (Silver Palace) — retratos locales (assets/silverpalace/)
const FICHAS = {
  "cinderella": {
    "nombreCompleto": "Ashley «Cinderella»",
    "faccion": "Identidad Outlaw",
    "desc": "Gravelkin que se presentó a un puesto de oficinista; humilde y meticulosa, ahora arde en llamas y emprende un viaje de venganza. Reactor de Ignis y DPS 5★ de Striker.",
    "img": "../assets/silverpalace/ashley.webp"
  },
  "red-rose": {
    "nombreCompleto": "Red Rose",
    "faccion": "Identidad Saviour",
    "desc": "Bailarina de Ignis y apoyo 5★ de Striker; potencia a todo el equipo con buffs de daño y Daño Crítico. Tiene un acuerdo previo con Ashley (Cinderella).",
    "img": "../assets/silverpalace/red-rose.webp"
  },
  "rex": {
    "nombreCompleto": "Rex, el Superintendente",
    "faccion": "Identidad Hero",
    "desc": "Superintendente y DPS 5★ de Resonance de Fulmen, con un kit de Rage de gran techo.",
    "img": "../assets/silverpalace/rex.webp"
  },
  "detective-munin": {
    "nombreCompleto": "Munin, la Detective",
    "faccion": "Identidad Hero",
    "desc": "Protagonista de Silver Palace (versión femenina). DPS 5★ de Gravitas con Ammunition, Gravity Overdrive y Gravity Field.",
    "img": "../assets/silverpalace/munin.webp"
  },
  "detective-hugin": {
    "nombreCompleto": "Hugin, el Detective",
    "faccion": "Identidad Hero",
    "desc": "Protagonista de Silver Palace (versión masculina). DPS 5★ de Gravitas con el mismo bucle de Munin pero con otros multiplicadores.",
    "img": "../assets/silverpalace/hugin.webp"
  },
  "tinsley": {
    "nombreCompleto": "Tinsley, la Estudiante Estrella",
    "faccion": "Identidad Guardian",
    "desc": "Rompedora 5★ de Alba con Artillery Form y Piercing Gaze; la mejor Break del banner permanente.",
    "img": "../assets/silverpalace/tinsley.webp"
  },
  "cynthia-ii": {
    "nombreCompleto": "Cynthia II, Descendiente de Luna",
    "faccion": "Identidad Witness",
    "desc": "Apoyo universal 5★ de Alba que agrupa enemigos y da buffs de daño; se consigue gratis por recompensas de inicio de sesión.",
    "img": "../assets/silverpalace/cynthia-ii.webp"
  },
  "gratia": {
    "nombreCompleto": "Gratia, la Caballera",
    "faccion": "Identidad Guardian",
    "desc": "Sanadora 5★ de Glacies con escudo de equipo, amplificación de daño y ayuda para cargar Ultimates.",
    "img": "../assets/silverpalace/gratia.webp"
  },
  "firtho": {
    "nombreCompleto": "Firtho, la Doctora",
    "faccion": "Identidad Guardian",
    "desc": "Sanadora 4★ de Radiatio gratuita; cura al equipo con el tiempo y le da un buff de ATQ apilable.",
    "img": "../assets/silverpalace/firtho.webp"
  },
  "morgane": {
    "nombreCompleto": "Morgane, la Sepulturera",
    "faccion": "Identidad Victim",
    "desc": "Apoyo 5★ de Resonance de Ferrugo con Torment y una Ultimate que deja una flor atacando fuera de campo.",
    "img": "../assets/silverpalace/morgane.webp"
  },
  "captain-kaboom": {
    "nombreCompleto": "Captain Kaboom, la Técnica",
    "faccion": "Identidad Saviour",
    "desc": "Rompedora 4★ de Radiatio que usa Pressure para sostener ataques y abrir ventanas de Stun.",
    "img": "../assets/silverpalace/captain-kaboom.webp"
  },
  "grimm": {
    "nombreCompleto": "Grimm, el Periodista",
    "faccion": "Identidad Witness",
    "desc": "Apoyo 4★ de Fulmen que marca al objetivo para que reciba más daño de Fulmen.",
    "img": "../assets/silverpalace/grimm.webp"
  },
  "lorin": {
    "nombreCompleto": "Lorin, el Inspector Jefe",
    "faccion": "Identidad Guardian",
    "desc": "Rompedor 4★ de Resonance de Fulmen gratuito, de puñetazos cargados.",
    "img": "../assets/silverpalace/lorin.webp"
  },
  "cordelia": {
    "nombreCompleto": "Cordelia, la Alumna Rebelde",
    "faccion": "Identidad Victim",
    "desc": "Rompedora 4★ de Ignis con Chainsaw Speed que se recarga al aturdir.",
    "img": "../assets/silverpalace/cordelia.webp"
  },
  "feys": {
    "nombreCompleto": "Feys, la Anfitriona",
    "faccion": "Identidad Guardian",
    "desc": "Sanadora 4★ de Gravitas con escudo de equipo basado en DEF.",
    "img": "../assets/silverpalace/feys.webp"
  },
  "susan": {
    "nombreCompleto": "Susan, la Mensajera",
    "faccion": "Identidad Guardian",
    "desc": "Apoyo 4★ de Gravitas que agrupa enemigos y da buffs de ataque.",
    "img": "../assets/silverpalace/susan.webp"
  },
  "gucia": {
    "nombreCompleto": "Gucia, la Aprendiz",
    "faccion": "Identidad Saviour",
    "desc": "Apoyo 4★ de Resonance de Alba con debuff de vulnerabilidad y buff de equipo.",
    "img": "../assets/silverpalace/gucia.webp"
  },
  "alf": {
    "nombreCompleto": "Alf, la Criada",
    "faccion": "Identidad Hero",
    "desc": "DPS 4★ de Resonance de Ignis especialista en escopeta y Reserve Ammo.",
    "img": "../assets/silverpalace/alf.webp"
  },
  "bentham": {
    "nombreCompleto": "Bentham, la Secretaria",
    "faccion": "Identidad Outlaw",
    "desc": "DPS 4★ de Resonance de Glacies que gasta Liquid Assets en seguimientos.",
    "img": "../assets/silverpalace/bentham.webp"
  },
  "argos": {
    "nombreCompleto": "Argos, el Barman",
    "faccion": "Identidad Witness",
    "desc": "Apoyo 4★ de Glacies con buff de equipo y debuffs de vulnerabilidad.",
    "img": "../assets/silverpalace/argos.webp"
  },
  "skink": {
    "nombreCompleto": "Skink, el Estratega",
    "faccion": "Identidad Outlaw",
    "desc": "Apoyo 4★ de Radiatio con buff de daño general y buff de Radiatio.",
    "img": "../assets/silverpalace/skink.webp"
  }
};
