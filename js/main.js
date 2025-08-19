let btn =document.querySelector("#navbar .items .icon");
let icons= document.querySelector("#navbar .icons");



function change(){
    if(icons.style.display=="none"){
        icons.style.display="block";
    }
    else{
        icons.style.display="none";
    }
}
btn.addEventListener("click",change);

// ===============================
// setInterval(myImage, 120);

// function myImage() {
//   const date = new Date();
//   document.getElementById("demo").innerHTML = date.toLocaleTimeString();
// }
// setInterval(function() {myFunc()}, 2000);
// function myFunc() {
// document.images[0].src="./images/2.jpg" ;
//  document.images[1].src="./images/3.jpg" ; 
// document.images[2].src="./images/4.jpg" ; 
// }
// ============================================
let hideContainer = document.querySelector("#hideContainer");
let btnShow =document.querySelector("button");

function show(){
if(hideContainer.style.display=="none"){
    hideContainer.style.display="block";
    btnShow.style.background="red";
    
  btnShow.innerText="Show Less";
}
else{
    hideContainer.style.display="none";
    btnShow.style.background="rgb(4, 106, 165)";
    btnShow.innerText="Show More";
}
}
btnShow.addEventListener("click",show);

let text = document.querySelector(".text p");
let btnRead =document.querySelector(".read");
let video = document.querySelector(".text video");

let theem="true";
function watch(){
if(theem=="true"){
    video.style.display="block";
    text.style.display="none";
    btnRead.innerHTML="Read Me";
    theem="false";
}
else{
  video.style.display="none";
    text.style.display="block";
    btnRead.innerHTML="Watch Me";
    theem="true";
}
}
btnRead.addEventListener('click',watch);
// =======================================
let bt=document.querySelectorAll(".aaa button");
let p=document.querySelectorAll(".aaa p");
let theemm ="true";

bt.forEach((item,index)=>{
item.addEventListener("click",function (){
    if(theemm=="true"){
            p[index].style.display="block";
theemm="false";
    }else{
                   p[index].style.display="none";
 theemm="true";
    }
});
});
