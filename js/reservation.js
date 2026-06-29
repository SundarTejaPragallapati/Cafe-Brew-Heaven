document.getElementById("reservationForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        date: document.getElementById("date").value,

        time: document.getElementById("time").value,

        guests: document.getElementById("guests").value

    };

    try {

        const response = await fetch("http://localhost:5000/reservation", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        alert(result.message);

        document.getElementById("reservationForm").reset();

    } catch (err) {

        alert("Reservation Failed");

    }

});