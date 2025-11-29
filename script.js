// Simple data for each destination
const tripData = {
  "swiss-alps": {
    name: "Swiss Alps",
    description:
      "Perfect for mountain lovers: snow-capped peaks, scenic trains, and cozy villages.",
    hotels: [
      "Alpine View Lodge",
      "Mountain Crest Hotel",
      "Swiss Peak Resort"
    ],
    places: [
      "Zermatt & Matterhorn",
      "Jungfraujoch (Top of Europe)",
      "Interlaken & Lake Brienz"
    ],
    duration: "6–8 days",
    budget: "₹1,20,000 – ₹1,80,000"
  },
  maldives: {
    name: "Maldives",
    description:
      "Ideal for a relaxing beach holiday with luxury villas and turquoise water.",
    hotels: [
      "Coral Reef Resort",
      "Ocean Breeze Villas",
      "Blue Lagoon Retreat"
    ],
    places: [
      "Private Sandbanks",
      "Snorkeling Reefs",
      "Male Local Market"
    ],
    duration: "4–6 days",
    budget: "₹90,000 – ₹1,50,000"
  },
  tokyo: {
    name: "Tokyo",
    description:
      "A mix of neon city life, traditional temples, and incredible food culture.",
    hotels: [
      "Shibuya Central Hotel",
      "Tokyo Skyline Inn",
      "Asakusa Garden Stay"
    ],
    places: [
      "Shibuya Crossing",
      "Senso-ji Temple (Asakusa)",
      "Akihabara & anime streets"
    ],
    duration: "5–7 days",
    budget: "₹1,10,000 – ₹1,70,000"
  },
  santorini: {
    name: "Santorini",
    description:
      "Romantic island with cliffside views, blue domes, and stunning sunsets.",
    hotels: [
      "Sunset Cliff Suites",
      "Blue Dome Villas",
      "Caldera View Hotel"
    ],
    places: [
      "Oia Sunset Viewpoint",
      "Fira Town",
      "Red Beach & boat tour"
    ],
    duration: "3–5 days",
    budget: "₹80,000 – ₹1,30,000"
  }
};


// Get references to planner elements
const plannerMessage = document.getElementById("planner-message");
const plannerContent = document.getElementById("planner-content");
const plannerTitle = document.getElementById("planner-title");
const plannerDescription = document.getElementById("planner-description");
const plannerHotels = document.getElementById("planner-hotels");
const plannerPlaces = document.getElementById("planner-places");
const plannerDuration = document.getElementById("planner-duration");
const plannerBudget = document.getElementById("planner-budget");


// Get all destination cards
const cards = document.querySelectorAll(".card");

// Helper to clear selected state from all cards
function clearSelectedCards() {
  cards.forEach(card => card.classList.remove("selected"));
}

// Attach click event listener to each card
cards.forEach(card => {
  card.addEventListener("click", () => {
    const key = card.getAttribute("data-destination");
    const data = tripData[key];

    if (!data) return; // safety check

    // Highlight selected card
    clearSelectedCards();
    card.classList.add("selected");

    // Hide message, show planner content
    plannerMessage.style.display = "none";
    plannerContent.classList.remove("hidden");

    // Update text content
    plannerTitle.textContent = data.name;
    plannerDescription.textContent = data.description;
    plannerDuration.textContent = data.duration;
    plannerBudget.textContent = data.budget;


    // Fill hotels list
    plannerHotels.innerHTML = ""; // clear previous
    data.hotels.forEach(hotel => {
      const li = document.createElement("li");
      li.textContent = hotel;
      plannerHotels.appendChild(li);
    });

    // Fill places list
    plannerPlaces.innerHTML = ""; // clear previous
    data.places.forEach(place => {
      const li = document.createElement("li");
      li.textContent = place;
      plannerPlaces.appendChild(li);
    });

    // Optionally scroll to planner section
    document
      .getElementById("trip-planner")
      .scrollIntoView({ behavior: "smooth" });
  });
});
