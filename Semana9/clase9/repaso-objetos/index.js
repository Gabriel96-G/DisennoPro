const objeto = {
  nombre: "Juan",
  edad: 30,
  peso: 70,
};

// Cómo acceder a las propiedades de un objeto
// Forma 1: Notación de punto
const nombre = objeto.nombre; // "Juan"
// Forma 2: Notación de corchetes
const edad = objeto["edad"]; // 30

// Cómo modificar un objeto
objeto.peso = 100;
objeto["nombre"] = "Luis";

// Cómo agregar un atributo
objeto.altura = 2;
objeto["grasa"] = 28;

// Cómo eliminar un atributo
delete objeto.grasa;

console.log(objeto);

const padrePrueba = {
  nombre: "Miguel",
  apellido: "Ay!",
};
// Qué carajos hago si tengo un objeto dentro de otro objeto?
const brandon = {
  nombre: "Brandon",
  apellido: "Urroz",
  plan: "Técnico en software",
  padre: padrePrueba,
  fechaNacimiento: {
    dia: 35,
    mes: 14,
    anno: -5,
  },
  cursos: [
    {
      nombre: "Progra web",
      codigo: "123123",
      creditos: "25",
      profesor: {
        nombre: "Luis",
        apellido: "Cascante",
        esFeo: true,
        nosCaeBien: false,
        cursos: [
          {
            nombre: "Optimización y programación numérica",
          },
          {
            nombre: "Gráficos por computadora",
          },
        ],
      },
    },
  ],
};

const bryan = {
  nombre: "Bryan",
  apellido: "Morales",
  plan: "Técnico en web",
  padre: {
    nombre: "Pedro",
    apellido: "Pe!",
  },
  fechaNacimiento: {
    dia: 35,
    mes: 14,
    anno: -5,
    tiempo: {
      hora: 12,
      minuto: 59,
    },
  },
};

const plan = brandon.plan; // Técnico en sofware
const padre = brandon.padre;
const nombrePadre = padre.nombre; // Miguel
const nombreV2 = brandon.padre.nombre;

const plan1 = bryan.plan; // Técnico en web
const padre1 = bryan.padre;
const nombrePadre1 = padre1.nombre; // Pedro
const nombreBryanV2 = bryan.padre.nombre;
const diaNacimientoBryan = bryan.fechaNacimiento.dia;
const minutosNacimientoBryan = bryan.fechaNacimiento.tiempo.minuto;

// El nombre del primer curso que está llevando Brandon
const nombreCurso = brandon.cursos[0].nombre;

// Quiero el nombre del profesor del primer curso que está llevando Brandon
const profesor = brandon.cursos[0].profesor.nombre;

// El nombre del segundo que está llevando el profesor del primer curso que está llevando Brandon
const nombreCursoProfe = brandon.cursos[0].profesor.cursos[1].nombre;
