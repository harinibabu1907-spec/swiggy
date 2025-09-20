import React from 'react'
import './Home.css';
import bone from '../images/bone.jpg';
import btwo from '../images/btwo.jpg';
import bfour from '../images/bfour.jpg';
import back1 from '../images/back1.jpg';

const Home = () => {
  return (
    <div>
   <section className='one'>
    Starbucks
    <button className='but1'>know more</button>

   </section>
<section className='two'>
  <div id="carouselExampleDark" class="carousel carousel-dark slide">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active" data-bs-interval="10000">
     <div class='slide1'>
      <img className='img1' src={bone}  width="100px"/>
      <div class="carousel-caption d-none d-md-block">
        <h4>Reward members</h4>
        <h5>Execlusive Beverages</h5>
        <p>Enjoy our two new beverages, Chocolate Foam Cold Brew & Jaggery Cloud Latte, exclusively for members!.</p>
      </div>
    </div>
     </div>
      
    <div class="carousel-item" data-bs-interval="2000">
      <img className='img2' src={btwo}  width="100px"/>
      <div class="carousel-caption d-none d-md-block">
        <h5>Second slide label</h5>
        <p>Some representative placeholder content for the second slide.</p>
      </div>
    </div>
    <div class="carousel-item">
      <img className='img3' src={bfour}  width="100px"/>
      <div class="carousel-caption d-none d-md-block">
        <h5>Third slide label</h5>
        <p>Some representative placeholder content for the third slide.</p>
      </div>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>  




</section>
    </div>
  )
}

export default Home