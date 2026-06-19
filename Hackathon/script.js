$(document).ready(function() {
    $('#campaign-btn').click(function() {
        $('.river-image').hide(); 
        $('#campaign-text').removeClass('hidden'); 
    });
});


$(document).ready(function() {
    $('#campaign-btn').click(function() {
        $('.river-image').hide(); 
        $('#campaign-text').removeClass('hidden'); 
        $('#campaign-btn, .content h1').hide(); 
    });
});


document.addEventListener("DOMContentLoaded", function() {
    var campaignBtn = document.getElementById("campaign-btn");
    var riverImage = document.querySelector(".river-card:first-child .river-image");
    var riverTitle = document.querySelector(".river-card:first-child .river-title");
    
    campaignBtn.addEventListener("click", function() {
        riverImage.style.display = "none";
        riverTitle.textContent = "Our Campaign Text";
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const sections = document.querySelectorAll(".project-section-1234");

    function revealSection() {
        for (let section of sections) {
            const sectionPosition = section.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (sectionPosition < screenPosition) {
                section.classList.add("active");
            }
        }
    }

    window.addEventListener("scroll", revealSection);


    revealSection();
});
