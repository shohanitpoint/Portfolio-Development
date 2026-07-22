// =========================
// Mobile Menu
// =========================

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {

    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");

});

// =========================
// Close Menu
// =========================

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        hamburger.classList.remove("active");

    });

});

// =========================
// Sticky Header
// =========================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});

// =========================
// Active Navigation
// =========================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link=>{

    link.addEventListener("click",function(){

        navLinks.forEach(item=>item.classList.remove("active"));

        this.classList.add("active");

    });

});



const scrollDown = document.querySelector(".scroll-down");

if(scrollDown){

    scrollDown.addEventListener("click",()=>{

        const aboutSection=document.querySelector("#about");

        if(aboutSection){

            aboutSection.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

}

const buttons=document.querySelectorAll(".btn");

buttons.forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.className="ripple";

        const rect=this.getBoundingClientRect();

        ripple.style.left=(e.clientX-rect.left)+"px";
        ripple.style.top=(e.clientY-rect.top)+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});


window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});


// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{
    threshold:0.15
});

revealElements.forEach(item=>{

    revealObserver.observe(item);

});



// ------------------------------
// Stagger Animation
// ------------------------------

const serviceObserver=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            serviceCards.forEach((card,index)=>{

                setTimeout(()=>{

                    card.classList.add("show");

                },index*120);

            });

        }

    });

},{
    threshold:.25
});

const servicesSection=document.querySelector(".services");

if(servicesSection){

    serviceObserver.observe(servicesSection);

}

let ticking = false;

function updateTimelineProgress(){

    const rect = timeline.getBoundingClientRect();

    const visible = window.innerHeight - rect.top;

    const total = rect.height;

    let percent = (visible / total) * 100;

    percent = Math.max(0, Math.min(percent,100));

    progress.style.height = percent + "%";

    ticking = false;
}

window.addEventListener("scroll",()=>{

    if(!ticking){

        requestAnimationFrame(updateTimelineProgress);

        ticking = true;

    }

},{ passive:true });