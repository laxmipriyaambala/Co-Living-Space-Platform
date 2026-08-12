/* ==========================================
   PROFILE PAGE - FRONTEND ONLY
========================================== */


/* ==========================================
   PROFILE SECTION NAVIGATION
========================================== */

const menuItems =
    document.querySelectorAll(".profile-menu-item");

const profileSections =
    document.querySelectorAll(".profile-section");


menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        const sectionName =
            item.dataset.section;


        /* Remove active class */

        menuItems.forEach(function (menu) {

            menu.classList.remove("active");

        });


        profileSections.forEach(function (section) {

            section.classList.remove("active");

        });


        /* Activate selected menu */

        item.classList.add("active");


        const selectedSection =
            document.getElementById(sectionName);


        if (selectedSection) {

            selectedSection.classList.add("active");

        }

    });

});


/* ==========================================
   PERSONAL INFORMATION EDIT
========================================== */

const editPersonalBtn =
    document.getElementById("editPersonalBtn");

const personalInputs =
    document.querySelectorAll(
        "#personalForm input, #personalForm select, #personalForm textarea"
    );

const personalActions =
    document.getElementById("personalActions");

const cancelPersonalBtn =
    document.getElementById("cancelPersonalBtn");

const savePersonalBtn =
    document.getElementById("savePersonalBtn");


/* Store original values */

let originalPersonalData = {};


personalInputs.forEach(function (input) {

    originalPersonalData[input.id] =
        input.value;

});


/* ==========================================
   ENABLE EDIT MODE
========================================== */

if (editPersonalBtn) {

    editPersonalBtn.addEventListener("click", function () {

        personalInputs.forEach(function (input) {

            input.disabled = false;

        });


        personalActions.style.display = "flex";


        editPersonalBtn.style.display = "none";

    });

}


/* ==========================================
   CANCEL EDIT
========================================== */

if (cancelPersonalBtn) {

    cancelPersonalBtn.addEventListener("click", function () {

        personalInputs.forEach(function (input) {

            input.value =
                originalPersonalData[input.id];

            input.disabled = true;

        });


        personalActions.style.display = "none";


        editPersonalBtn.style.display = "flex";

    });

}


/* ==========================================
   SAVE PERSONAL INFORMATION
========================================== */

if (savePersonalBtn) {

    savePersonalBtn.addEventListener("click", function () {


        /* Validate name */

        const fullName =
            document.getElementById("fullName").value.trim();


        const email =
            document.getElementById("email").value.trim();


        if (fullName === "") {

            alert("Please enter your full name.");

            return;

        }


        if (email === "") {

            alert("Please enter your email address.");

            return;

        }


        /* Update profile name */

        document.getElementById("profileName")
            .textContent = fullName;


        /* Save current values */

        personalInputs.forEach(function (input) {

            originalPersonalData[input.id] =
                input.value;

            input.disabled = true;

        });


        personalActions.style.display = "none";


        editPersonalBtn.style.display = "flex";


        updateProfileCompletion();


        alert(
            "Your personal information has been updated successfully!"
        );

    });

}


/* ==========================================
   PROFILE COMPLETION
========================================== */

function updateProfileCompletion() {

    const requiredFields = [

        "fullName",

        "email",

        "phone",

        "occupation",

        "city",

        "bio"

    ];


    let completedFields = 0;


    requiredFields.forEach(function (fieldId) {

        const field =
            document.getElementById(fieldId);


        if (
            field &&
            field.value.trim() !== ""
        ) {

            completedFields++;

        }

    });


    const percentage =
        Math.round(
            (completedFields / requiredFields.length) * 100
        );


    const completionPercentage =
        document.getElementById(
            "completionPercentage"
        );


    const completionProgress =
        document.getElementById(
            "completionProgress"
        );


    if (completionPercentage) {

        completionPercentage.textContent =
            percentage + "%";

    }


    if (completionProgress) {

        completionProgress.style.width =
            percentage + "%";

    }

}


/* ==========================================
   SAVE LIFESTYLE PREFERENCES
========================================== */

const savePreferencesBtn =
    document.getElementById(
        "savePreferencesBtn"
    );


if (savePreferencesBtn) {

    savePreferencesBtn.addEventListener(
        "click",
        function () {


            const budget =
                document.getElementById(
                    "profileBudget"
                ).value;


            const location =
                document.getElementById(
                    "profileLocation"
                ).value;


            const room =
                document.getElementById(
                    "profileRoom"
                ).value;


            const lifestyle =
                document.getElementById(
                    "profileLifestyle"
                ).value;


            console.log(
                "Budget:",
                budget
            );


            console.log(
                "Location:",
                location
            );


            console.log(
                "Room:",
                room
            );


            console.log(
                "Lifestyle:",
                lifestyle
            );


            alert(
                "Lifestyle preferences saved successfully!"
            );

        }
    );

}


/* ==========================================
   SAVE INTERESTS
========================================== */

const saveInterestsBtn =
    document.getElementById(
        "saveInterestsBtn"
    );


if (saveInterestsBtn) {

    saveInterestsBtn.addEventListener(
        "click",
        function () {


            const selectedInterests =
                document.querySelectorAll(
                    '.interest-option input[type="checkbox"]:checked'
                );


            let interests = [];


            selectedInterests.forEach(
                function (checkbox) {

                    interests.push(
                        checkbox.value
                    );

                }
            );


            console.log(
                "Selected Interests:",
                interests
            );


            if (interests.length === 0) {

                alert(
                    "Please select at least one interest."
                );

                return;

            }


            alert(
                "Your interests have been saved successfully!"
            );

        }
    );

}


/* ==========================================
   CHANGE PASSWORD BUTTON
========================================== */

const changePasswordBtn =
    document.getElementById(
        "changePasswordBtn"
    );


if (changePasswordBtn) {

    changePasswordBtn.addEventListener(
        "click",
        function () {

            alert(
                "Password change feature is currently a frontend demo. A backend authentication system would be required for real password changes."
            );

        }
    );

}


/* ==========================================
   PROFILE IMAGE BUTTON
========================================== */

const avatarEdit =
    document.getElementById("avatarEdit");


if (avatarEdit) {

    avatarEdit.addEventListener(
        "click",
        function () {

            alert(
                "Profile image upload is not connected because this project is frontend-only."
            );

        }
    );

}


/* ==========================================
   INITIALIZE PROFILE PAGE
========================================== */

updateProfileCompletion();


console.log(
    "Profile page loaded successfully."
);