// MENÚ DESPLEGABLE

function toggleMenu(){

    document.getElementById("menu")
    .classList.toggle("show");

}

// CERRAR MENÚ SI SE HACE CLICK FUERA

window.onclick = function(event){

    if(!event.target.matches('.dropbtn')){

        let dropdowns =
        document.getElementsByClassName("dropdown-content");

        for(let i = 0; i < dropdowns.length; i++){

            let openDropdown = dropdowns[i];

            if(openDropdown.classList.contains('show')){

                openDropdown.classList.remove('show');

            }

        }

    }

}

/* =====================================
   ABRIR IMAGEN EN PANTALLA COMPLETA
===================================== */

const images = document.querySelectorAll(".actividad-content img");

// CREAR OVERLAY

const overlay = document.createElement("div");

overlay.id = "imageOverlay";

overlay.style.position = "fixed";
overlay.style.top = "0";
overlay.style.left = "0";
overlay.style.width = "100%";
overlay.style.height = "100%";

overlay.style.background = "rgba(0,0,0,0.95)";

overlay.style.display = "none";

overlay.style.justifyContent = "center";
overlay.style.alignItems = "center";

overlay.style.zIndex = "5000";

overlay.style.cursor = "zoom-out";

// IMAGEN GRANDE

const overlayImg = document.createElement("img");

overlayImg.style.maxWidth = "95%";
overlayImg.style.maxHeight = "95%";

overlayImg.style.borderRadius = "10px";

overlayImg.style.boxShadow =
"0 0 30px rgba(255,255,255,0.2)";

overlay.appendChild(overlayImg);

document.body.appendChild(overlay);

/* ABRIR IMAGEN */

images.forEach(img => {

    img.style.cursor = "zoom-in";

    img.addEventListener("click", () => {

        overlay.style.display = "flex";

        overlayImg.src = img.src;

    });

});

/* CERRAR */

overlay.addEventListener("click", () => {

    overlay.style.display = "none";

});