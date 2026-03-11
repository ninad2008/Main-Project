document.addEventListener("DOMContentLoaded", function () {

    const premiumSection = document.querySelector(".blurred-content");
    const purchaseBox = document.querySelector(".purchase-lock-overlay");

    const userPlan = localStorage.getItem("selectedPlan");

    if (!premiumSection) return;

    if (userPlan === "personal" || userPlan === "professional") {

        // unlock preview
        premiumSection.style.filter = "none";
        premiumSection.style.pointerEvents = "auto";

        if (purchaseBox) {
            purchaseBox.style.display = "none";
        }

    } else {

        // keep preview locked
        premiumSection.style.filter = "blur(6px)";
        premiumSection.style.pointerEvents = "none";

    }

});