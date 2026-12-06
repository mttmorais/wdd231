// ------------------------------------- HEADER ------------------------------------------
import { initializeNavigation, lastModification } from "./header-footer.js";
initializeNavigation();

// ------------------------------------- DESTINATIONS PAGE ----------------------------------------
import { destinations } from "../data/destinations.mjs";

const destinationsCards = document.querySelector("#destinationsCards");

// Create the members cards
const displayDestinations = (destinations) => {
    // Loop through the array of JSON items
    destinations.forEach((destination, index) => {
        // Create card element
        const card = document.createElement('div');

        // Create title element
        const name = document.createElement('h2');
        name.textContent = destination.name;
        card.appendChild(name);

        // Create address element
        const address = document.createElement('address');
        address.textContent = destination.address;
        card.appendChild(address);

        // Create description element
        const description = document.createElement('p');
        description.textContent = destination.description;
        card.appendChild(description);

        // Create figure element
        const figure = document.createElement('figure');
        card.appendChild(figure);

        // Create picture element
        const picture = document.createElement('img');
        picture.setAttribute('src', destination.photoUrl);
        picture.setAttribute('alt', `Picture of ${destination.name}`);
        picture.setAttribute('width', '300');
        picture.setAttribute('height', '200');

        // Add loading lazy and fetchpriority only to the first img
        picture.setAttribute('loading', index === 0 ? 'eager' : 'lazy');
        picture.setAttribute('fetchpriority', index === 0 ? 'high' : 'auto');
        figure.appendChild(picture);

        // Create button element
        const button = document.createElement('a');
        button.text = "More Information";
        button.classList.add("destinationButton");
        button.setAttribute('href', destination.url);
        button.setAttribute('target', '_blank');
        button.setAttribute('aria-label', `More information about ${destination.name}`);
        button.setAttribute("rel", "noopener noreferrer");
        card.appendChild(button);

        // Add card to the main div
        destinationsCards.appendChild(card);
    });
}

displayDestinations(destinations);

// ------------------------------------- FOOTER ------------------------------------------
lastModification();