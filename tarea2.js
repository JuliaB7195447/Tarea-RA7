let API = "https://api.raulserranoweb.es/rest.php";           //devuelve datos de las bicis
let IMG = "https://api.raulserranoweb.es/imagenes_art/";      //carga las img

    let articulos = document.getElementById("articulos");
    let categoria = document.getElementById("categoria");

    // 2a. al cargar la página saca todas las bicis
    window.addEventListener("load", cargarBicis);

    // 2d. al elegir la categoria, pide datos de nuevo
    categoria.addEventListener("change", cargarBicis);

    function cargarBicis() {

        //crea parametros GET
        let parametros = new URLSearchParams();

        //si no es select "Todas", se añade cat=... (2d)
        if (categoria.value !== "") {
          parametros.append("cat", categoria.value);
        }

        //URL final
        let url = API;

        if (parametros.toString() !== "") {
          url = API + "?" + parametros;
        }

        //peticio GET con fetch
        fetch(url)
          .then((respuesta) => respuesta.json())        //respuesta se convierte a JSON
          .then((datos) => mostrarDatos(datos))         // muestra bicis en pantalla
          .catch((e) => alert(e.message));              //muestra mensaje si hay error
    }

    function mostrarDatos(datos, titulo) {
        articulos.innerHTML = "";               //vacia contenedor para no duplicar los articulos

        for (let i in datos) {                  //recorre bicis recibidas
          let articulo = document.createElement("article");

          //2b. añade img del articulo
          let imagen = document.createElement("img");
          imagen.src = IMG + datos[i].cod;

          let nombre = document.createElement("p");
          nombre.innerHTML = "<b>Nombre:</b> " + datos[i].nom;

          let descripcion = document.createElement("p");
          descripcion.innerHTML = "<b>Descripción:</b> " + datos[i].des;

          let cat = document.createElement("p");
          cat.innerHTML = "<b>Categoría:</b> " + datos[i].cat;

          //se añade los elementos al article en orden
          articulo.appendChild(imagen);
          articulo.appendChild(nombre);
          articulo.appendChild(descripcion);
          articulo.appendChild(cat);

          //añade article al contenedor principal
          articulos.appendChild(articulo);
        }
    }
