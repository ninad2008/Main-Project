function openPreview() {

    // remove any previous plan
    localStorage.removeItem("selectedPlan");

    // open preview page
    window.location.href = "preview.html";
}