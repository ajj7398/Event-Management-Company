// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.querySelector("#menu-btn");
const navbar = document.querySelector("#navbar");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navbar.classList.toggle("active");

        menuBtn.classList.toggle("active");

    });

}



// ==========================================
// CLOSE MOBILE MENU ON CLICK
// ==========================================

const navLinks = document.querySelectorAll("#navbar ul li a");


navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navbar.classList.remove("active");

    });

});



// ==========================================
// HEADER SCROLL EFFECT
// ==========================================

const header = document.querySelector("#header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }


});



// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


    anchor.addEventListener("click",function(e){


        const target = document.querySelector(
            this.getAttribute("href")
        );


        if(target){

            e.preventDefault();


            target.scrollIntoView({

                behavior:"smooth"

            });

        }


    });


});



// ==========================================
// ACTIVE NAV LINK
// ==========================================

const sections = document.querySelectorAll("section");


window.addEventListener("scroll",()=>{


    let current = "";


    sections.forEach(section=>{


        const sectionTop = section.offsetTop - 150;


        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }


    });



    navLinks.forEach(link=>{


        link.classList.remove("active");



        if(link.getAttribute("href") === "#"+current){

            link.classList.add("active");

        }


    });


});



// ==========================================
// SCROLL TO TOP
// ==========================================

const scrollTop = document.querySelector(".scroll-top");


window.addEventListener("scroll",()=>{


    if(scrollTop){


        if(window.scrollY > 500){


            scrollTop.style.display="flex";


        }

        else{


            scrollTop.style.display="none";


        }


    }


});



if(scrollTop){


    scrollTop.addEventListener("click",()=>{


        window.scrollTo({

            top:0,

            behavior:"smooth"

        });


    });


}

// ==========================================
// COUNTER ANIMATION
// ==========================================


const counters = document.querySelectorAll(".stat h2");


let counterStarted = false;



function startCounter(){


    if(counterStarted) return;


    counters.forEach(counter=>{


        let target = counter.innerText;


        let number = parseInt(target.replace(/\D/g,""));


        let suffix = target.replace(/[0-9]/g,"");


        let count = 0;


        let speed = number / 100;



        let updateCounter = ()=>{


            if(count < number){


                count += speed;


                counter.innerText = 
                Math.ceil(count) + suffix;


                setTimeout(updateCounter,20);


            }


            else{


                counter.innerText = target;


            }


        };


        updateCounter();



    });


    counterStarted = true;


}



window.addEventListener("scroll",()=>{


    const stats = document.querySelector(".hero-stats");


    if(stats){


        let position = stats.getBoundingClientRect().top;


        let screenHeight = window.innerHeight;



        if(position < screenHeight - 100){


            startCounter();


        }


    }


});




// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================


const revealElements = document.querySelectorAll(
".about, .why-card, .service-card, .event-card, .process-card, .team-card, .price-card"
);



revealElements.forEach(element=>{


    element.classList.add("fade-up");


});





function revealOnScroll(){


    revealElements.forEach(element=>{


        let top = element.getBoundingClientRect().top;


        let height = window.innerHeight;



        if(top < height - 80){


            element.classList.add("show");


        }


    });


}



window.addEventListener(
"scroll",
revealOnScroll
);


revealOnScroll();




// ==========================================
// IMAGE ZOOM ANIMATION
// ==========================================


const images = document.querySelectorAll(
".portfolio-item, .image-box, .event-card"
);



images.forEach(image=>{


    image.addEventListener(
    "mouseenter",
    ()=>{


        image.style.transition=".5s";


    });


});




// ==========================================
// PAGE LOADER
// ==========================================


window.addEventListener("load",()=>{


    const loader = document.querySelector(".loader");



    if(loader){


        loader.classList.add("hide");


        setTimeout(()=>{


            loader.style.display="none";


        },500);


    }


});



// ==========================================
// CURRENT YEAR FOOTER
// ==========================================


const year = document.querySelector(".copyright");


if(year){


    let currentYear = new Date().getFullYear();


    year.innerHTML = 
    "© " + currentYear + 
    " Elite Events. All Rights Reserved.";


}

// ==========================================
// TESTIMONIAL AUTO SLIDER
// ==========================================


const testimonialCards = document.querySelectorAll(
".testimonial-card"
);


let testimonialIndex = 0;



function showTestimonials(){


    testimonialCards.forEach(card=>{

        card.style.display="none";

    });



    if(testimonialCards.length > 0){


        testimonialCards[testimonialIndex].style.display="block";


        testimonialIndex++;


        if(testimonialIndex >= testimonialCards.length){

            testimonialIndex=0;

        }


    }


}



if(testimonialCards.length > 0){


    showTestimonials();


    setInterval(showTestimonials,4000);


}





// ==========================================
// GALLERY LIGHTBOX
// ==========================================


const portfolioImages = document.querySelectorAll(
".portfolio-item img"
);



const lightbox = document.createElement("div");


lightbox.className="lightbox";


lightbox.innerHTML = `

<span class="close-lightbox">

<i class="fa-solid fa-xmark"></i>

</span>

<img src="" alt="Gallery Image">

`;



document.body.appendChild(lightbox);



const lightboxImage = lightbox.querySelector("img");


const closeLightbox = lightbox.querySelector(
".close-lightbox"
);



