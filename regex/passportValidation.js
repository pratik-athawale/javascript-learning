function ValidatePassportNumber() {
    var passportNumber = document.getElementById("txtPassportNumber").value;
    var lblError = document.getElementById("lblError");
    lblError.innerHTML = "";
    var expr = /^[A-PR-WY][1-9]\d\s?\d{4}[1-9]$/;
    if (!expr.test(passportNumber)) {
        lblError.innerHTML = "Invalid Passport Number.";
    }
}