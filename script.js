document.getElementById("healthForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // GET ALL VALUES FIRST (VERY IMPORTANT)
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let blood = document.getElementById("blood").value;
    let allergies = document.getElementById("allergies").value;
    let contact = document.getElementById("contact").value;
    let conditions = document.getElementById("conditions").value;
    let medications = document.getElementById("medications").value;
    let contactName = document.getElementById("contactName").value;
    let organ = document.getElementById("organ").value;

    // BUILD DATA
    let data = `
Name: ${name}
Age: ${age}
Gender: ${gender}
Blood: ${blood}
Conditions: ${conditions}
Medications: ${medications}
Allergies: ${allergies}
Emergency Contact: ${contactName} (${contact})
Organ Donor: ${organ}
`;

    // CORRECT ENCODING
    let encoded = encodeURIComponent(data);

    let url = window.location.origin + "/profile.html?data=" + encoded;

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: url,
        width: 200,
        height: 200
    });
});


// FINAL SYMPTOM CHECKER (WITH SEEK HELP + ACTION)
function checkSymptom() {
    let symptom = document.getElementById("symptom").value;
    let result = document.getElementById("result");

    if (symptom === "fever")
        result.innerHTML = "🟡 Mild Risk: Stay hydrated and rest.<br><b>⚠️ See doctor if >2 days</b>";

    else if (symptom === "headache")
        result.innerHTML = "🟢 Low Risk: Rest and hydrate.";

    else if (symptom === "stomach")
        result.innerHTML = "🟡 Moderate Risk: Avoid outside food.";

    else if (symptom === "injury")
        result.innerHTML = "🟡 Moderate Risk: Apply first aid.";

    else if (symptom === "cough")
        result.innerHTML = "🟢 Low Risk: Warm fluids.";

    else if (symptom === "vomiting")
        result.innerHTML = "🟡 Moderate Risk: Stay hydrated.<br><b>⚠️ Seek help if continuous</b>";

    else if (symptom === "dizziness")
        result.innerHTML = "🟡 Moderate Risk: Sit and rest.<br><b>⚠️ Get help if frequent</b>";

    else if (symptom === "breathing")
        result.innerHTML = "🔴 High Risk: Seek immediate medical help!";

    else if (symptom === "chest")
        result.innerHTML = "🔴 Critical: Emergency!<br><b>👉 Call emergency services immediately</b>";

    else if (symptom === "allergy")
        result.innerHTML = "🟡 Moderate Risk: Avoid triggers.<br><b>⚠️ Emergency if breathing issue</b>";

    else if (symptom === "diarrhea")
        result.innerHTML = "🟡 Moderate Risk: Drink ORS.";

    else if (symptom === "dehydration")
        result.innerHTML = "🟡 Moderate Risk: Hydrate immediately.";

    else if (symptom === "sprain")
        result.innerHTML = "🟢 Low Risk: Rest + Ice.";

    else if (symptom === "eye")
        result.innerHTML = "🟢 Low Risk: Wash with clean water.";

    else if (symptom === "infection")
        result.innerHTML = "🟡 Moderate Risk: Clean wound.";

    else
        result.innerHTML = "Please select a symptom.";
}

// NAVIGATION
function goFirstAid() {
    window.location.href = "firstaid.html";
}

function findHospitals() {

    // Check if geolocation works
    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            function(pos) {
                let lat = pos.coords.latitude;
                let lon = pos.coords.longitude;

                // Open Google Maps with location
                window.open(`https://www.google.com/maps/search/hospitals/@${lat},${lon},15z`);
            },

            function(error) {
                alert("Location access denied. Showing general nearby hospitals.");
                
                // fallback
                window.open("https://www.google.com/maps/search/hospitals+near+me");
            }
        );

    } else {
        alert("Geolocation not supported");
        window.open("https://www.google.com/maps/search/hospitals+near+me");
    }
}

function callEmergency() {
    window.location.href = "tel:112";
}

function sendSOS() {
    alert("🚨 SOS Alert Sent (Demo)");
}

// VOICE FEATURE
function readResult() {
    let text = document.getElementById("result").innerText;
    let msg = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(msg);
}