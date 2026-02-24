document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const guests = document.getElementById("guests").value;

    document.getElementById("message").innerHTML = 
        "Рахмет, " + name + "! 🎉 Сіздің " + guests + " адамға арналған брондауыңыз қабылданды.";
});