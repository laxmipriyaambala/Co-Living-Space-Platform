```javascript
/* ==========================================
   ABOUT PAGE JAVASCRIPT
   FRONTEND ONLY
========================================== */


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.querySelector(".nav-links");


if (menuToggle && navLinks) {

    menuToggle.addEventListener(
        "click",
        function () {

            navLinks.classList.toggle("show");

        }
    );

}


/* ==========================================
   CLOSE MOBILE MENU
========================================== */

if (navLinks) {

    const navigationItems =
        navLinks.querySelectorAll("a");


    navigationItems.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    navLinks.classList.remove("show");

                }
            );

        }
    );

}


/* ==========================================
   SMOOTH SCROLL
========================================== */

const howItWorksLink =
    document.querySelector(
        'a[href="#how-it-works"]'
    );


if (howItWorksLink) {

    howItWorksLink.addEventListener(
        "click",
        function (event) {

            const target =
                document.getElementById(
                    "how-it-works"
                );


            if (target) {

                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }
    );

}


/* ==========================================
   PAGE LOAD
========================================== */

console.log(
    "CoLive About Page Loaded Successfully."
);
```
