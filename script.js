// ========================================
// ILAI TEAM PORTFOLIO
// ========================================


// 1. INDIVIDUAL CONTACT DETAILS
// Replace the sample details with your actual details.

const TEAM_CONTACTS = {
    rakshana: {
        name: "Rakshana",
        email: "rakshana@example.com",
        phone: "+919876543210",
        whatsapp: "919876543210",
        message: "Hey! Feel free to connect with Rakshana."
    },

    jaishree: {
        name: "Jai Shree",
        email: "jaishree@example.com",
        phone: "+919876543211",
        whatsapp: "919876543211",
        message: "Hey! Feel free to connect with Jai Shree."
    }
};


// 2. GET HTML ELEMENTS

const memberCards = document.querySelectorAll(".member-card");

const popupBackdrop = document.getElementById("popupBackdrop");
const popupClose = document.getElementById("popupClose");

const popupName = document.getElementById("popupName");
const popupMessage = document.getElementById("popupMessage");

const popupEmailText = document.getElementById("popupEmailText");
const popupPhoneText = document.getElementById("popupPhoneText");

const emailAction = document.getElementById("emailAction");
const phoneAction = document.getElementById("phoneAction");
const whatsappAction = document.getElementById("whatsappAction");


// 3. OPEN INDIVIDUAL CONTACT POPUP

function openMemberContact(memberKey) {
    const member = TEAM_CONTACTS[memberKey];

    if (!member) {
        return;
    }

    popupName.textContent = member.name;
    popupMessage.textContent = member.message;

    popupEmailText.textContent = member.email;
    popupPhoneText.textContent = member.phone;

    emailAction.href = "mailto:" + member.email;
    phoneAction.href = "tel:" + member.phone;

    const whatsappNumber = member.whatsapp.replace(/\D/g, "");

    whatsappAction.href = "https://wa.me/" + whatsappNumber;

    popupBackdrop.classList.add("active");
    popupBackdrop.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    popupClose.focus();
}


// 4. CLOSE CONTACT POPUP

function closeMemberContact() {
    popupBackdrop.classList.remove("active");
    popupBackdrop.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}


// 5. MEMBER CARD CLICK EVENTS

memberCards.forEach(function (card) {

    card.setAttribute("tabindex", "0");

    card.addEventListener("click", function (event) {

        // Allow Know More links to open their own websites.
        if (event.target.closest(".know-more-button")) {
            return;
        }

        // Clicking the card or Contact button opens
        // only the selected member's contact details.
        openMemberContact(card.dataset.member);
    });

    card.addEventListener("keydown", function (event) {

        if (
            event.target === card &&
            (event.key === "Enter" || event.key === " ")
        ) {
            event.preventDefault();
            openMemberContact(card.dataset.member);
        }
    });

});


// 6. CLOSE BUTTON

popupClose.addEventListener("click", closeMemberContact);


// 7. CLOSE WHEN CLICKING OUTSIDE THE POPUP

popupBackdrop.addEventListener("click", function (event) {

    if (event.target === popupBackdrop) {
        closeMemberContact();
    }
});


// 8. CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        popupBackdrop.classList.contains("active")
    ) {
        closeMemberContact();
    }
});


// 9. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}


// 10. AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
