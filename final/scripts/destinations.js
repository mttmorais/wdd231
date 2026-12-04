// ------------------------------------- HEADER ------------------------------------------
import { initializeNavigation, lastModification } from "./header-footer.js";
initializeNavigation();

// ------------------------------------- DESTINATIONS PAGE ----------------------------------------
import { destinations } from "../data/destinations.mjs";

const destinationsCards = document.querySelector("#destinationsCards");

// create the members cards
const displayDestinations = (destinations) => {
    // Loop through the array of JSON items
    destinations.forEach((destination) => {
        // create card element
        const card = document.createElement('div');

        // create title element
        const name = document.createElement('h2');
        name.textContent = destination.name;
        card.appendChild(name);

        // create address element
        const address = document.createElement('address');
        address.textContent = destination.address;
        card.appendChild(address);

        // create description element
        const description = document.createElement('p');
        description.textContent = destination.description;
        card.appendChild(description);

        // create figure element
        const figure = document.createElement('figure');
        card.appendChild(figure);

        // create picture element
        const picture = document.createElement('img');
        picture.setAttribute('src', destination.photoUrl);
        picture.setAttribute('alt', `Picture of ${destination.name}`);
        picture.setAttribute('loading', 'lazy');
        figure.appendChild(picture);

        // create button element
        const button = document.createElement('a');
        button.text = "More Information";
        button.classList.add("destinationButton");
        button.setAttribute('href', destination.url);
        button.setAttribute('target', '_blank');
        button.setAttribute('alt', `${destination.name} website`);
        button.setAttribute("rel", "noopner noreferrer");
        card.appendChild(button);

        // add card to the main div
        destinationsCards.appendChild(card);
    });
}

displayDestinations(destinations);

// ------------------------------------- FOOTER ------------------------------------------
lastModification();