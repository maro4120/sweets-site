// drawer
$(".header-nav-item >.header-nav-link").on("click", function (e) {
  e.preventDefault();
  $(".drawer").slideToggle();
});

// modal
$(window).on("scroll", function () {
  const scroll = $(this).scrollTop();

  if (scroll > 80) {
    $("#js-button-top").stop().fadeIn(300);
  } else {
    $("#js-button-top").stop().fadeOut(300);
  }
});

// pagetop button click
$("#js-button-top").on("click", function () {
  $("html, body").animate({ scrollTop: 0 }, 500);
});

// modal open
$(".js-menu-img").on("click", function () {
  const imgSrc = $(this).attr("src");

  $("#js-modal-img").attr("src", imgSrc);
  $("#js-modal").fadeIn(300);
});

// modal close
$("#js-modal").on("click", function () {
  $("#js-modal").fadeOut(300);
});
