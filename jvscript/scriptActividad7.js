// MENÚ DESPLEGABLE

function toggleMenu(){

    document.getElementById("menu")
    .classList.toggle("show");

}

// CERRAR MENÚ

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