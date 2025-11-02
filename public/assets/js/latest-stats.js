/*--------------- Latest Stats Slider ---------------*/ 
var swiper = new Swiper(".latest-stats", {

    loop:true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,  
    },

    pagination: {
      el: ".swiper-pagination2",
      clickable:true,
    },

}); 