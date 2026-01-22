 const btn1 = document.querySelector('.btn');
const input = document.querySelector('#input');
const copyIcon = document.querySelector('.fa-copy');
const alertContainer = document.querySelector('.alert-container');



 btn1.addEventListener("click", () =>{
    createPassword();
 })


 copyIcon.addEventListener("click", () =>{
    copyPassword();
 })

 function createPassword(){
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 12;
    let password = "";
    for(let i=0; i< passwordLength; i++){
        const randomNumber = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomNumber, randomNumber +1);
   
    }
    input.value = password;
}



function copyPassword(){
    input.select();
    input.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(input.value);
    alert("Password copied to clipboard");
    alertContainer.innerText = "Password copied to clipboard";
}