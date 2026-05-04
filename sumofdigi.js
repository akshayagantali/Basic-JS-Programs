let a=123;
let n=0;
while(a!=0){
   let digi=a%10;
   n=n+digi;
   a=Math.floor(a/10);
}
console.log(n);