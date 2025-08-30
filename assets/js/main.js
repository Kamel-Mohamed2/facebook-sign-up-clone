// <----------------- Regex ----------------->
let mailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let phoneRegex = /^01[0-2,5][0-9]{8}$/;
let passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// <----------------- Labels ----------------->
let userFirstNameLabel = document.querySelector("#userFirstNameLabel");
let userLastNameLabel = document.querySelector("#userLastNameLabel");
let userMailLabel = document.querySelector("#userEmailLabel");
let userPhoneLabel = document.querySelector("#userPhoneLabel");
let userPasswordLabel = document.querySelector("#userPasswordLabel");
let confirmPassLabel = document.querySelector("#confirmPassLabel");
let genderLabel = document.querySelector("#genderLabel");
let birthdayLabel = document.querySelector("#birthdayLabel");

// <----------------- Inputs ----------------->
let userFirstNameInput = document.querySelector("#userFirstNameInput");
let userLastNameInput = document.querySelector("#userLastNameInput");
let userEmailInput = document.querySelector("#userEmailInput");
let userPhoneInput = document.querySelector("#userPhoneInput");
let userPasswordInput = document.querySelector("#userPasswordInput");
let confirmPassInput = document.querySelector("#confirmPassInput");
let maleGender = document.querySelector("#maleGender");
let femaleGender = document.querySelector("#femaleGender");
let userBirthdayInput = document.querySelector("#userBirthdayInput");

// <----------------- Form And Submit Button ----------------->
let form = document.querySelector("form");
let submitBtn = document.querySelector("#submitBtn");

// Funcition to Set Current Wrong Input Field
let wrong = (label, errorDesc) => {
  label.innerHTML = errorDesc;
  label.classList.add("text-danger");
};

// Funcition to Set Past Right Field
let right = (label, name) => {
  label.innerHTML = name;
  label.classList.remove("text-danger");
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // <----------------- First Name Validation ----------------->
  if (userFirstNameInput.value === "" || userFirstNameInput.value.length < 3) {
    wrong(userFirstNameLabel, "Please Enter A Valid First Name");
  }
  // <----------------- Last Name Validation ----------------->
  else if (userLastNameInput.value === "" || userLastNameInput.value.length < 3) {
    wrong(userLastNameLabel, "Please Enter A Valid Last Name");
    right(userFirstNameLabel, "First Name :");
  }
  // <----------------- Email Validation ----------------->
  else if (!(mailRegex.test(userEmailInput.value)) || userEmailInput.value === "") {
    wrong(userMailLabel, "Please Enter A Valid Email");
    right(userLastNameLabel, "Last Name :");
  }
  // <----------------- Phone Validation ----------------->
  else if (!(phoneRegex.test(userPhoneInput.value)) || userPhoneInput.value === "") {
    wrong(userPhoneLabel, "Please Enter A Valid Phone Number");
    right(userMailLabel, "Email :");
  }
  // <----------------- Password Validation ----------------->
  else if (!(passRegex.test(userPasswordInput.value)) || userPasswordInput.value === "") {
    wrong(userPasswordLabel, "Please Enter A Valid Password");
    right(userPhoneLabel, "Phone Number :");
  }
  // <----------------- Confirm Password Validation ----------------->
  else if (confirmPassInput.value !== userPasswordInput.value || confirmPassInput.value === "") {
    wrong(confirmPassLabel, "Password Does Not Match");
    right(userPasswordLabel, "Password :");
  }
  // <----------------- Gender Validation ----------------->
  else if (!(maleGender.checked) && !(femaleGender.checked)) {
    wrong(genderLabel, "Please Select a Gender");
    right(confirmPassLabel, "Confirm Password :");
  }
  // <----------------- Birthday Validation ----------------->
  else if (userBirthdayInput.value === "") {
    wrong(birthdayLabel, "Please Enter Your Birthday");
    right(genderLabel, "Gender :");
  }
  else {
    right(birthdayLabel, "Birthday :");
  }
});
