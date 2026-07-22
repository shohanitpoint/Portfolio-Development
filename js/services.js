// ======================================
// Premium Services Animation
// ======================================

const serviceCards = document.querySelectorAll(".service-card");

// ------------------------------
// 3D Tilt Effect
// ------------------------------

serviceCards.forEach(card => {

    let frame;

    card.addEventListener("mousemove", e => {

        cancelAnimationFrame(frame);

        frame = requestAnimationFrame(() => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = ((x / rect.width) - .5) * 12;
            const rotateX = ((rect.height / 2 - y) / rect.height) * 12;

            card.style.transform =
                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        });

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(900px) rotateX(0) rotateY(0) translateY(0)";

    });

});

// ------------------------------
// Mouse Glow
// ------------------------------

serviceCards.forEach(card=>{

    const glow=document.createElement("div");

    glow.className="mouse-glow";

    card.appendChild(glow);

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        glow.style.left=(e.clientX-rect.left)+"px";

        glow.style.top=(e.clientY-rect.top)+"px";

    });

});

serviceCards.forEach(card => {

    let frame;

    card.addEventListener("mousemove", e => {

        cancelAnimationFrame(frame);

        frame = requestAnimationFrame(() => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = ((x / rect.width) - .5) * 10;
            const rotateX = ((rect.height / 2 - y) / rect.height) * 10;

            card.style.setProperty("--rotate-x", `${rotateX}deg`);
            card.style.setProperty("--rotate-y", `${rotateY}deg`);

        });

    });

    card.addEventListener("mouseleave", () => {

        card.style.setProperty("--rotate-x","0deg");
        card.style.setProperty("--rotate-y","0deg");

    });

});