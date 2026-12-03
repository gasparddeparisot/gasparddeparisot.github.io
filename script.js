// NAVBAR
let lastScrollTop = 0;
navbar = document.getElementById('navbar');

window.addEventListener('scroll', function(){
  const scrollTop = window.pageYOffset || this.document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    navbar.style.top="-50px";
  } else {
    navbar.style.top="0";
  }
  lastScrollTop = scrollTop;

});

// TYPED
var typed = new Typed('.typed', {
  strings: ["Diplômé de l’école d’ingénieur généraliste ECAMLaSalle et de l’Université de Sherbrooke en Maîtrise en Génie Aérospatial , j'ai rejoint en mars 2023 l'entreprise de sous traitance en ingénierie Sii afin de collaborer avec Airbus Helicopters. Mes expériences dans des entreprises leaders de l'industrie m'ont permis de développer ma rigueur et une grande capacité à travailler en équipe. Je suis passionné par l'innovation et la découverte de nouvelles technologies et je suis impatient de relever de nouveaux défis professionnels. <br>Ce site présente mon parcours et mes expériences professionnelles.<br> Bonne visite !"],
  typeSpeed: 20,
});
  
//AOS
AOS.init();
