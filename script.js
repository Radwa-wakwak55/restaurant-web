//offers' slider 
let offers = document.querySelector('.items');
let prev = document.querySelector('.prev');
let next = document.querySelector('.next');
let index = 0;
function slide(steps){
    let total = offers.children.length;
    index = (total + index + steps) % total;
    offers.style.transform=`translateX(${-100 * index }%)`
}
next.addEventListener("click",()=>{slide(1)})
prev.addEventListener("click",()=>{slide(-1)})

//////////////////////////////////////////////

// gallary 
var Btnprev = document.getElementById("prev");
var Btnnext = document.getElementById("next");
var item = document.getElementById("boxItem");
var boxCont = document.getElementById("boxContainer");
var Btnclose = document.getElementById("close");
var images = document.querySelectorAll("#imgs img");
var imgArr = [];
for( i = 0 ; i < images.length ; i++){
imgArr.push(images[i]);
}
console.log(imgArr);
var currentIndex = 0;
function showImage(index){
    item.style.backgroundImage = `url(${imgArr[index].src})`;
}
for (var r = 0; r < imgArr.length; r++) { 
(function (r) { 
imgArr[r].addEventListener("click", function () { 
boxCont.style.display = "flex"; 
currentIndex = r; 
showImage(currentIndex); 
}); 
})(r); 
}
Btnclose.addEventListener("click" , function(){
    boxCont.style.display = "none"
})
Btnnext.addEventListener("click" , function(){
    currentIndex++ ;
    if( currentIndex === imgArr.length){
        currentIndex = 0;
    }
    showImage(currentIndex);
})

Btnprev.addEventListener("click" , function(){
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = imgArr.length -1;
    }
    showImage(currentIndex);
})
boxCont.addEventListener("click" , function(event){
    if(event.target === boxCont){
        boxCont.style.display = "none"
    }
})

/////////////////////////////////////////////

// Validation

document.getElementById("formData").addEventListener("submit",
    function (e){
e.preventDefault();
var name = document.getElementById("name").value.trim();
var email = document.getElementById("email").value.trim();
var sub = document.getElementById("sub").value.trim();
var msg = document.getElementById("msg").value.trim();

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var subError = document.getElementById("subError");
var msgError = document.getElementById("msgError");

nameError.textContent = ""
emailError.textContent = ""
subError.textContent = ""
msgError.textContent = ""
var valid = true;

if(name === ""){
    nameError.textContent = "Please Enter Your Name";
}else if( name.length < 3 || name.length > 15){
    nameError.textContent = "Name Must Be 3-15 Characters";
    valid = false;
}
if(email === ""){
    emailError.textContent = "Please Enter Your Email";
}else if(email.indexOf("@") === -1 || email.indexOf(".") === -1){
    emailError.textContent = "Please Enter A Valid Email";
    valid = false;
}
if(sub !== "" && sub.length < 3){
    subError.textContent = "Subject Must Be At Least 3 Characters";
}else if(sub === ""){
    subError.textContent = "Please Enter Your Subject";
    valid = false;
}
if(msg !== "" && msg.length < 5){
    msgError.textContent = "Message Must Be At Least 5 Characters";
}else if(msg === ""){
    msgError.textContent = "Please Enter Your Message";
    valid = false;
}
if(valid){
    alert("Form submitted successfully!");
}
}
);

///////////////////////////////////////////


 // やっと終わった！！！ やったーーーー!!!!!
// よかった〜〜〜！！

