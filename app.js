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

const erenSonido = new Audio('sound/eren-yeager-scream.mp3');
const eren = document.getElementById('eren')
const canciones = [
    {
        titulo: "Apocalypse",
        autor: "Cigarettes After Sex",
        fuente: "music/Apocalypse.mp3"
    },
    {
        titulo: "brutal",
        autor: "Olivia Rodrigo",
        fuente: "music/brutal.mp3"
    },
    {
        titulo: "Californication",
        autor: "Red Hot Chili Peppers",
        fuente: "music/Californication.mp3"
    },
    {
        titulo: "Cinnamon Girl",
        autor: "Lana Del Rey",
        fuente: "music/Cinnamon Girl.mp3"
    },
    {
        titulo: "Cry",
        autor: "Cigarettes After Sex",
        fuente: "music/Cry.mp3"
    },
    {
        titulo: "deja vu",
        autor: "Olivia Rodrigo",
        fuente: "music/deja vu.mp3"
    },
    {
        titulo: "End of Beginning",
        autor: "Djo",
        fuente: "music/End of Beginning.mp3"
    },
    {
        titulo: "Espresso",
        autor: "Sabrina Carpenter",
        fuente: "music/Espresso.mp3"
    },
    {
        titulo: "I Wanna Be Yours",
        autor: "Arctic Monkeys",
        fuente: "music/I Wanna Be Yours.mp3"
    },
    {
        titulo: "K.",
        autor: "Cigarettes After Sex",
        fuente: "music/K..mp3"
    },
    {
        titulo: "Lies (feat. Lana Del Rey)",
        autor: "Zach Bryan / Lana Del Rey",
        fuente: "music/Lies (feat. Lana Del Rey).mp3"
    },
    {
        titulo: "Please Please Please",
        autor: "Sabrina Carpenter",
        fuente: "music/Please Please Please.mp3"
    },
    {
        titulo: "Summertime Sadness",
        autor: "Lana Del Rey",
        fuente: "music/Summertime Sadness.mp3"
    },
    {
        titulo: "Sunsetz",
        autor: "Cigarettes After Sex",
        fuente: "music/Sunsetz.mp3"
    },
    {
        titulo: "Young And Beautiful",
        autor: "Lana Del Rey",
        fuente: "music/Young And Beautiful.mp3"
    },
    {
        titulo: "traitor",
        autor: "Olivia Rodrigo",
        fuente: "music/traitor.mp3"
    }
]

console.log(canciones[7].titulo)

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


                      if(c.autor === "Sabrina Carpenter") {
                           bt.style.color = "#b90e0e";
                           }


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

eren.addEventListener('click', function(){

erenSonido.play()



})