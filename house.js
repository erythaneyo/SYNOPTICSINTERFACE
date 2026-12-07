

console.log("SYNOPTICS // HOUSE.JS LOADED");


/* =========================================
   TRANSITION SETTINGS
========================================= */

const HOUSE_TRANSITION = {

    destination: "./house.html",

    spiralDuration: 6200,

    terminalDelay: 2000,

    characterDelay: 15,

    lineDelay: 100,

    knobDelay: 650

};


/* =========================================
   ASCII DOOR
========================================= */

const doorLines = [

    "    ______________",
    "   |.------------.|",
    "   || ____  ____ ||",
    "   |||    ||    |||",
    "   ||:====::====:||",
    "   |||____||____|||",
    "   ||            ||",
    "   ||            ||",
    "   ||            ||",
    "   ||            ||",
    "   ||         (_)||",
    "   ||            ||",
    "   ||            ||",
    "   ||            ||",
    "   ||            ||",
    "   ||____________||",
    "   '--------------'"

];


/* =========================================
   TRANSITION STATE
========================================= */

let houseTransitionStarted = false;

let houseNavigationStarted = false;


/* =========================================
   HELPERS
========================================= */

function houseWait(milliseconds) {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    return new Promise(resolve => {

        setTimeout(
            resolve,
            reducedMotion ? 0 : milliseconds
        );

    });

}


/* =========================================
   REQUIRED ELEMENT CHECK
========================================= */

function checkHouseTransitionElements() {

    const required = [

        "houseSequence",
        "blackoutCurtain",
        "spiralSVG",
        "spiralPath",
        "houseTerminal",
        "asciiDoor"

    ];

    const missing = required.filter(id => {

        return !document.getElementById(id);

    });

    if (missing.length > 0) {

        throw new Error(
            "Missing transition elements: " +
            missing.join(", ")
        );

    }

    return {

        sequence: document.getElementById("houseSequence"),

        terminal: document.getElementById("houseTerminal"),

        door: document.getElementById("asciiDoor")

    };

}


/* =========================================
   BUILD CLICKABLE ASCII DOOR
========================================= */

function buildClickableDoor(door) {

    door.replaceChildren();

    door.style.display = "block";

    doorLines.forEach((line, rowIndex) => {

        if (rowIndex === 10) {

            const knobPosition = line.indexOf("(_)");

            if (knobPosition === -1) {

                throw new Error(
                    "ASCII door doorknob could not be located."
                );

            }


            /* BEFORE DOORKNOB */

            door.appendChild(

                document.createTextNode(
                    line.slice(0, knobPosition)
                )

            );


            /* CLICKABLE DOORKNOB */

            const knob = document.createElement("a");

            knob.href = HOUSE_TRANSITION.destination;

            knob.className = "house-door-knob";

            knob.textContent = "(_)";

            knob.setAttribute(
                "aria-label",
                "Enter the house"
            );

            knob.addEventListener("click", function(event) {

                event.preventDefault();

                if (houseNavigationStarted) return;

                houseNavigationStarted = true;

                knob.style.pointerEvents = "none";

                try {

                    sessionStorage.setItem(
                        "synopticsDoorArrival",
                        "1"
                    );

                } catch (error) {

                    console.warn(
                        "HOUSE: ARRIVAL STATE COULD NOT BE SAVED.",
                        error
                    );

                }


                console.log("HOUSE: DOORKNOB ACTIVATED");


                knob.classList.add("knob-turning");


                const reducedMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                setTimeout(() => {

                    window.location.href =
                        HOUSE_TRANSITION.destination;

                }, reducedMotion ? 0 : HOUSE_TRANSITION.knobDelay);

            });


            door.appendChild(knob);


            /* AFTER DOORKNOB */

            door.appendChild(

                document.createTextNode(
                    line.slice(knobPosition + 3)
                )

            );

        } else {

            door.appendChild(
                document.createTextNode(line)
            );

        }


        /* NEW LINE */

        if (rowIndex < doorLines.length - 1) {

            door.appendChild(
                document.createTextNode("\n")
            );

        }

    });

}


/* =========================================
   TYPEWRITER DOOR ANIMATION
========================================= */

async function typeHouseDoor(door) {

    door.style.display = "block";

    door.textContent = "";

    const completeDoor = doorLines.join("\n");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* REDUCED MOTION */

    if (reducedMotion) {

        buildClickableDoor(door);

        return;

    }


    /* TYPE EACH CHARACTER */

    for (let i = 0; i < completeDoor.length; i++) {

        door.textContent += completeDoor[i];

        await houseWait(

            completeDoor[i] === "\n"
                ? HOUSE_TRANSITION.lineDelay
                : HOUSE_TRANSITION.characterDelay

        );

    }


    /* REPLACE TEXT WITH CLICKABLE DOORKNOB */

    buildClickableDoor(door);

}


/* =========================================
   MAIN HOUSE TRANSITION
========================================= */

async function startHouseSequence() {

    if (houseTransitionStarted) {

        console.warn(
            "HOUSE: TRANSITION ALREADY STARTED."
        );

        return;

    }


    /* VERIFY ELEMENTS */

    const elements = checkHouseTransitionElements();

    const sequence = elements.sequence;

    const terminal = elements.terminal;

    const door = elements.door;


    houseTransitionStarted = true;

    console.log("HOUSE: TRANSITION INITIALIZED");


    try {

        /* =================================
           START OVERLAY
        ================================= */

        sequence.classList.add("active");

        sequence.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow = "hidden";


        /* =================================
           BLOCK SPIRAL
        ================================= */

        console.log("HOUSE: SPIRAL STARTING");

        await houseWait(100);

        sequence.classList.add("blackout");


        /* =================================
           COMPLETE BLACKOUT
        ================================= */

        await houseWait(
            HOUSE_TRANSITION.spiralDuration
        );


        /* =================================
           REVEAL TERMINAL
        ================================= */

        console.log("HOUSE: TERMINAL ACTIVATED");

        sequence.classList.add("terminal-active");

        await houseWait(
            HOUSE_TRANSITION.terminalDelay
        );


        /* =================================
           TYPEWRITER DOOR
        ================================= */

        console.log("HOUSE: BUILDING ASCII DOOR");

        await typeHouseDoor(door);


        /* =================================
           TRANSITION READY
        ================================= */

        console.log(
            "HOUSE: DOOR READY. AWAITING USER ENTRY."
        );

    } catch (error) {

        console.error(
            "HOUSE TRANSITION ERROR:",
            error
        );

        houseTransitionStarted = false;

        sequence.classList.remove(
            "active",
            "blackout",
            "terminal-active"
        );

        sequence.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow = "";

        throw error;

    }

}


/* =========================================
   EXPOSE TRANSITION FUNCTION
========================================= */

window.startHouseSequence = startHouseSequence;


/* =========================================
   PAGE INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", function() {

    console.log("SYNOPTICS: PAGE INITIALIZED");


    const isSystemPage = Boolean(
        document.getElementById("houseSequence")
    );

    const isHousePage = document.body.classList.contains(
        "house-page"
    );


    if (isSystemPage) {

        console.log(
            "SYNOPTICS: SYSTEM DIRECTORY DETECTED"
        );

        console.log(
            "HOUSE TRANSITION: AVAILABLE"
        );

    }


    if (isHousePage) {

        console.log(
            "SYNOPTICS: HOUSE ENVIRONMENT DETECTED"
        );

        console.log(
            "HOUSE TRANSITION ENGINE: READY"
        );

    }

});
