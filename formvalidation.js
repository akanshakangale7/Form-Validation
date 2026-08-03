 function handleForm() {
  let name = document.getElementById("name").value;

  let email = document.getElementById("email").value;

  let phone = document.getElementById("phone").value;



  let regExpName = new RegExp(/^\d/);

  let regExEmail =new RegExp(/^[\w]+@[a-z]+\.[a-z]{2,}/);

  if (name === "") {
    alert("Name field should not be empty!!");
    return false;
  } else if (email === "") {
    alert("Email field should not be empty!!");
    return false;
  } else if (phone === "") {
    alert("Phone field should not be empty!!");
    return false;
  } else if (regExpName.test(name)) {
    alert("Name field cannot contain digit!!!");
    return false;
  } else if (phone.length !== 10) {
    alert("phone number cannot not be invalid!!");
    return false;
  } else if (!regExEmail.test(email)) {
    alert("Email is invalid!!!");
    return false;
  } else {
    alert("Are you sure you want to submit it!!");
    return true;
  }
}
