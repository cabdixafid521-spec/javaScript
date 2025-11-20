//all elements

const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const form = document.querySelector("form");

const showError = (input, message) => {
    let parentElement = input.parentElement;
    parentElement.classList = 'form-control error';
    const small = parentElement.querySelector('small');
    const successIcon = parentElement.querySelector('i')[0];
    const errorIcon = parentElement.querySelector('i')[1];

    errorIcon.style.visibility = 'visible';
    successIcon.style.visibility = 'hidden';
    small.innerText = message;

}
const showSuccess = (input) => {
    let parentElement = input.parentElement;
    parentElement.classList = 'form-control success';
    const successIcon = parentElement.querySelector('i')[0];
    const errorIcon = parentElement.querySelector('i')[1];

    errorIcon.style.visibility = 'hidden';
    successIcon.style.visibility = 'visible';
    

}

const checkEmty = (element) => {
    elements.forEach( (element) =>{
        if(element.value === '') {
            showError(element, 'input required');
        }else{
            showSuccess(element);
        }
    });
}

const checkEmail = (email) => {
    const reg = /^[a-zA-Z-Z0-9.!#$%&'*+/=?^_'{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    if(reg.test(email.value)){
        showSuccess(email);
    }else{
        showError(email);
    }
}

form.addEventListener("submit", (event)=>{
    event.preventDefault();

    checkEmty( [username,email,password,confirmPassword]);
    checkEmail(email);

  
    
})