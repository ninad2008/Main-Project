function selectPlan(plan) {

    localStorage.setItem("selectedPlan", plan);

    window.location.href = "preview.html";

}

function selectPlan(plan) {

    // store selected plan
    localStorage.setItem("selectedPlan", plan);

    // go to preview page
    window.location.href = "preview.html";
}