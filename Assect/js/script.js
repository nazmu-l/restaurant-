const now = new Date();

const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
};

document.getElementById("demo").innerHTML =
    now.toLocaleDateString('en-US', options) +
    " | " +
    now.toLocaleTimeString();


    // form

    document.getElementById("reservationForm").addEventListener("submit", function(e){

        e.preventDefault();

    document.getElementById("cName").textContent =
    document.getElementById("name").value;

    document.getElementById("cEmail").textContent =
    document.getElementById("email").value;

    document.getElementById("cPhone").textContent =
    document.getElementById("phone").value;

    document.getElementById("cGuests").textContent =
    document.getElementById("guests").value;

    document.getElementById("cDate").textContent =
    document.getElementById("date").value;

    document.getElementById("cTime").textContent =
    document.getElementById("time").value;

    document.getElementById("cRequest").textContent =
    document.getElementById("request").value || "No Special Request";

    const modal = new bootstrap.Modal(
    document.getElementById("reservationModal")
    );

    modal.show();

    this.reset();

});
