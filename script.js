let reportForm = document.getElementById("reportForm");
let alertsContainer = document.getElementById("alerts-container");

// REPORT PAGE
if (reportForm) {

    reportForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name").value;
        let location = document.getElementById("location").value;
        let incident = document.getElementById("incident").value;
        let description = document.getElementById("description").value;

        let report = {
            name: name,
            location: location,
            incident: incident,
            description: description
        };

        let reports = JSON.parse(localStorage.getItem("reports")) || [];

        reports.push(report);

        localStorage.setItem("reports", JSON.stringify(reports));

        alert("Report submitted!");

        reportForm.reset();
    });

}

// ALERTS PAGE
if (alertsContainer) {

    let reports = JSON.parse(localStorage.getItem("reports")) || [];

    for (let i = 0; i < reports.length; i++) {

        let alertBox = document.createElement("div");
        alertBox.className = "alert-item";

        alertBox.innerHTML =
            "<h3>" + reports[i].incident + "</h3>" +
            "<p><strong>Name:</strong> " + reports[i].name + "</p>" +
            "<p><strong>Location:</strong> " + reports[i].location + "</p>" +
            "<p><strong>Description:</strong> " + reports[i].description + "</p>";

        alertsContainer.appendChild(alertBox);

    }

}