const header = document.querySelector('header');
window.addEventListener('scroll',function(){
    header.classList.toggle('sticky', window.scrollY > 60);
});
const imagenes = [
    "{% static 'clientes/img/hotel1.jpg' %}",
    "{% static 'clientes/img/hotel2.jpg' %}",
    "{% static 'clientes/img/imagen_hotel.jpg' %}",
    "{% static 'clientes/img/hotel3.jpg' %}"
]

const heroSection = document.querySelector('.hero');
const intervalo = 5000;
let indiceImagen = 0;

function cambiarImagen() {
    heroSection.style.background =`linear-gradient(to left,
        rgba(137,41,73,0.7),
        rgba(67,106,172,0.7),
        rgba(67,183,184,0.7)
    ), url(${imagenes[indiceImagen]})`;
    indiceImagen = (indiceImagen + 1) % imagenes.length;
}
cambiarImagen();
setInterval(cambiarImagen, intervalo);

//muestra el menu en pantallas pequeñas
let menu= document.querySelector('#menu-icon');
let navbar = document.querySelector('.menu');
let enlaces= document.querySelectorAll('.menu a')

menu.onclick = () => {
    navbar.classList.toggle('open');
    menu.classList.toggle('bx-x');
};

enlaces.forEach(link =>{
    link.onclick = () =>{
        navbar.classList.remove('open');
        menu.classList.remove('bx-x');
    };

});

// Validación del formulario de contacto
const formulario = document.getElementById("formContacto");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();
    let resultado = document.getElementById("resultado");

    // Verificar que el nombre tenga datos
    if (nombre === "") {
        resultado.textContent = "Por favor, escribe tu nombre.";
        return;
    }

    // Verificar que el mensaje tenga datos
    if (mensaje === "") {
        resultado.textContent = "Por favor, escribe un mensaje.";
        return;
    }

    // Verificar que el correo sea válido
    let correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!correoValido.test(correo)) {
        resultado.textContent = "Por favor, escribe un correo electrónico válido.";
        return;
    }

    // Si todos los datos son correctos
    resultado.textContent = "Mensaje enviado correctamente.";

    formulario.reset();
});

var typed = new Typed('#typed',{
    strings:['Disfruta de una estancia inolvidable',
        'Tu comodidad es nuestra prioridad',
        'Haz de cada viaje una experiencia',
        'El descanso que mereces comienza aquí'
    ],
    typeSpeed: 50,
    backSpeed: 50,
    loop: true,
    cursorChar: ""
})

const swiper = new Swiper('.swiper', {
  // Optional parameters
    direction: 'horizontal',
    loop: true,

  // If we need pagination
    pagination: {
    el: '.swiper-pagination',
    },

  // Navigation arrows
    navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
    },

  // And if we need scrollbar
    scrollbar: {
    el: '.swiper-scrollbar',
    },
});