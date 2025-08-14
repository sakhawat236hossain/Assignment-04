function  onlyCharacter( str ) {
    if(  str === true || Array.isArray(str)){
        return "Invalid"
    }    
   let result = str.replace(/\s+/g, '');
   const character = result.toUpperCase()
    
   return character
}


const i = onlyCharacter(true)
console.log(i);