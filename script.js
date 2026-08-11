const searchInput =
document.getElementById("searchInput");

const propertyType =
document.getElementById("propertyType");

const searchBtn =
document.getElementById("searchBtn");

const propertyCards =
document.querySelectorAll(".property-card");


searchBtn.addEventListener("click", function () {

    const type =
    propertyType.value;

    propertyCards.forEach(function (card) {

        const cardLocation =
        card.dataset.location;

        const cardType =
        card.dataset.type;

        const locationMatch =
        searchInput.value.toLowerCase().trim() === "" ||
        cardLocation.includes(
            searchInput.value.toLowerCase().trim()
        );

        const typeMatch =
        type === "all" ||
        cardType === type;

        if (locationMatch && typeMatch) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});