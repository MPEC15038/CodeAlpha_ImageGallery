

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-img");

const closeButton = document.querySelector(".close-btn");
const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");

const imageNumber = document.querySelector(".image-number");
const imageTitle = document.querySelector(".image-title");



let images = [];

galleryItems.forEach((item)=>{

    const img = item.querySelector("img");

    const title = item.querySelector("h3").innerText;

    images.push({

        src: img.src,
        title:title

    });

});




let currentIndex = 0;




filterButtons.forEach(button=>{


    button.addEventListener("click",()=>{


      

        filterButtons.forEach(btn=>{
            btn.classList.remove("active");
        });


      
        button.classList.add("active");


        const filter = button.dataset.filter;



        galleryItems.forEach(item=>{


            if(filter === "all" || item.classList.contains(filter)){


                item.classList.remove("hide");

                item.classList.add("show");


            }

            else{


                item.classList.add("hide");

                item.classList.remove("show");

            }


        });


    });


});







galleryItems.forEach((item,index)=>{


    const viewButton = item.querySelector(".view-btn");


    viewButton.addEventListener("click",(event)=>{


        event.stopPropagation();


        openLightbox(index);


    });


    item.addEventListener("click",()=>{

        openLightbox(index);

    });



});






function openLightbox(index){


    currentIndex = index;


    updateLightbox();


    lightbox.classList.add("show");


    document.body.style.overflow="hidden";


}



function closeLightbox(){


    lightbox.classList.remove("show");


    document.body.style.overflow="auto";


}




function updateLightbox(){


    lightboxImage.src = images[currentIndex].src;


    imageTitle.innerText = images[currentIndex].title;


    imageNumber.innerText = 
    `${currentIndex + 1} / ${images.length}`;


}






function nextImage(){


    currentIndex++;


    if(currentIndex >= images.length){

        currentIndex = 0;

    }


    updateLightbox();


}





function previousImage(){


    currentIndex--;


    if(currentIndex < 0){

        currentIndex = images.length - 1;

    }


    updateLightbox();


}





closeButton.addEventListener(
    "click",
    closeLightbox
);


nextButton.addEventListener(
    "click",
    nextImage
);


prevButton.addEventListener(
    "click",
    previousImage
);





lightbox.addEventListener("click",(event)=>{


    if(event.target === lightbox){

        closeLightbox();

    }


});





document.addEventListener(
"keydown",
(event)=>{


    if(!lightbox.classList.contains("show"))
        return;



    if(event.key === "ArrowRight"){

        nextImage();

    }



    else if(event.key === "ArrowLeft"){


        previousImage();

    }



    else if(event.key === "Escape"){


        closeLightbox();

    }


});
