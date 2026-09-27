/* ==========================================
   ROOMMATE MATCHING
   FRONTEND ONLY
========================================== */


/* ==========================================
   GET HTML ELEMENTS
========================================== */

const findRoommatesBtn =
    document.getElementById("findRoommatesBtn");

const roommateGrid =
    document.getElementById("roommateGrid");

const resultCount =
    document.getElementById("resultCount");

const noResults =
    document.getElementById("noResults");

const sortRoommates =
    document.getElementById("sortRoommates");


/* ==========================================
   GET ALL ROOMMATE CARDS
========================================== */

let roommateCards = Array.from(
    document.querySelectorAll(".roommate-card")
);


/* ==========================================
   FIND ROOMMATES
========================================== */

if (findRoommatesBtn) {

    findRoommatesBtn.addEventListener("click", function () {

        /* Get selected preferences */

        const location =
            document.getElementById("roommateLocation").value;

        const budget =
            document.getElementById("roommateBudget").value;

        const lifestyle =
            document.getElementById("lifestyle").value;

        const roomPreference =
            document.getElementById("roomPreference").value;


        /* Counter */

        let visibleCount = 0;


        /* Check every roommate */

        roommateCards.forEach(function (card) {

            const cardLocation =
                card.dataset.location;

            const cardBudget =
                Number(card.dataset.budget);

            const cardLifestyle =
                card.dataset.lifestyle;

            const cardRoom =
                card.dataset.room;


            /* Location match */

            const locationMatch =
                location === "all" ||
                cardLocation === location;


            /* Budget match */

            const budgetMatch =
                budget === "all" ||
                cardBudget <= Number(budget);


            /* Lifestyle match */

            const lifestyleMatch =
                lifestyle === "all" ||
                cardLifestyle === lifestyle;


            /* Room type match */

            const roomMatch =
                roomPreference === "all" ||
                cardRoom === roomPreference;


            /* Final result */

            if (
                locationMatch &&
                budgetMatch &&
                lifestyleMatch &&
                roomMatch
            ) {

                card.style.display = "block";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });


        /* Update result count */

        resultCount.textContent =
            visibleCount +
            " compatible profile" +
            (visibleCount !== 1 ? "s" : "") +
            " found";


        /* Show / hide no results */

        if (visibleCount === 0) {

            noResults.style.display = "block";

        } else {

            noResults.style.display = "none";

        }


        /* Scroll to results */

        document.querySelector(".results-header")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    });

}


/* ==========================================
   SORT ROOMMATES
========================================== */

if (sortRoommates) {

    sortRoommates.addEventListener("change", function () {

        const sortValue =
            sortRoommates.value;


        /* Convert visible cards into array */

        const cards =
            Array.from(
                document.querySelectorAll(".roommate-card")
            );


        /* Highest compatibility */

        if (sortValue === "match") {

            cards.sort(function (a, b) {

                return (
                    Number(b.dataset.match) -
                    Number(a.dataset.match)
                );

            });

        }


        /* Lowest budget */

        else if (sortValue === "budget") {

            cards.sort(function (a, b) {

                return (
                    Number(a.dataset.budget) -
                    Number(b.dataset.budget)
                );

            });

        }


        /* Alphabetical order */

        else if (sortValue === "name") {

            cards.sort(function (a, b) {

                return a.dataset.name.localeCompare(
                    b.dataset.name
                );

            });

        }


        /* Add sorted cards back */

        cards.forEach(function (card) {

            roommateGrid.appendChild(card);

        });

    });

}


/* ==========================================
   VIEW PROFILE BUTTONS
========================================== */

const connectButtons =
    document.querySelectorAll(".connect-btn");


connectButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const roommateName =
            button.dataset.name;


        alert(
            "Roommate Profile\n\n" +

            "Name: " +
            roommateName +

            "\n\n" +

            "This is a frontend-only demo.\n" +

            "In the complete application, " +
            "this button can open the roommate's " +
            "full profile and connection request page."
        );

    });

});


/* ==========================================
   INITIAL PAGE MESSAGE
========================================== */

console.log(
    "Roommate Matching Page Loaded Successfully."
);

/* patched connect buttons */
connectButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        var n = button.dataset.name || '';
        window.location.href = 'roommate-details.html?name=' + encodeURIComponent(n);
    });
});
