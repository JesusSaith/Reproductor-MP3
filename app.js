const tituloCancion = 
document.querySelector(".reprodcutor-musica h1");
const nombreArtista = 
document.querySelector(".reprodcutor-musica p");


const progresoCancion =
document.getElementById("progreso");
const nombreCancion =
document.getElementById("cancion");


const botonAtras = 
document.querySelector(".controles button.atras");
//console.log(botonAtras)
const botonAdelante = 
document.querySelector(".controles button.siguiente");


const iconoControl = 
document.getElementById("iconoControl");
const botonRepPau = 
document.querySelector(".controles button.boton-reproducir-pausar");
//console.log(botonRepPau);

//AQUI VAN LAS CANCIONES
const canciones = [
    {
        titulo: "",
        nombre: "",
        fuente: ""
    }
    ];

let indiceCancion = 0;

function actualizarCancion(){
    tituloCancion.textContent = 
    canciones[indiceCancion.titulo];
    nombreArtista.textContent =
    canciones[indiceCancion.nombre]
    nombreCancion.src =
    canciones[indiceCancion].fuente;
    nombreCancion.addEventListener("loadeddata, function(){}")
};

botonRepPau.addEventListener("click", reproducirPausar );

function reproducirPausar(){
    //reproducirCancion();
    if(nombreCancion.paused){
        reproducirCancion();
        
    }else{
        pausarCancion();
        
    }
}

function reproducirCancion(){
    nombreCancion.play()
    iconoControl.classList.add("bi-pause-circle")
    iconoControl.classList.remove("bi-play-fill")
}

function pausarCancion(){
    nombreCancion.pause();
    iconoControl.classList.remove("bi-pause-circle")
    iconoControl.classList.add("bi-play-fill")
}

nombreCancion.addEventListener("timeupdate", function(){
    if(!nombreCancion.paused){
        progresoCancion.value = nombreCancion.currentTime;
    }
});

progresoCancion.addEventListener("input", function(){
    nombreCancion.currentTime = progresoCancion.value;
});

progresoCancion.addEventListener("change", function(){
    reproducirCancion();
});

botonAdelante.addEventListener("click", function(){
    indiceCancion = (indiceCancion + 1) % canciones.length
    //console.log(indiceCancion);
    actualizarCancion();
    reproducirCancion();
});

botonAtras.addEventListener("click", function(){
    indiceCancion = (indiceCancion - 1 + canciones.length) % canciones.length
    //console.log(indiceCancion);
    actualizarCancion();
    reproducirCancion();

    });
//actualizarCancion();
