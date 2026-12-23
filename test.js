

// take a number from user and check it is positive or negative
// take a number fro, user and prinnt only even number to that number
// grading system 0-33 C , 33-60 B , 60-100 A , inavlid number -1 100+ 
// take a number and print factorial from that number 
// replce (Dndc into Home) and find total charcter of string
//  "hello dndc from DNDC"

let Ann=()=>{
let ann = prompt("enter your marks")
if(ann>=0 && ann<= 33  ) {

    alert("c")

} 
 else if ( ann>=33&&ann<=60)
    {
        alert("b")
   // &&  || 
 }
   else if (ann>=60 && ann<=100){

     alert("a")
    
         
   }
   else{
    alert("invalid number")
   }
 }   

 let positive=()=>{
let positive= Number(prompt("enter your number"))
if( positive <= 0  ){
alert("positive") }

else if ( positive >= 0) {
    alert("negative")
}

else{
    alert ("null")
}


 }
 let a =()=>{
let a = prompt("enter number")
if(a%2== 0) { alert("even")}
else{
    alert("odd")
}



 }


let b= "hello dndc from DNDC"
console.log(b.replace(/dndc/gi,"home"))


let nn =()=>{
let n = Number(prompt("enter number"))
for( i=0 ; i<=n; i++)
if(i%2 != 0 ){
    console.log(i)
}


}
let bb =()=>{
let nu = Number(prompt("enter any number"))
for( i=0; i<=nu ; i++){

    
        console.log(i)
    

}
}
  
let print =()=>{
for(let i=1 ; i<=10; i++){
    console.log (i)
}
}
let qus =()=>{
for(let i=10 ; i>=0; i--){
    console.log (i)
}
}
 let even =()=>{
for (let i=0 ; i<=20; i++){
if(
i%2 == 0 ){console.log(i)}    
}




 }
 let obb =()=>{
for (let i=0 ; i<=20; i++){
if(i % 2 != 0 )
    {console.log(i)}    
}




 }

 let Sum =()=>{
for (let i=0 ; i<=10 ; i++){
    console.log("5x"+ i + "="+(5*i));
}



 }
 let ff =()=>{
let find = 1;
for (let i=1; i<=5 ; i++){
find = find * i;

}
console.log("factorial =", find );

 }
 let sq =()=>{
for(let i=1 ; i<=10 ; i++){
    console.log(i*i)
}




 }

 let aa =()=>{

for(let i=1 ; i<=100 ; i++){

    if(i % 4 == 0 )
        {
        console.log("🧠"+i);
        }
}
 }

 let hn =()=>{
for(let i=1 ; i<=100; i++){
    if (i % 3==0 && i % 5 ==0){
        console.log(i)
    }
}
 }


 let Xyz =()=>{
let a = Number(prompt("enter a number"))
let b = 1;

for ( let i= 1 ; i<=a ; i++){
    b *=i;
}

alert(b);

 }
 Xyz()
 let the =()=>{
let a = Number(prompt("enter number"))
for (let i=0; i<=a ; i++){
    console.log(i)
}



    
 }
 console.log(3>2>1)