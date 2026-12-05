const tituloCancion = document.querySelector('.reproductor-musica h1')
const nombreCancion = document.querySelector('.reproductor-musica p')
const botonxd = document.getElementById('timi')

const menu = document.getElementById('cancionUi')
const progreso = document.getElementById('progreso')
    
const inconoControl = document.getElementById('iconoControl')
const cancion = document.getElementById('cancion')

const botonReproducirPausar = document.querySelector('.controles button.boton-reproducir-pausar')

const botonAtras = document.querySelector('.controles button.atras')
const botonAdelante = document.querySelector('.controles button.adelante')

const canciones = [
    {
        titulo: "Beggin'",
        autor: "Maneskin",
        fuente: "music/Beggin'.mp3"
    },
    {
        titulo: "Cant Stop",
        autor: "Red Hot Chili Peppers",
        fuente: "music/Can't Stop.mp3"
    },
    {
        titulo: "Clint Eastwood",
        autor: "Gorillaz",
        fuente: "music/Clint Eastwood.mp3"
    },
    {
        titulo: "Losing My Religion",
        autor: "R.E.M.",
        fuente: "music/Losing My Religion.mp3"
    },
    {
        titulo: "Get Lucky",
        autor: "Daft Punk",
        fuente: "music/Get Lucky (Radio Edit) [feat. Pharrell Williams and Nile Rodgers].mp3"
    },

    {
        titulo: "Feel Good Inc.",
        autor: "Gorillaz",
        fuente: "music/Feel Good Inc..mp3"
    },

    {
        titulo: "Hotel California",
        autor: "Eagles",
        fuente: "music/Hotel California - 2013 Remaster.mp3"
    },
    
    {
        titulo: "Jackie down the Line",
        autor: "Fontaines D.C.",
        fuente: "music/Jackie Down The Line - Fontaines D.C..mp3"
    }
]

let indiceCancionActual = 0

function actualizarCancion() {
         tituloCancion.textContent = canciones[indiceCancionActual].titulo
         nombreCancion.textContent = canciones[indiceCancionActual].autor
         cancion.src = canciones[indiceCancionActual].fuente
         cancion.addEventListener('loadeddata', function(){});
};

cancion.addEventListener('loadedmetadata', function(){
    progreso.max = cancion.duration;
    progreso.value = cancion.currentTime;
})


botonReproducirPausar.addEventListener('click', reproducirPausar)

function reproducirPausar() {
    if(cancion.paused) {
        reproducirCancion();
         
    } else {
        pausarCancion()
            
    }
};


function reproducirCancion() {
    cancion.play()
inconoControl.classList.add('bi-pause-fill')
         inconoControl.classList.remove('bi-play-fill')
}

function pausarCancion() {
    cancion.pause()
    inconoControl.classList.remove('bi-pause-fill')
         inconoControl.classList.add('bi-play-fill') 
}

cancion.addEventListener('timeupdate', function(){
    if (!cancion.paused) {
        progreso.value = cancion.currentTime;
    }
})
actualizarCancion()

progreso.addEventListener('change', function(){
   reproducirCancion()
})

botonAdelante.addEventListener('click', function(){
    indiceCancionActual = (indiceCancionActual +1) % canciones.length
    actualizarCancion()
     reproducirCancion()
});

botonAtras.addEventListener('click', function(){
    indiceCancionActual = (indiceCancionActual -1) % canciones.length
    actualizarCancion()
     reproducirCancion()
    
});
 

progreso.addEventListener('input', function(){
    cancion.currentTime = progreso.value
    pausarCancion()
})


function listaCancion() {
            canciones.forEach((c, i)=> {
                const bt = document.createElement("button");
                bt.textContent = c.titulo + " - " + c.autor
                    menu.appendChild(bt)


   bt.addEventListener('click', () => {
  indiceCancionActual = i
  actualizarCancion()
  reproducirCancion()
  
 })
            });
            
        }

listaCancion()


function actualizarRastro() {
     const min = progreso.min || 0;
     const max =  progreso.max || 100;
     const valor = progreso.value;

     const porcentaje = ((valor - min) / (max - min)) * 100;

    progreso.style.setProperty('--progreso', `${porcentaje}%`);
 
  
}

 actualizarRastro();
progreso.addEventListener('input', function(){ 
    cancion.currentTime = progreso.value;
    actualizarRastro();
})

cancion.addEventListener('timeupdate', function() {
if(!cancion.paused) {
    progreso.value = cancion.currentTime
    actualizarRastro()
}
})


cancion.addEventListener('ended', function(){
indiceCancionActual = (indiceCancionActual + 1) % canciones.length
actualizarCancion()
reproducirCancion()
})





