/* ECE ENGINEERING ASSISTANT
   Public Website JavaScript
*/

document.addEventListener("DOMContentLoaded", () => {

    // AUTOMATIC FOOTER YEAR
    const footerYear = document.querySelector(".footer p:last-child");

    if (footerYear) {
        footerYear.textContent =
            `© ${new Date().getFullYear()} ECE Engineering Assistant`;
    }

    // RESOURCE CARD INTERACTION
    const cards = document.querySelectorAll(".service-card");

    cards.forEach(card => {
        card.addEventListener("click", event => {
            if (!event.target.closest("a")) {
                const link = card.querySelector("a");

                if (link) {
                    link.click();
                }
            }
        });
    });

    // NAVIGATION ACTIVE STATE
    const navigationLinks = document.querySelectorAll(".navigation a");

    navigationLinks.forEach(link => {
        link.addEventListener("click", () => {
            navigationLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    // RESOURCE SEARCH
    const searchInput = document.getElementById("resourceSearch");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            const searchTerm = searchInput.value.toLowerCase();

            cards.forEach(card => {
                const cardText = card.textContent.toLowerCase();

                card.style.display =
                    cardText.includes(searchTerm) ? "" : "none";
            });
        });
    }

    console.log("ECE Engineering Assistant loaded successfully.");

});
