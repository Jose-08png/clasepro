// const nombre  = "Jose"
// const edad = 30;
// const altura = 1.68;

//Creacion de objetos literal 
const persona  = {
 
    nombre: "Jose ",
    apellido: "Hernandez",
    edad: 22,
    DUI: "06609752-8",
    altura :1.68,
    telefono: "93088115",
    Genero: "Masculino",
    

    
    
};

//imprimer objeto 
console.log(persona.nombre);


//Agragemaos mas propiedad  al objeto 
persona.imagen = "imagen.jpg";

console.log(persona);

//Elinando las propieades del objeto
delete persona.altura;
console.log(persona);


//Modificamos el valor de una proiedad o llave 
persona.nombre = "pastor";
console.log(persona);


//Asignando el valor de la propiedad  del objeto de una variable

const nom = persona.nombre
console.log(nom);


//Destructuring
// const {nombre} = persona;
// console.log(nombre);

// const{edad} = persona;
// console.log(edad);

const{nombre,edad} = persona;
console.log(nombre);
console.log(edad);



