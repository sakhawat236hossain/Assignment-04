function totalFine( fare ) {
    if(typeof fare !== "number" || fare <= 0){
      return "Invalid"
    }
     const fine = fare+fare * ( 20 / 100) + 30 ;     
    return fine;
}

const i = totalFine("65")
console.log(i);