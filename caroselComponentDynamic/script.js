let slides; 
let k = 0;
let slideIndex = 0;
const slideTemplate = document.createElement('template');
slideTemplate.innerHTML = `
<div class="slide"></div>
`;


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
  color: green;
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
  <div id="slides">
    
  </div>

  <a id="prev">&#10094;</a>
  <a id="next">&#10095;</a>
</div>
`;

class MyCarosel extends HTMLElement 
{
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

      const prev = this.shadowRoot.getElementById('prev');
      const next = this.shadowRoot.getElementById('next');
      prev.addEventListener('click', () => {
        slideIndex--;
        this.showSlide();
      });
      next.addEventListener('click', () => {
        slideIndex++;
        this.showSlide();
      });

      this.addSlide();

      let add_slide = document.getElementById('add_slide');
      add_slide.addEventListener('click', () => {
        console.log("cliked");
        this.addSlide();
      })

    } catch (error) {
      console.log(error);   
    }
  }

  addSlide()
  {
    let slide = slideTemplate.content.cloneNode(true);
    slide.querySelector('div').innerHTML = k++;
    console.log(k);
    this.shadowRoot.getElementById('slides').appendChild(slide);
    
    this.showSlide();
  }
  
  
  showSlide()
  {
    slides = this.shadowRoot.querySelectorAll(".slide");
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








