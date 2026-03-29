  /* This is the javascript of hamburger that apper in a small screen*/
    const hamburger = document.getElementById("hamburger");
    const menu = document.getElementById("menu");
    hamburger.addEventListener("click", () => {
      menu.classList.toggle("active");
    });
  



//This is the javascript of gallary page that allow to open image in full screen and arrows to function left and right.
     let currentImageIndex = 0;
        const images = [];

        // Opens the clicked image in full-screen mode    
        function openFullScreen(imgElement) {
            const fullScreenImg = document.getElementById('fullScreenImg');
            const fullImage = document.getElementById('fullImage');
            
            // Gather all images from the article section
            const allImages = document.querySelectorAll('.article-photo .image');
            images.length = 0; 
            allImages.forEach((img) => images.push(img.src)); 
    
            // Set the current image index to the clicked image
            currentImageIndex = Array.from(allImages).indexOf(imgElement); 
            fullImage.src = imgElement.src; 
            fullScreenImg.style.display = 'flex'; 
        }
        
        // Closes the full-screen image view
        function closeFullScreen(event) {
            event.stopPropagation(); 
            const fullScreenImg = document.getElementById('fullScreenImg');
            fullScreenImg.style.display = 'none'; 
        }
        // Allow to go to the next or previous image
        function changeImage(direction, event) {
            event.stopPropagation(); 
            currentImageIndex += direction; 
            if (currentImageIndex < 0) {
                currentImageIndex = images.length - 1; 
            } else if (currentImageIndex >= images.length) {
                currentImageIndex = 0; 
            }
            // Update the full-screen image to the new current image
            document.getElementById('fullImage').src = images[currentImageIndex]; 
        }



      