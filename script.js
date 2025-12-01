let Password = document.getElementById("password");

function generatePassword(passwordLength, includeLowercase, includeUppercase, includeNumbers, includeSymbols) {

    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "@#$%&^*()_-";

    let allowedChars = "";
     let password = "";

    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars +=  includeUppercase ? uppercaseChars : "";
    allowedChars +=  includeNumbers ? numberChars : "";
    allowedChars = allowedChars + (includeSymbols ? symbolChars : "");

    if(passwordLength <= 0){
        return `(password must be at least 1 )`;
    }

    if(allowedChars.length === 0){
        return `(you need to use at least one set of character)`;
    }

    for(let i = 0; i < passwordLength; i++){
        let randomIndex = Math.floor(Math.random() * allowedChars.length);
        password = password + allowedChars[randomIndex];
    }

    Password.innerText =  `Generated password : ${password}`;

    return password;
}

let passwordLength = 12;
let includeLowercase = true;
let includeUppercase = true;
let includeNumbers = true;
let includeSymbols = true;



function generate(){
    const lowercase = document.getElementById("lowercase");
    const uppercase = document.getElementById("uppercase");
    const numbers = document.getElementById("numbers");
    const symbols = document.getElementById("symbols");
    const passwordlength = document.getElementById("length").value;

    

    if(lowercase.checked){
        includeLowercase = true;
    } else {
        includeLowercase = false;
    }

     if(uppercase.checked){
        includeUppercase = true;
    } else {
        includeUppercase = false;
    }

     if(numbers.checked){
        includeNumbers = true;
    } else {
        includeNumbers = false;
    }


     if(symbols.checked){
        includeSymbols = true;
    } else {
        includeSymbols = false;
    }


    const password = generatePassword(
        passwordLength,
       includeLowercase,
        includeUppercase,
       includeNumbers,
        includeSymbols
    );

    document.getElementById("password").innerText = `Generated password : ${password}`;
}