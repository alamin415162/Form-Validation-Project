import './style.css'

const postalField = document.getElementById("postalCode");
const countryChoosed = document.getElementById("myCountry")
const myForm = document.getElementById("myForm")
const myEmail = document.getElementById("myEmail")
const myPassword = document.getElementById("myPassword")
const confirmPassword = document.getElementById("confirmPassword")

console.log(countryChoosed.value)
function checkPostal() {
  // object for validating regex of the select options
  const constraints = {
    et: [
      "^(CH-)?\\d{4}$",
      "Ethiopia postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    ],
    ch: [
      "^(F-)?\\d{5}$",
      "China postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
    ],
    fr: [
      "^(D-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    ],
    jp: [
      "^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$",
      "Japan postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
    ],
  };
  // getting value of chosen country
  const country = countryChoosed.value;
  // defining constraint with the RegExp class and keys from the contraints object
  const constraint = new RegExp(constraints[country][0] , "")
  // checking wether a postal include passes the regex validity
  if(constraint.test(postalField.value)){
    // if it is valid
    postalField.setCustomValidity("")
  }
  else{
    // when it is not valid send a country specific message
    postalField.setCustomValidity(constraints[country][1]);
  }

}



countryChoosed.addEventListener("change",checkPostal)
postalField.addEventListener("blur", () =>{
  checkPostal()
  if(!postalField.checkValidity()){
    postalField.reportValidity()
  }
})

myForm.addEventListener("submit", (event) =>{
  if(!myForm.checkValidity()){
    event.preventDefault()
    console.log('invalidity')
  }
  else{
    console.log('valid')
  }
  
})


function checkOnBlur(element){
  if(element.checkValidity()){
    element.setCustomValidity('')
  }
  else{
    element.setCustomValidity("filled incorrectly")
    element.reportValidity()
  }
}


myEmail.addEventListener("blur", ()=>{
  checkOnBlur(myEmail)
})

myPassword.addEventListener("blur", ()=>{
  checkOnBlur(myPassword)
})

confirmPassword.addEventListener("blur",(e)=>{
  e.preventDefault()
  checkOnBlur(confirmPassword)
} )