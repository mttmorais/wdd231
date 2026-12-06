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
const subject = document.querySelector("#tipsContent");

// Add an click function to closeButton
closeButton.addEventListener('click', () => {
    tipsDetails.close();
});

// Get the information from "members.json"
import { tips } from "../data/tips.mjs";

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

    // Add content to the dialog
    title.textContent = info.description;

    // Clear previous content
    subject.textContent = "";

    // Loop through each tip
    info.tips.forEach(tip => {
        // Create the subtitle
        const tipTitle = document.createElement("h3");
        tipTitle.textContent = tip.title;

        // Create a tip list
        const tipList = document.createElement("ul");

        // Create the list item
        const item = document.createElement("li");
        item.textContent = tip.description;
        
        // Add elements to the UL
        tipList.appendChild(item);

        // Add elements to the dialog
        subject.appendChild(tipTitle);
        subject.appendChild(tipList);
    });

    tipsDetails.showModal();

}

// Close the modal if click outside the dialog
tipsDetails.addEventListener('click', (event) => {
    if (event.target === membershipDetails) {
        tipsDetails.close();
    }
});

displayTips(tips);

// ------------------------------------- FOOTER ------------------------------------------
lastModification();