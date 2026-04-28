let persona = {
  nombre: "Luis",
  apellido: "Cascante",
  edad: 30,
};

console.log(persona);

persona.nombre = "Speedy";

console.log(persona);

persona["apellido"] = "Gonzales";

console.log(persona["apellido"]);

delete persona.edad;

console.log(persona);
