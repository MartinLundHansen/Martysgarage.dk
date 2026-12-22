"use strict";

/* MOBILMENU */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function setMenu(isOpen) {
    navigation.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "LUK ✕" : "MENU ☰";
}

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {
        setMenu(!navigation.classList.contains("open"));
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navigation.classList.contains("open")) {
            setMenu(false);
            menuToggle.focus();
        }
    });
}

/* COPYRIGHT */

const year = document.getElementById("year");

if (year) {
    year.textContent = String(new Date().getFullYear());
}

/* GOOGLE MAPS - indlæses først, når den besøgende klikker */

const loadMap = document.getElementById("load-map");

if (loadMap) {

    loadMap.addEventListener("click", function () {

        const iframe = document.createElement("iframe");

        iframe.title = "MARTY’s Garage – Kildemosevej 13, Odense C";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.allowFullscreen = true;
        iframe.src =
            "https://maps.google.com/maps?q=Kildemosevej%2013%2C%205000%20Odense%20C%2C%20Danmark&z=15&output=embed";

        document.getElementById("google-map").replaceChildren(iframe);

        iframe.focus();
    });
}
