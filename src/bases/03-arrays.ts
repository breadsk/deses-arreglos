


const uuseState = ( value:string ) => {

    return [value,(newValue:string) => {
            console.log(newValue)
        },
    ] as const;
}

const [ name , setName ] = uuseState('Nicolas')

console.log(name)
setName('Vladimir')

// const personajes = ['yamcha','satan','puar']

// const [ , p2 , p3 ] = personajes;

// console.log({ p2 , p3 })


// const returnArrayFn = () => {
//     return ['ABC' , 123] as const
// }

// const [ letters , numbers ] = returnArrayFn();

// console.log(letters + "D")
// console.log(numbers + 1)
