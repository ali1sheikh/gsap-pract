// site title animation 
gsap.fromTo("#title",
    {
        scale: 2.9,
        y: -190
    },
    {
        scale: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#title",
            end: "bottom top",
            invalidateOnRefresh: true,
            scrub: 2,
        },
        ease: "expoScale(0.5,7,none)",
    });

// discover section animation 
const discover_tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".slide",
        start: "top 20%",
        // markers: true,
        scrub: 2,
        ease: "ease",
    }
});

discover_tl.to(".slide1", {
    y: 220,
});
discover_tl.to(".slide2", {
    y: 220,
});
discover_tl.to(".slide3", {
    y: 220,
});
discover_tl.to(".slide4", {
    y: 220,
});

// image section animation 
gsap.to("#image-section2", {
    clipPath: "circle(100% at 50% 50%)",
    scrollTrigger: {
        trigger: "#image-section > .container",
        start: "top top",
        end: "bottom bottom",
        // markers: true,
        scrub: 2,
        ease: "ease",
        pin: true,

        onEnter: () => {
            document.body.classList.add("dark-theme");
        },
        onLeaveBack: () => {
            document.body.classList.remove("dark-theme");
        },
    }
})

// furniture animation
// select all grip items
const gridWrapper = gsap.utils.toArray(".grid-items");

gridWrapper.forEach(wrapper => {
    // select all box in current wrapper
    const boxes = wrapper.querySelectorAll(".box");
    // create gsap animation with box element
    boxes.forEach(box => {
        // create gsap animation here
        gsap.from(box, {
            y: 500,
            duration: 0.5,
            scrollTrigger: {
                trigger: box,
                start: "top bottom",
                end: "bottom top",
                // markers: true,
                scrub: 4,
            }
        })
    })

});



// kimi 
// const heading = document.querySelector(".furniture-title h2");
// const sections = gsap.utils.toArray(".grid-wrapper");
// const headingTexts = ["Furniture", "Decor", "Office", "Tech"];

// sections.forEach((section, i) => {
//     ScrollTrigger.create({
//         trigger: section,
//         start: "bottom-=20% bottom",
//         end: "bottom top",
//         onEnter: () => {
//             updateHeading(i);
//             gsap.set(heading, { position: "fixed", bottom: 0, zIndex: -1000 });
//         },
//         onLeave: () => {
//             // Only release the last section when scrolling past it
//             if (i === sections.length - 1) {
//                 gsap.set(heading, { position: "relative", bottom: "0" });
//             }
//         },
//         onEnterBack: () => {
//             updateHeading(i);
//             gsap.set(heading, { position: "fixed", bottom: 0, zIndex: -1000 });
//         },
//         onLeaveBack: () => {
//             // Only release when scrolling back above the first section
//             if (i === 0) {
//                 gsap.set(heading, { position: "relative", bottom: "0" });
//             }
//         }
//     });
// });

// function updateHeading(index) {
//     heading.textContent = headingTexts[index];
// }

// updateHeading(0);


// change text of furniture section
const heading = document.querySelector(".furniture-title h2");
const sections = gsap.utils.toArray(".grid-wrapper");

let text_h2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#furniture-section > .container",
        start: "top 50%",
        end: "top top",
        scrub: 2,
        ease: "ease",
        // markers: true,
        onEnter: () => {
            gsap.set(heading, { position: "fixed", bottom: 0, zIndex: -1000 });
        },
        onEnterBack: () => {
            gsap.set(heading, { position: "relative", bottom: "0" });
        }
    }
})

// change text on scroll
sections.forEach((section, i) => {
    // create gsap animation
    ScrollTrigger.create({
        trigger: section,
        start: "bottom-=20% bottom",
        end: "bottom top",
        onEnter: () => {
            updateHeading(i)
            // add dark theme when index is 0
            // if(i===0){
            //     document.body.classList.remove("dark-theme")
            // }
        },
        onEnterBack: () => {
            updateHeading(i)
            // remove dark theme 
            // if(i===0){
            //     document.body.classList.add("dark-theme")
            // }
        }
    })
})

// update the heading txt based on the index
function updateHeading(index){
    const headingTexts = ["Furniture", "Decor", "Office", "Tech"];
    heading.textContent = headingTexts[index]
}
// initially set the heading to the first item
updateHeading(0)