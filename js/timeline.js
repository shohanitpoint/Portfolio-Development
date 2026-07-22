// ========================================
// Premium Timeline Animation
// ========================================

const timelineSection = document.querySelector(".experience");
const timelineItems = document.querySelectorAll(".timeline-item");

if (timelineSection && timelineItems.length) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            timelineItems.forEach((item, index) => {

                setTimeout(() => {

                    item.classList.add("show");

                }, index * 180);

            });

            observer.unobserve(entry.target);

        });

    }, {

        threshold: .25

    });

    observer.observe(timelineSection);

}

// ========================================
// Active Card Animation
// ========================================

const itemObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }else{

            entry.target.classList.remove("active");

        }

    });

},{
    threshold:.55
});

timelineItems.forEach(item=>{

    itemObserver.observe(item);

});

// ========================================
// Timeline Progress
// ========================================

const timeline = document.querySelector(".timeline");

if (timeline) {

    const progress = document.createElement("div");

    progress.className = "timeline-progress";

    timeline.appendChild(progress);

    window.addEventListener("scroll", () => {

        const rect = timeline.getBoundingClientRect();

        const visible = window.innerHeight - rect.top;

        const total = rect.height;

        let percent = (visible / total) * 100;

        percent = Math.max(0, Math.min(percent,100));

        progress.style.height = percent + "%";

    });

}