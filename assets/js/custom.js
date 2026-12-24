function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPropertyCards(items, mount, emptyMessage) {
  var container = document.querySelector(mount);
  if (!container) return;

  container.innerHTML = "";
  if (!items || !items.length) {
    container.innerHTML = '<p class="data-empty">' + escapeHtml(emptyMessage) + "</p>";
    return;
  }

  items.forEach(function (item) {
    var placeholderClass = item.placeholderLabel ? " is-placeholder" : "";
    var badge = item.placeholderLabel
      ? '<span class="placeholder-badge">' + escapeHtml(item.placeholderLabel) + "</span>"
      : "";
    var image = item.image
      ? '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.imageAlt || "Property photograph") + '">'
      : '<div class="property-photo-fallback">Photograph to be added</div>';
    var href = item.href && /^(#|https?:)/.test(item.href) ? item.href : "#contact";

    container.insertAdjacentHTML(
      "beforeend",
      '<article class="ft-home-block' + placeholderClass + '">' +
        image +
        badge +
        '<div class="ft-homes-details">' +
          '<div class="ft-homes-address">' + escapeHtml(item.address) + "</div>" +
          '<div class="ft-homes-price">' + escapeHtml(item.price) + "</div>" +
          '<div class="ft-homes-spec">' + escapeHtml(item.specs) + "</div>" +
          '<div class="ft-homes-link"><a href="' + escapeHtml(href) + '">' + escapeHtml(item.cta || "Contact John Loyd Cañete") + "</a></div>" +
        "</div>" +
      "</article>"
    );
  });
}

function renderTestimonials(items) {
  var slider = document.querySelector(".testimonial-slider");
  var empty = document.querySelector(".testimonial-empty");
  if (!slider) return;

  slider.innerHTML = "";
  if (!items || !items.length) {
    slider.hidden = true;
    if (empty) empty.hidden = false;
    return;
  }

  if (empty) empty.hidden = true;
  items.forEach(function (item) {
    var stars = "";
    var rating = Number(item.rating);
    if (Number.isFinite(rating) && rating > 0) {
      var count = Math.min(5, Math.round(rating));
      for (var i = 0; i < count; i++) {
        stars += '<i class="flaticon-starred"></i>';
      }
    }

    slider.insertAdjacentHTML(
      "beforeend",
      "<div><div class=\"testimonial-card" + (item.placeholderLabel ? " is-placeholder" : "") + "\">" +
        (item.placeholderLabel ? '<div class="placeholder-inline">' + escapeHtml(item.placeholderLabel) + "</div>" : "") +
        (stars ? '<div class="star">' + stars + "</div>" : "") +
        '<div class="review">' + escapeHtml(item.quote) + "</div>" +
        '<div class="name">' + escapeHtml(item.client) + "</div>" +
      "</div></div>"
    );
  });

  $(slider).slick({
    infinite: items.length > 2,
    arrows: items.length > 1,
    slidesToShow: Math.min(2, items.length),
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });
}

$(document).ready(function () {
  renderPropertyCards(
    window.propertyListings,
    "#property-listings",
    "No properties have been added yet."
  );
  renderPropertyCards(
    window.soldProperties,
    "#sold-listings",
    "Sold properties will be listed here once details are provided."
  );
  renderTestimonials(window.testimonials);

  var contactForm = document.querySelector("#contact form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var note = contactForm.querySelector(".form-placeholder-note");
      if (note) note.hidden = false;
    });
  }

  // Scrooling Animation
  $(window).scroll(function () {
    var h = window.innerHeight
      || document.documentElement.clientHeight
      || document.body.clientHeight;

    $(".slideanim1").each(function () {
      var pos = $(this).offset().top;
      var winTop = $(window).scrollTop();
      if (pos < winTop + h * 80 / 100) {
        $(this).addClass("slide");
      }
    });
    $(".slideanim2").each(function () {
      var pos = $(this).offset().top;
      var winTop = $(window).scrollTop();
      if (pos < winTop + h * 80 / 100) {
        setTimeout(() => {
          $(this).addClass("slide");
        }, 150);
      }
    });
    $(".slideanim3").each(function () {
      var pos = $(this).offset().top;
      var winTop = $(window).scrollTop();
      if (pos < winTop + h * 80 / 100) {
        setTimeout(() => {
          $(this).addClass("slide");
        }, 300);
      }
    });
    $(".slideanim4").each(function () {
      var pos = $(this).offset().top;
      var winTop = $(window).scrollTop();
      if (pos < winTop + h * 80 / 100) {
        setTimeout(() => {
          $(this).addClass("slide");
        }, 450);
      }
    });
    $(".slideanim5").each(function () {
      var pos = $(this).offset().top;
      var winTop = $(window).scrollTop();
      if (pos < winTop + h * 80 / 100) {
        setTimeout(() => {
          $(this).addClass("slide");
        }, 600);
      }
    });
  });

  $(window).trigger("scroll");

  // Get the modal
  var modal = document.getElementById("myModal");

  // Get the image and insert it inside the modal
  var modalImg = $("#modal-img");
  $(".srcImg").on("click", function () {
    url = $(this).attr("src");
    modal.style.display = "flex";
    $(modalImg).attr("src", url);
  })

  // Get the <span> element that closes the modal
  var span = document.getElementsByClassName("close")[0];

  // When the user clicks on <span> (x), close the modal
  span.onclick = function () {
    modal.style.display = "none";
  }
});

// Change favicon according to dark/light theme

let lightSchemeIcon = document.querySelector('link#light-theme-favicon');
let darkSchemeIcon = document.querySelector('link#dark-theme-favicon');

matcher = window.matchMedia('(prefers-color-scheme: dark)');
matcher.addEventListener('change', onUpdate);
onUpdate();

function onUpdate() {
  if (matcher.matches) {
    lightSchemeIcon.remove();
    document.head.append(darkSchemeIcon);
  } else {
    darkSchemeIcon.remove();
    document.head.append(lightSchemeIcon);
  }
}
