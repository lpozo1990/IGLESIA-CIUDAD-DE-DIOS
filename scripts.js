const boton = document.querySelector('#boton1');
boton.addEventListener('click', () => IraSecciones("doctrina"));

const boton2 = document.querySelector("#boton2")
boton2.addEventListener('click', () => IraSecciones("contacto"));


function IraSecciones(section) {
    const seccionDestino = document.getElementById(section);
    window.scrollTo(0, seccionDestino.offsetTop - 100)
}

const formContacto = document.querySelector('#form-contacto');
formContacto.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Este formulario aún no está conectado a un servicio de envío. Por favor contáctanos directamente mientras tanto.');
    formContacto.reset();
});

