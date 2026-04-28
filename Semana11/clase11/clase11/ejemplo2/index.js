// No se ha cargado
const formulario = document.getElementById("form-registro");

function validarCedula(valor) {
  // Si valor  es diferente de null, undefined, false, *0
  if (!valor) {
    return "La cédula es requerida";
  }

  if (!/^\d{9}$/.test(valor)) {
    return "La cédula debe tener 9 digitos";
  }

  return "";
}

function validarEmail(valor) {
  if (!valor) return "El correo es requerido";

  // REGEX
  const expresionRegular = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!expresionRegular.test(valor)) {
    return "Correo inválido.";
  }

  return "";
}

function validarContrasena(valor) {
  if (!valor) return "La contraseña es requerida";
  if (valor.length < 8) {
    return "Mínimo 8 caracteres";
  }

  if (!/[a-z]/.test(valor)) return "Debe tener al menos una minúscula";
  if (!/[A-Z]/.test(valor)) return "Debe tener al menos una mayúscula";
  if (!/[0-9]/.test(valor)) return "Debe tener al menos un número";
}

function mostrarError(idCampo, mensaje) {
  const input = document.getElementById(idCampo);
  const error = document.getElementById(`error-${idCampo}`);

  error.textContent = mensaje;

  if (mensaje) {
    input.classList.add("invalido");
    input.classList.remove("valido");
  } else {
    input.classList.remove("invalido");
    input.classList.add("valido");
  }
}

document.getElementById("cedula").addEventListener("input", function (e) {
  mostrarError("cedula", validarCedula(e.target.value));
});

document.getElementById("email").addEventListener("input", (e) => {
  mostrarError("email", validarEmail(e.target.value));
});

document.getElementById("password").addEventListener("input", (e) => {
  mostrarError("password", validarContrasena(e.target.value));
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const datos = Object.fromEntries(new FormData(formulario));

  const errores = {
    cedula: validarCedula(datos.cedula),
    email: validarEmail(datos.email),
    password: validarContrasena(datos.password),
  };

  mostrarError("cedula", errores.cedula);
  mostrarError("email", errores.email);
  mostrarError("password", errores.password);

  // OR
  const hayErrores = errores.cedula || errores.email || errores.password;

  if (!hayErrores) {
    console.log("Formulario válido, enviando:", datos);
    alert("Registro exitoso!");
    formulario.reset();

    formulario.getElementsByTagName("input").forEach(function (i) {
      i.classList.remove("valido");
    });
  }
});
