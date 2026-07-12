const loginForm= document.querySelector("form");

loginForm.addEventListener("submit",function (event){
event.preventDefault();

const email= document.getElementById("email").value;
const password= document.getElementById("password").value;

if(email === "" || password === ""){
    alert("please enter email and password!");
    return;
}
// get user details from local storage
const user = JSON.parse(localStorage.getItem("user"));

if(user === null ){
    alert("account not found! please sign up first.");
    return;
}

if(email === user.email && password === user.password){
alert("login successful !");
window.location.href = "product.html";   //change this page if needed
}else{
    alert("invalid email or  password");
}
});