function checkPassword() {


    const password =
        document.getElementById("password").value;


    const message =
        document.getElementById("message");


    /*
        ARCHIVE PASSWORD
    */


    const correctPassword =
        "meow";


    if (password === correctPassword) {


        message.textContent =
            "ACCESS GRANTED ✓";


        message.className =
            "success";


        setTimeout(function() {

            window.location.href =
                "collection.html";

        }, 1000);


    } else {


        message.textContent =
            "ACCESS DENIED ✕";


        message.className =
            "error";

    }

}

document.getElementById("password").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        checkPassword();
    }
});
