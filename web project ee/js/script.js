// ================= Toast Notification =================
function showToast(message) {
    let toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.innerText = message;
    document.body.appendChild(toast);

    setTimeout(() => { toast.remove(); }, 3000);
}

// ================= Login Form =================
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.querySelector("form#loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let user = document.querySelector("#username").value;
            let pass = document.querySelector("#password").value;

            if (user === "" || pass === "") {
                showToast("Please fill all fields!");
            } else {
                showToast("Login Successful!");
            }
        });
    }
});

// ================= Booking Form with Ajax =================
$(document).ready(function () {
    $("#bookingForm").on("submit", function (e) {
        e.preventDefault();

        let data = {
            name: $("#fullname").val(),
            destination: $("#destination").val(),
            date: $("#traveldate").val()
        };

        // Fake Ajax Request
        $.ajax({
            url: "https://jsonplaceholder.typicode.com/posts",
            method: "POST",
            data: data,
            success: function () {
                showToast("Booking Confirmed!");
                $("#bookingForm")[0].reset();
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", function() {
  // Modal 1
  document.getElementById("openModal1").addEventListener("click", function() {
    let modalBody = document.querySelector("#modal1 .modal-body");
    modalBody.innerHTML = "Loading...";
    
    // Simulate AJAX request
    setTimeout(function() {
      modalBody.innerHTML = "<p>Get 20% off on your next booking! Book now and enjoy your trip.</p>";
    }, 500);

    // Show modal
    var modal1 = new bootstrap.Modal(document.getElementById('modal1'));
    modal1.show();
  });

  // Modal 2
  document.getElementById("openModal2").addEventListener("click", function() {
    let modalBody = document.querySelector("#modal2 .modal-body");
    modalBody.innerHTML = "Loading...";
    
    // Simulate AJAX request
    setTimeout(function() {
      modalBody.innerHTML = "<p>Always check the weather and local guides before traveling. Stay safe!</p>";
    }, 500);

    // Show modal
    var modal2 = new bootstrap.Modal(document.getElementById('modal2'));
    modal2.show();
  });
});

