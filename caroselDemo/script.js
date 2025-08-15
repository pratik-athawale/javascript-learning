let slideIndex = 0;

function showSlide(){
  console.log("in slideshow");
  
  let slides = document.getElementsByClassName("slide");
  console.log("in " + slideIndex);
  
  if (slideIndex >= slides.length) 
    {slideIndex = 0;}
  if (slideIndex < 0) 
    {slideIndex = slides.length-1;}
    
  console.log("out" + slideIndex);
  
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex].style.display = "block";
}

prev.addEventListener('click', () => {
  slideIndex--;
  showSlide();
});
next.addEventListener('click', () => {
  slideIndex++;
  showSlide();
});

showSlide();