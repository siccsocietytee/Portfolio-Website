const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

if (menuIcon && navbar){
    menuIcon.addEventListener("click", () =>{
        menuIcon.classList.toggle("bx-x");
        navbar.classList.toggle("active");
    });
}

function closeMenu(){
    if(menuIcon && navbar){
        menuIcon.classList.remove("bx-x");
        menuIcon.classList.remove("active");
    }
}

window.addEventListener("scroll", () => {
    closeMenu();
});

const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(Link => {
    Link.addEventListener("click", (e) => {
        const targetId = Link.getAttribute("href");
        if(targetId && targetId.length > 1){
            const targetSection = document.querySelector(targetId);
            if(targetSection){
                e.preventDefault();
                targetSection.scrollIntoView({behaviour: "smooth"});
                closeMenu();
            }
        }
    });
});

const projectBoxes = document.querySelectorAll('.Projects-box');

projectBoxes.forEach(box => {
    const repoLink = box.querySelector("a.repo-btn");

    if(repoLink){
        box.computedStyleMap.cursor = "pointer";

        box.addEventListener("click", (e) =>{
            if (e.target.closest("a")){
                return;
            }

            const url = repoLink.getAttribute("href");
            if(url){
                window.open(url, "_blank", "noopener,norefferrer");
            }
        })
    }
});