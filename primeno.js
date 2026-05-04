function prime(num){
    if(num<=1){
        return false;
    }
        for(let i=2;i<num;i++){
            if(num%i===0){
                return false;
            }
        }
    return true;
    }
let n=5;
if (prime(n)){
    console.log("Number is prime");
}
else{
    console.log("Number is not prime");
}
