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


const i = resultReport(100);
console.log(i);