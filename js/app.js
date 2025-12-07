$(function () {
    $(".slider").slick({
        slidesToShow: 3,
        autoplay: false,
        autoplaySpeed: 2500,
        prevArrow: ".leftArrow",
        nextArrow: ".rightArrow",
        centerMode: true,
        centerPadding: "0px",
        dots: true,
        dotsClass: "sliderDots"
    });

    new VenoBox({
        selector: '.venobox',
        maxWidth: '30%'
    });
});
