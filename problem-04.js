function  isSame(arr1 , arr2 ) {
     if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";                                
    }
    if(arr1.length !== arr2.length){
   return false  
}
 for(let i = 0; i < arr1.length;i++){
    if(arr1[i] !== arr2[i]){
    return false
    }
}
return true
}

const b = [[1, undefined , 3] , [1,null ,3]]
const i = isSame(b[0],b[1])
console.log(i);

