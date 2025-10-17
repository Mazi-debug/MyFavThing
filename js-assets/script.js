//This line runs when the JS file is loaded
console.log("Java script is connected and running!")

//Showing a console message when button is clicked

//Create variables
let studentName = "Aisha"; //string
let studentAge = 20; //number
let isEnrolled = true; //boolean

//Showing a console message when button is clicked
document.getElementById("hello8tn").addEventListener("click", function() 
{
    console.log("Student Name: " + studentName);
    console.log("Student Age: " + studentAge);
    console.log("Is Enrolled: " + isEnrolled);
});

document.getElementById("showinfobtn").addEventListener("click", function()
{
    const infobox = document.getElementById("showinfobox");
    infobox.innerHTML = `
        <p><strong>Name:</strong> ${studentName}</p>
        <p><strong>Age:</strong> ${studentAge}</p>
        <p><strong>Enrolled:</strong> ${isEnrolled ? "yes" : "no"}</p>
    `;

    if (isEnrolled) {
        infobox.innerHTML += "<p><strong>Student: </strong> Yes</p>";
    }
    else {
        infobox.innerHTML += "<p><strong>Student: </strong> No</p>";
    }

    infobox.style.display = "block";
    console.log("Information displayed on this page.");
});

function openLightbox(imgSrc, caption) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    lightboxImg.src = imgSrc;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox(event) {
    const lightbox = document.getElementById("lightbox");
    const content = document.getElementById("lightbox-content");
    if (event.target === lightbox || event.target === content.querySelector(".close")) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}