

var nameError = document.getElementById('name-error');
var phoneError = document.getElementById('phone-error');
var emailError = document.getElementById('email-error');
var messageError = document.getElementById('message-error');
var submitError = document.getElementById('submit-error');

function validateName() {
    var name = document.getElementById('contact-name').value.trim();

    if (name.length === 0) {
        nameError.innerHTML = 'Name is required';
        return false;
    }
    if (!name.match(/^[A-Za-z]+(\s[A-Za-z]+)+$/)) {
        nameError.innerHTML = 'Write full name';
        return false;
    }
    nameError.innerHTML = "Valid";
    return true;
}

function validatePhone() {
    var phone = document.getElementById('contact-phone').value;

    var cleanedPhone = phone.replace(/\s+/g, '');

    if (cleanedPhone.length === 0) {
        phoneError.innerHTML = 'Phone no. is required';
        return false;
    }

    if (cleanedPhone.length !== 10) {
        phoneError.innerHTML = 'Phone no. should be 10 digits';
        return false;
    }

    if (!cleanedPhone.match(/^[6-9]\d{9}$/)) {
        phoneError.innerHTML = 'Invalid phone number';
        return false;
    }

    phoneError.innerHTML = 'Valid';
    return true;
}


function validateEmail() {
    var email = document.getElementById('contact-email').value.trim();

    if (email.length === 0) {
        emailError.innerHTML = 'Email is required';
        return false;
    }
    if (!email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
        emailError.innerHTML = 'Invalid email format';
        return false;
    }
    emailError.innerHTML = 'Valid';
    return true;
}

function validateMessage() {
    var message = document.getElementById('contact-message').value.trim();
    var required = 30;
    var left = required - message.length;

    if (left > 0) {
        messageError.innerHTML = left + ' more characters required';
        return false;
    }
    messageError.innerHTML = 'Valid';
    return true;
}

function validateForm() {
    if (!validateName() || !validateEmail() || !validateMessage() || !validatePhone()) {
        submitError.style.display = 'block';
        submitError.innerHTML = 'Please fix errors to submit';
        setTimeout(function () { submitError.style.display = 'none'; }, 3000);
        return false;
    }
    return true;
}
