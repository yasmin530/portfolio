
var bonnes = [2, 1, 3, 2, 3, 1, 3, 2, 2, 3];

var textes = [
    "HyperText Markup Language",
    "CSS",
    "JavaScript",
    "Angular",
    "Spring Boot",
    "MongoDB",
    "Python",
    "Google Colab",
    "Flutter",
    "&lt;a&gt;"
];

function corriger() {
    var note = 0;
    var liste = "";

    for (var i = 1; i <= 10; i++) {
        
        var reponse = document.querySelector("input[name=q" + i + "]:checked").value;

        if (reponse == bonnes[i - 1]) {
            note = note + 1;
        }
        liste = liste + "<li>" + textes[i - 1] + "</li>";
    }

    document.getElementById("quiz-result").innerHTML =
        "<h2>Votre note : " + note + " / 10</h2>" +
        "<p>Bonnes réponses :</p>" +
        "<ol>" + liste + "</ol>";
}


var formContact = document.querySelector("#contact-form");

if (formContact) {
    formContact.addEventListener("submit", function (e) {
        e.preventDefault();

        var donnees = new FormData(formContact);
        var sujet = encodeURIComponent(donnees.get("subject"));
        var message = encodeURIComponent(
            "Nom : " + donnees.get("name") + "\n" +
            "E-mail : " + donnees.get("email") + "\n\n" +
            donnees.get("message")
        );

        location.href = "mailto:meftehyasmin3@gmail.com?subject=" + sujet + "&body=" + message;
    });
}

