
let Anshul=()=>{

//  let Show=  document.getElementById('text')
//  let Show=  document.getElementsByClassName('text')
 let Show=  document.querySelector('#text')

// Show.innerText
 Show.innerHTML = "Hello i am <b> Anshulll </b>"

 Show.style.color="red" 
 Show.style.fontSize="30px"


}
let removee=()=>{

let show= document.querySelector(".anshul")

show.style.display="none"



}
let colorr=()=>{
let show=document.querySelector(".xyz")
show.style.backgroundColor="red"




}
let box1=()=>{
let show=document.querySelector(".boxx")
show.style.backgroundColor="red"


}
let box2=()=>{
let show=document.querySelector(".boxx")
show.style.backgroundColor=("black")


}
let box3=()=>{
let show=document.querySelector(".boxx")
 show.style.backgroundColor=("blue")




}

 let ammm=()=>{
let a=document.querySelector(".nn")
a.style.backgroundImage="url('1.png')"

}

let ab=()=>{
let a=document.querySelector("#img1")

a.src="2.png"



}

let ab1=()=>{
let a=document.querySelector("#img1")
a.src="3.png"

}

let ab2=()=>{
let a=document.querySelector("#img1")
a.src="4.png"
}


let tt=(anshull)=>{
let a=document.querySelector("#tnt")

a.src = anshull.src


}
let immg=(bb)=>{
    let a=document.querySelector("#imm")
    a.src=bb.src

}



let Add=()=>{

    let Display= document.querySelector('#showw')

    let inp1 = document.querySelector("#inp1").value
    let inp2 = document.querySelector("#inp2").value

    Display.innerHTML = Number(inp1) + Number(inp2)

}

let Addd=()=>{

    let Display= document.querySelector('#showw')

    let inp1 = document.querySelector("#inp1").value
    let inp2 = document.querySelector("#inp2").value

    Display.innerHTML = Number(inp1) - Number(inp2)

}

let Add2=()=>{

    let Display= document.querySelector('#showw')

    let inp1 = document.querySelector("#inp1").value
    let inp2 = document.querySelector("#inp2").value

    Display.innerHTML = Number(inp1) / Number(inp2)

}
let Add3=()=>{

    let Display= document.querySelector('#showw')

    let inp1 = document.querySelector("#inp1").value
    let inp2 = document.querySelector("#inp2").value

    Display.innerHTML = Number(inp1) * Number(inp2)

}

let datee=()=>{

let a=document.querySelector("#date1")
let b=document.querySelector('#datee').value
if(b<=18){alert("You are  not eligible")}
else{alert("You are eligible")}

}
   
let pas=()=>{
let a = document.querySelector("#a").value
let b = document.querySelector("#b").value
if(a== "anshul" && b==123){alert("Login Successful")}
else{alert("Invalid Username or Password")}




}

let dd=()=>{
let a=document.querySelector('#marks').value
let b=document.querySelector('#show')
if (a>=80 && a <=100){b.innerHTML="Grade A"}
else if(a>=60 && a <=80){b.innerHTML="Grade B"}
else if(a>=30 && a <=60){b.innerHTML="Grade C"}
else if (a>=0 && a <=30){b.innerHTML="FAIL"}
else{b.innerHTML="incorrect value"}


}

let welcom=()=>{
let a=document.querySelector('#ab')
a.innerHTML="Hello JavaScript"





}
let change=()=>{

let a=document.querySelector('#car')
a.src=("car.jpg")



}

let change1=()=>{

let a=document.querySelector('#car')
a.src=("bull.jpg")




}
let change2=()=>{
let a=document.querySelector('#car')
a.src=("akm.jpg")




}
let unit=()=>{

let a=document.querySelector('#bill').value
let b=document.querySelector('#ans')
if(a>=0 && a<=100){b.innerHTML="Low Usage"}
else if(a>=101 && a<=200){b.innerHTML="medium Usage"}
else if(a>=201 && a<=300){b.innerHTML="high Usage"}
else{b.innerHTML='very high usage'}
}