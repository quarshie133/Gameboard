const main = () => {
  
  $(".more-btn").on("click", (event) => {
    event.preventDefault(); // prevent default anchor behavior
    $(event.currentTarget).siblings(".more-menu").toggleClass("active");
  });

  $(".share").on("click", (event) => {
    $(event.currentTarget).siblings(".share-menu").toggleClass("active");
  });


  $(".notification").on("click", (event) => {
    $(event.currentTarget).toggleClass("active");
  });
};

$(document).ready(main);

