
type personaInterface = {
    firstName:string;
    lastName:string;
    age:number;
    gender:string;
    address?:addressInterface;
}

interface addressInterface {
    country:string;
    city:string;
}

//let firstName = ""

const persona:personaInterface = {
    firstName: 'Nicolas',
    lastName: 'Caceres',
    age:42,
    gender:'male',
    address: {        
        country:'chile',
        city: 'santiago',
    }
}

const mostrar = ({ firstName,lastName ,age = 0 }:personaInterface) => {    
    
    console.log(firstName);
    console.log(lastName)
    console.log(age)
    
}

mostrar(persona)

// const mostrar = (persona:personaInterface) => {

//     const { firstName: firstName2 , lastName , age , gender } = persona;
//     console.log(firstName2);
//     console.log(lastName)
//     console.log(age)
//     console.log(gender)
// }



// const { firstName: firstName2 , lastName , age , gender } = persona;

// console.log(firstName2)
// console.log(lastName)
// console.log(age)
// console.log(gender)

// console.log(persona.firstName);
// console.log(persona.lastName);
// console.log(persona.age);
// console.log(persona.gender);