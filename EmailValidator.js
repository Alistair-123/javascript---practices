const domain = [
  { name: 'google' }, 
  { name: 'yahoo' }, 
  { name: 'outlook' }, 
  { name: 'icloud' }, 
  { name: 'protonmail' }, 
  { name: 'aol' }, 
  { name: 'zoho' }, 
  { name: 'gmx' }
];

const text = 'hellow@google'
const validate = text.split('@')

const part1 = validate[0] //hellow
const part2 = validate[1] //google


const validating = () => {
    const localPartRegex = /^[a-zA-Z0-9._-]+$/; 
    
    if(part1.length <= 2){
        return console.log('Error email should be greater than 2')
    }
    
     if (!localPartRegex.test(part1)) {
        return console.log('Error: Email characters are not valid');
    }
    const valid = domain.some(d => d.name === part2)
    if(!valid){
        return console.log('Error domain not valid!')
    }else{
        return console.log('Domain is Good!')
    }
}

validating()

// summary built in function method the is used and i learned is
// 
//      .split() - splits the word base on the condition u putted inside .split 
//      .test()  - if word is addded inside and conditionally test if the word inside 
//                 corresponds to the condition of the variable 
//                 e.g if (!localPartRegex.test(part1))
//      .some()  - accepts whether the specified callback 
//                 function returns true for any element of an array
//                 const valid = e.g domain.some(d => d.name === part2)