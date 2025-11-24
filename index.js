// By Min
//password display
const passwordDisplay = document.querySelector('.pass-display');
//slider
const sliderInput = document.querySelector('#slider-input');
//
const passwordLength = document.querySelector('.pass-length');
//
const generateBtn = document.querySelector('.generate-btn');

const numbersBox = document.querySelector('#numbers');
const symbolsBox = document.querySelector('#symbols');
const options = document.querySelectorAll('option');
const copyBtn = document.querySelector('.copy-btn');

//password generation
function generatePassword() {
    const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCase = 'abcdefghjiklmnopqrstuwxyz';
    const number = '0123456789';
    const symbol = '!@#$!@#$%^&*()_+=';

    let string = upperCase + lowerCase;

    // タイポ修正: cheched → checked, stying → string
    numbersBox.checked ? string += number : '';
    symbolsBox.checked ? string += symbol : '';

    passwordLength.textContent = sliderInput.value;

    let myPassword = '';
    while (myPassword.length < sliderInput.value) {
        myPassword += string.charAt(Math.floor(Math.random() * string.length));
    }

    passwordDisplay.value = myPassword;
}

function copyPassword() {
    navigator.clipboard.writeText(passwordDisplay.value);
    alert("このパスワードをコピーしました")
}

options.forEach(option => {
    option.addEventListener('input', generatePassword);
});
generateBtn.addEventListener('click', generatePassword);
document.addEventListener('DOMContentLoaded', generatePassword);
copyBtn.addEventListener('click', copyPassword);
