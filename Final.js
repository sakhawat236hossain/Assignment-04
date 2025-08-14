function totalFine( fare ) {
    if(typeof fare !== "number" || fare <= 0){
      return "Invalid"
    }
     const fine = fare+fare * ( 20 / 100) + 30 ;     
    return fine;
}

function  onlyCharacter( str ) {
    if(  str === true || Array.isArray(str)){
        return "Invalid"
    }    
   let result = str.replace(/\s+/g, '');
   const character = result.toUpperCase()
    
   return character
}


function  bestTeam( player1, player2 ) {
  const score1 = player1.foul+player1.cardY+player1.cardR;
 const score2 = player2.foul + player2.cardY + player2.cardR;
if(typeof player1 !== "object" || typeof player2 !=="object"){
    return "Invalid"
}
   if(score1 > score2){
    return player1.name
   }else if(score2 > score1){
    return player2.name
   }else{
    return "Tie"
   }
 

}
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


function  resultReport( marks ) {
    
    if(!Array.isArray(marks)){
        return "Invalid"
    }
      let total = 0;
      let pass = 0;
 for (let i = 0; i < marks.length;i++){
     total += marks[i];
     if(marks[i] >= 40){
      pass++;
     }
 }
   let fail = marks.length - pass;
  let finalScore = marks.length === 0 ? 0: Math.round(total/marks.length);
  return {
finalScore:finalScore,
pass:pass,
fail : fail
 }
  
}