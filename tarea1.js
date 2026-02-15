//endpoint q devuelve los usuarios en JSON
let url = "https://jsonplaceholder.typicode.com/users";

        let texto = document.getElementById('texto');
        let boton = document.getElementById('boton');
        let tabla = document.getElementById('tabla');

        //guardo los usuarios para no hacer peticion cada vez que se busca
        let usuarios = [];

        //1a.se carga al abrir la página, hace petición GET y pinta la tabla
        window.addEventListener("load", cargarDatos);

        //1b. evento del boton, filtra los usuarios por el texto introducido y muestra resultados
        boton.addEventListener("click", buscar);

        function cargarDatos(){

            fetch(url)              //hace petición GET a url
                .then(respuesta => respuesta.json())    //respuesta se convierte a JSON
                .then(datos => {
                    usuarios = datos;                   //guarda usuarios para no hacer peticion cada vez que se busca
                    mostrarDatos(usuarios);             //muestra todos los usuarios en la tabla
                })
                .catch(error => alert(error.message));  //mensaje si hay error
        }

        function buscar(){

            let t = texto.value.toLowerCase();

            let filtrados = usuarios.filter(u =>
                u.name.toLowerCase().includes(t)        //includes() permite buscar x cualquier cadena que contenga 1b.
            );

            mostrarDatos(filtrados);
        }

        function mostrarDatos(datos){

            tabla.innerHTML = "";            //vacia tabla para no duplicar resultados

            for(let usuario of datos){

                let fila = document.createElement("tr");

                let col1 = document.createElement("td");
                col1.textContent = usuario.name;

                let col2 = document.createElement("td");
                col2.textContent = usuario.address.street;

                let col3 = document.createElement("td");
                col3.textContent = usuario.address.city;

                //añade columnas a la fila
                fila.appendChild(col1);
                fila.appendChild(col2);
                fila.appendChild(col3);

                //añade fila al tbody de la tabla
                tabla.appendChild(fila);
            }
        }