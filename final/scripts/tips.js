// ------------------------------------- HEADER ------------------------------------------
import { initializeNavigation, lastModification } from "./header-footer.js";
initializeNavigation();

// ------------------------------------- TRAVEL TIPS PAGE ----------------------------------------
// Get a reference to the HTML dialog elements
const tipsDetails = document.querySelector("#tipsDetails");
const closeButton = document.querySelector("#closeButton");

const card = document.querySelector("#tipsCards");

const title = document.querySelector("#tipsDetails h2");
const subTitle = document.querySelector("#tipsDetails h3");
const subject = document.querySelector("#tipsDetails ul");
const tips = document.querySelector("#tipsDetails p");

// Add an click function to closeButton
closeButton.addEventListener('click', () => {
    tipsDetails.close();
});

// Get the information from "members.json"
import { tips } from "../data/tips.mjs";

tips()

// Function do display the membership levels
function displayTips(tips) {
    tips.forEach(info => {
        // Create the cards
        const tipsCard = document.createElement("section");
        tipsCard.classList.add("card");

        // Create cardTitle
        const cardTitle = document.createElement("h2");
        cardTitle.textContent = info.description;

        // Create the button
        const openButton = document.createElement("button");
        openButton.classList.add("openButton");
        openButton.textContent = info.title;
        // Create the click function
        openButton.addEventListener('click', () => {
            showTips(info);
        });

        tipsCard.appendChild(cardTitle);
        tipsCard.appendChild(openButton);

        card.appendChild(tipsCard);
    });
}

// Function do show the membership information
function showTips(info) {

    // Add content
    title.innerHTML = info.title;
    subTitle.textContent = info.description
    benefits.innerHTML = "";

    info.benefits.forEach(tip => {
        const item = document.createElement("li");
        item.textContent = benefit;

        benefits.appendChild(item);
    });

    tips.innerHTML = info.tips.description;

    membershipDetails.showModal();

}

// Close the modal if click outside the dialog
membershipDetails.addEventListener('click', (event) => {
    if (event.target === membershipDetails) {
        membershipDetails.close();
    }
});



// ------------------------------------- FOOTER ------------------------------------------
lastModification();