let slides; 
let slideIndex = 0;
const cTemplate = document.createElement('template');
cTemplate.innerHTML = `
<style>
#carouselContainer {
  padding: 10px;
  border: 1px solid blue;
  position: relative;
}

.slide {
  width: 400px;
  height: 100px;
  border: 1px solid red;
}

#prev, #next {
  cursor: pointer;
  position: absolute;
  top: 50%;
  width: auto;
  margin-top: -22px;
  padding: 16px;
  color: white;
  font-weight: bold;
  font-size: 18px;
  transition: 0.6s ease;
  border-radius: 0 3px 3px 0;
  user-select: none;
}

#next {
  right: 0;
  border-radius: 3px 0 0 3px;
}

#prev:hover, #next:hover {
  background-color: rgba(0,0,0,0.8);
}
</style>


<div id="carouselContainer">
  <div class="slide">0</div>
  <div class="slide">1</div>
  <div class="slide">2</div>
  <div class="slide">3</div>
  <div class="slide">4</div>
  <div class="slide">5</div>
  
  <a id="prev">&#10094;</a>
  <a id="next">&#10095;</a>
</div>
`;

class MyCarosel extends HTMLElement {
  constructor()
  {
      super();
  }
  
  async connectedCallback() 
  {
    try {
      this.attachShadow({ mode: 'open' }); 
      const carouselClone = cTemplate.content.cloneNode(true);  
      this.shadowRoot.appendChild(carouselClone);
      
      slides = this.shadowRoot.querySelectorAll(".slide");
      console.log(slides);
      
      const prev = this.shadowRoot.getElementById('prev');
      const next = this.shadowRoot.getElementById('next');
      
      this.showSlide();
      
      prev.addEventListener('click', () => {
        slideIndex--;
        this.showSlide();
      });
      next.addEventListener('click', () => {
        slideIndex++;
        this.showSlide();
      });
      
    } catch (error) {
      console.log(error);   
    }
  }
  
  
  showSlide()
  {
    if (slideIndex >= slides.length) 
      {slideIndex = 0;}
    if (slideIndex < 0) 
      {slideIndex = slides.length-1;}
          
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    slides[slideIndex].style.display = "block";
  }
}

customElements.define("my-carousel", MyCarosel);






