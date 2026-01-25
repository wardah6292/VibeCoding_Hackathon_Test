/* ==========================================================================
   THEME SYSTEM - Light, Dark, Playful
   ========================================================================== */

function setTheme(theme) {
  if (!theme) {
    theme = localStorage.getItem("theme") || "light";
  }
  
  console.log("Setting theme to:", theme);
  
  // Get HTML element
  var html = document.documentElement;
  
  // Remove all theme classes and attributes
  html.removeAttribute("data-theme");
  html.classList.remove("playful");
  
  // Set new theme
  var icon = document.getElementById("theme-icon");
  if (theme === "dark") {
    html.setAttribute("data-theme", "dark");
    icon.className = "fa-solid fa-moon";
  } else if (theme === "playful") {
    html.classList.add("playful");
    icon.className = "fa-solid fa-palette";
  } else {
    // light (default)
    icon.className = "fa-solid fa-sun";
  }
  
  // Update menu active state
  var menuItems = document.querySelectorAll(".theme-menu-item");
  menuItems.forEach(function(item) {
    item.classList.remove("active");
  });
  var activeButton = document.querySelector("[data-theme='" + theme + "']");
  if (activeButton) {
    activeButton.classList.add("active");
  }
  
  // Save preference
  localStorage.setItem("theme", theme);
}

function setThemeByName(themeName) {
  setTheme(themeName);
  var menu = document.querySelector(".theme-menu");
  if (menu) {
    menu.classList.add("hidden");
  }
}

// Initialize theme on page load (before jQuery)
document.addEventListener("DOMContentLoaded", function() {
  var savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);
  console.log("Initialized theme:", savedTheme);
});

$(document).ready(function() {
  
  // Theme Button Clicks - Toggle menu
  $("#theme-toggle > a").on("click", function(e) {
    e.preventDefault();
    e.stopPropagation();
    $(".theme-menu").toggleClass("hidden");
    console.log("Theme toggle clicked");
  });
  
  // Theme Menu Item Clicks - Direct event binding
  $(".theme-menu-item").on("click", function(e) {
    var theme = $(this).attr("data-theme");
    console.log("Theme menu item clicked:", theme);
    setTheme(theme);
    $(".theme-menu").addClass("hidden");
  });
  
  // Close menu when clicking outside
  $(document).on("click", function(e) {
    if (!$(e.target).closest("#theme-toggle").length) {
      $(".theme-menu").addClass("hidden");
    }
  });
  
  /* ==========================================================================
     FOOTER STICKY - Keep footer at bottom
     ========================================================================== */
  
  var bumpIt = function() {
    $("body").css("padding-bottom", "0");
    $("body").css("margin-bottom", $(".page__footer").outerHeight(true));
  };
  
  var didResize = false;
  $(window).resize(function() {
    didResize = true;
  });
  
  setInterval(function() {
    if (didResize) {
      didResize = false;
      bumpIt();
    }
  }, 250);
  
  bumpIt();
  
  /* ==========================================================================
     SIDEBAR - Author URLs
     ========================================================================== */
  
  $(".author__urls-wrapper button").on("click", function() {
    $(".author__urls").fadeToggle("fast", function() {});
    $(".author__urls-wrapper button").toggleClass("open");
  });
  
});
