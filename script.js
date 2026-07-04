let reportForm = document.getElementById("reportForm");
let alertsContainer = document.getElementById("alerts-container");

if (reportForm) {

    reportForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name").value;
        let location = document.getElementById("location").value;
        let incident = document.getElementById("incident").value;
        let description = document.getElementById("description").value;

        
        let alertBox = document.createElement("div");
        alertBox.className = "alert-item";

        alertBox.innerHTML =
            "<h3>" + incident + "</h3>" +
            "<p><strong>Name:</strong> " + name + "</p>" +
            "<p><strong>Location:</strong> " + location + "</p>" +
            "<p><strong>Description:</strong> " + description + "</p>";

        if (alertsContainer) {
            alertsContainer.appendChild(alertBox);
        }

        alert("Report submitted!");
        reportForm.reset();
    });

}