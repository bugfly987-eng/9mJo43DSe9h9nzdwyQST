
const fileInput = document.getElementById("waczFile");
const fileName = document.getElementById("fileName");
const status = document.getElementById("status");
const replay = document.getElementById("replay");

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];

    if (!file) return;

    fileName.textContent = file.name;

    status.textContent =
        "Selected: " + file.name +
        " (" + (file.size / 1024 / 1024).toFixed(2) + " MB)";
});

function openArchive() {

    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a WACZ file.");
        return;
    }

    // ReplayWeb.page local upload interface
    status.textContent =
        "Opening ReplayWeb.page. Import your selected archive there.";

    replay.src = "https://replayweb.page/";

    // Browser cannot programmatically transfer a local file
    // into a cross-origin iframe.
}
