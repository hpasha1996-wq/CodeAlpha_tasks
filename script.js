// ---------------------------------
        //  Selecting Elements
// ---------------------------------

let menuButton = document.querySelectorAll(".menu button")
let imageGallery = document.querySelectorAll(".image-gallery img")
let lightbox = document.querySelector(".lightbox-model")
let lightboxModelImage = document.querySelector(".lightbox-model img")
let closeButton = document.querySelector(".close")
let preButton = document.querySelector(".previous")
let nextButton = document.querySelector(".next")

let currentClick = 0

// --------------------
    // Menu Buttons
// --------------------

menuButton.forEach(button => {
    button.addEventListener("click", function(){
        let category = button.textContent.toLowerCase()
        imageGallery.forEach(img => {
            let imgCategory = img.dataset.category
            if (category === "all" || imgCategory === category){
                img.style.display = "block"
            }
            else{
                img.style.display = "none"
            }
        })
    })
})


// ----------------------------------------------------
    // Opening Lightbox Model when Clicked on an Image
// ----------------------------------------------------

imageGallery.forEach((img, index) => {
    img.addEventListener("click", function(){
        currentClick = index
        showImage()
        lightbox.style.display = "flex"
    })
})

function showImage(){
    lightboxModelImage.src = imageGallery[currentClick].src
}

// -----------------
    // Close Button
// -----------------

closeButton.addEventListener("click", function(){
    lightbox.style.display = "none"
})

// -------------------
    // Previous Button
// -------------------

preButton.addEventListener("click", function(){
    currentClick = (currentClick-1 +imageGallery.length) % imageGallery.length
    showImage()
})

// -------------------
    // Next Button
// -------------------

nextButton.addEventListener("click", function(){
    currentClick = (currentClick+1) %imageGallery.length
    showImage()
})

