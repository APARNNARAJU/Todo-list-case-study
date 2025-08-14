function validate(username, password, callback) {
    let usrnm = "admin";
    let passwrd = "12345";

    if (username === "" || password === "") {
        callback("No null entries..");
    }
    else if (username !== usrnm) {
        callback("Username doesn't match");
    }
    else if (password !== passwrd) {
        callback("Password doesn't match");
    }
    else {
        callback(null, "Login Successful..");
    }
}

document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    validate(username, password, function(err, successMsg) {
        if (err) {
            alert(err);
        } else {
            alert(successMsg);
            window.location.href = "home.html";
        }
    });
});
