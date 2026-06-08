$(document).ready(function(){
  let currentIndex = 0;
  const slides = $(".slide");
  const totalSlides = slides.length;

  // Create dots dynamically
    for(let i=0; i<totalSlides; i++) {
      $(".dots").append(`<span data-index="${i}"></span>`);
    }
  $(".dots span").eq(0).addClass("active-dot");

  function showSlide(index) {
    slides.removeClass("active").eq(index).addClass("active");
    $(".dots span").removeClass("active-dot").eq(index).addClass("active-dot");
    $(".slider").css("transform", `translateX(-${index * 100}%)`);
  }

  $(".next").click(function(){
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
  });

  $(".prev").click(function(){
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    showSlide(currentIndex);
  });

  $(".dots span").click(function(){
    currentIndex = $(this).data("index");
    showSlide(currentIndex);
  });

  // Auto slide every 4 seconds
  setInterval(function(){
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
  }, 4000);
});