portfolioImages.forEach(image=>{


    image.addEventListener("click",()=>{


        lightboxImage.src = image.src;


        lightbox.classList.add("show");


    });


});



closeLightbox.addEventListener("click",()=>{


    lightbox.classList.remove("show");


});



lightbox.addEventListener("click",(e)=>{


    if(e.target === lightbox){

        lightbox.classList.remove("show");

    }


});





// ==========================================
// PORTFOLIO FILTER
// ==========================================


const filterButtons = document.querySelectorAll(
".filter-btn"
);


const portfolioItems = document.querySelectorAll(
".portfolio-item"
);



filterButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        let filter = button.dataset.filter;



        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });


        button.classList.add("active");



        portfolioItems.forEach(item=>{


            if(
                filter === "all" ||
                item.dataset.category === filter
            ){

                item.style.display="block";

            }

            else{

                item.style.display="none";

            }


        });



    });


});




// ==========================================
// VIDEO POPUP
// ==========================================


const playButton = document.querySelector(".play-btn");



if(playButton){


    const videoPopup = document.createElement("div");


    videoPopup.className="video-popup";


    videoPopup.innerHTML=`

    <div class="video-box">

    <span class="close-video">

    <i class="fa-solid fa-xmark"></i>

    </span>


    <video controls>

    <source src="video/event.mp4" type="video/mp4">

    </video>


    </div>

    `;



    document.body.appendChild(videoPopup);



    const closeVideo = videoPopup.querySelector(
    ".close-video"
    );



    playButton.addEventListener("click",(e)=>{


        e.preventDefault();


        videoPopup.classList.add("show");


    });



    closeVideo.addEventListener("click",()=>{


        videoPopup.classList.remove("show");


    });



}

// ==========================================
// AOS ANIMATION INITIALIZE
// ==========================================

if(typeof AOS !== "undefined"){

    AOS.init({

        duration:1000,

        once:true,

        offset:100

    });

}



// ==========================================
// GSAP HERO ANIMATION
// ==========================================

if(typeof gsap !== "undefined"){


    gsap.from(".hero-content h4",{

        opacity:0,

        y:50,

        duration:1

    });



    gsap.from(".hero-content h1",{

        opacity:0,

        y:80,

        duration:1.2,

        delay:.3

    });



    gsap.from(".hero-content p",{

        opacity:0,

        y:50,

        duration:1,

        delay:.6

    });



    gsap.from(".hero-btns",{

        opacity:0,

        y:40,

        duration:1,

        delay:.9

    });


}




// ==========================================
// PARALLAX EFFECT
// ==========================================


const parallaxSections = document.querySelectorAll(
".parallax-banner, .video-section"
);



window.addEventListener("scroll",()=>{


    parallaxSections.forEach(section=>{


        let scrollPosition = window.pageYOffset;


        section.style.backgroundPositionY =
        scrollPosition * 0.3 + "px";


    });


});




// ==========================================
// CONTACT FORM VALIDATION
// ==========================================


const contactForm = document.querySelector(
".contact-right form"
);



if(contactForm){


    contactForm.addEventListener("submit",(e)=>{


        e.preventDefault();



        const inputs = contactForm.querySelectorAll(
        "input, textarea, select"
        );



        let valid = true;



        inputs.forEach(input=>{


            if(input.value.trim()===""){


                valid=false;


                input.style.borderColor="red";


            }


            else{


                input.style.borderColor="#ececec";


            }


        });



        if(valid){


            alert(
            "Thank you! Your inquiry has been submitted."
            );


            contactForm.reset();


        }

        else{


            alert(
            "Please fill all required fields."
            );


        }



    });


}




// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================


const buttons = document.querySelectorAll(
".btn, .btn-outline"
);



buttons.forEach(button=>{


    button.addEventListener("click",function(e){


        let ripple=document.createElement("span");


        ripple.className="ripple";


        this.appendChild(ripple);



        let x = e.clientX - 
        this.getBoundingClientRect().left;



        let y = e.clientY -
        this.getBoundingClientRect().top;



        ripple.style.left=x+"px";


        ripple.style.top=y+"px";



        setTimeout(()=>{


            ripple.remove();


        },600);


    });


});




// ==========================================
// CUSTOM CURSOR
// ==========================================


if(window.innerWidth > 992){


const cursor=document.createElement("div");


cursor.className="custom-cursor";


document.body.appendChild(cursor);



document.addEventListener(
"mousemove",
(e)=>{


    cursor.style.left=e.clientX+"px";


    cursor.style.top=e.clientY+"px";


});



const cursorElements=document.querySelectorAll(
"a, button, .service-card, .team-card"
);



cursorElements.forEach(element=>{


    element.addEventListener(
    "mouseenter",
    ()=>{


        cursor.classList.add("active");


    });



    element.addEventListener(
    "mouseleave",
    ()=>{


        cursor.classList.remove("active");


    });


});


}




// ==========================================
// DISABLE RIGHT CLICK (OPTIONAL)
// ==========================================


// document.addEventListener("contextmenu", e=>e.preventDefault());




// ==========================================
// CONSOLE BRANDING
// ==========================================


console.log(
"%c Elite Events Website Loaded Successfully 🚀",
"color:#c89b3c;font-size:18px;font-weight:bold;"
);


