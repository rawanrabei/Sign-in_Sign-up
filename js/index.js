//----------------------------------------------------  Sign In ---------------------------------------------------------------

var signInEmail = document.getElementById("email");
var signInPassword = document.getElementById("password");
var signInEmailInValid = document.getElementById("invalidmail");
var signInPasswordInValid = document.getElementById("invalidpass");
var emailCheck = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
var phoneCheck = /^01[0-2,5]{1}[0-9]{8}$/;

function signInValidation() {
  if (
    !emailCheck.test(signInEmail.value) &&
    !phoneCheck.test(signInEmail.value)
  ) {
    signInEmailInValid.className = "text-danger fw-bold text-center d-block";
    return false;
  } else if (signInPassword.value.length < 6) {
    signInEmailInValid.className = "d-none";
    signInPasswordInValid.className =
      "text-danger wrong mt-3 text-center d-block";

    return false;
  } else if (
    (signInPassword.value.length = 6 || signInPassword.value.length > 6)
  ) {
    signInPasswordInValid.className = "text-success mt-3 text-center d-block";
    signInPasswordInValid.innerHTML =
      "Password should be more than 6 characters";
  } else {
    return true;
  }
}
//----------------------------------------------------  Sign Up ---------------------------------------------------------------

var firstName = document.getElementById("firstName");
var firstNameInput = document.getElementById("firstNameInput");
var lastName = document.getElementById("lastName");
var lastNameInput = document.getElementById("lastNameInput");
var email = document.getElementById("email");
var emailInput = document.getElementById("emailInput");
var phoneNumber = document.getElementById("phoneNum");
var phoneNumInput = document.getElementById("phoneNumInput");
var password = document.getElementById("password");
var passwordInput = document.getElementById("passwordInput");
var confirmPassword = document.getElementById("confirmation");
var confirmationInput = document.getElementById("confirmationInput");
var gender = document.getElementById("gender");
var genderMale = document.getElementById("genderMale");
var genderFemale = document.getElementById("genderFemale");
var birthDate = document.getElementById("birth");
var birthInput = document.getElementById("birthInput");
var emailCheckForm = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
var phoneCheckForm = /^01[0-2,5]{1}[0-9]{8}$/;

function writeErorMessage(name, msg) {
  name.innerHTML = msg;
  name.style.color = "red";
}

function clearErorMessage(name, msg) {
  name.innerHTML = msg;
  name.style.color = "blue";
}

function signUpValidation() {
  if (
    firstNameInput.value.trim().length < 3 ||
    firstNameInput.value === "" ||
    firstNameInput.value[0] !== firstNameInput.value[0].toUpperCase() ||
    firstNameInput.value.includes(" ") ||
    !isNaN(firstNameInput.value)
  ) {
    writeErorMessage(firstName, "Please Enter Valid UserName⛔");
    return false;
  } else if (
    lastNameInput.value.trim().length < 3 ||
    lastNameInput.value === "" ||
    lastNameInput.value[0] !== lastNameInput.value[0].toUpperCase() ||
    lastNameInput.value.includes(" ") ||
    !isNaN(lastNameInput.value)
  ) {
    clearErorMessage(firstName, "First Name :");
    writeErorMessage(lastName, "Please Enter Valid LastName⛔");
    return false;
  } else if (emailCheckForm.test(emailInput.value.trim()) == false) {
    clearErorMessage(lastName, "Last Name :");
    writeErorMessage(email, "Please Enter Valid Email⛔");
    return false;
  } else if (phoneCheckForm.test(phoneNumInput.value) == false) {
    clearErorMessage(email, "Email :");
    writeErorMessage(phoneNumber, "Valid Phone Number Only⛔");
    return false;
  } else if (passwordInput.value.length < 6) {
    clearErorMessage(phoneNumber, "Phone Number :");
    writeErorMessage(password, "Please Enter Valid Password⛔");
    return false;
  } else if (confirmationInput.value !== passwordInput.value) {
    clearErorMessage(password, "Password :");
    writeErorMessage(confirmPassword, "Password Not Matched⛔");
    return false;
  } else if (genderMale.checked == false && genderFemale.checked == false) {
    clearErorMessage(confirmPassword, "Confirm Password :");
    writeErorMessage(gender, "Gender Must Be Selected⛔");
    return false;
  } else if (birthInput === "") {
    clearErorMessage(gender, "Gender :");
    writeErorMessage(birthDate, "Birthday Must Be Selected⛔");
    return false;
  }
  clearErorMessage(birthDate, "Birthdate :");
  return true;
}

function resetAll() {
  firstNameInput.value = "";
  lastNameInput.value = "";
  emailInput.value = "";
  phoneNumInput.value = "";
  passwordInput.value = "";
  confirmationInput.value = "";
  genderMale.checked = false;
  genderFemale.checked = false;
  birthInput.value = "";
  firstName.innerHTML = "First Name :";
  lastName.innerHTML = "Last Name :";
  email.innerHTML = "Email :";
  phoneNumber.innerHTML = "Phone Number :";
  password.innerHTML = "Password :";
  confirmPassword.innerHTML = "Confirm Password :";
  gender.innerHTML = "Gender :";
  birthDate.innerHTML = "Birthdate :";
}
