$(document).ready(function () {

    // HEADER SCROLL ADD/REMOVE CLASS ====================================
    $(window).scroll(function () {
        if ($(this).scrollTop() > 20) {
            $('header').addClass('scrolled');
        } else {
            $('header').removeClass('scrolled');
        }
    });


    // APP SLIDER ========================================================
    $('#appSlider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        arrows: false,
        dots: false,
        fade: false,
        autoplay: true,
        autoplaySpeed: 800,
        speed: 3000,
        pauseOnHover: false,
        respondTo: 'mobile'
        // centerPadding: '50px'
    });

});