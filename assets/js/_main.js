/* ==========================================================================
   Various functions that we want to use within the template
   ========================================================================== */

// Determine the expected theme setting from localStorage or system preference
let determineThemeSetting = () => {
  let themeSetting = localStorage.getItem("theme");
  const validThemes = ["light", "dark", "playful", "system"];
  return (validThemes.includes(themeSetting)) ? themeSetting : "system";
};

// Determine the computed theme based on setting and system preference
let determineComputedTheme = () => {
  let themeSetting = determineThemeSetting();
  if (themeSetting === "playful") {
    return "playful";
  }
  if (themeSetting !== "system") {
    return themeSetting;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? "dark" : "light";
};

// Detect OS/browser preference
const browserPref = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

// Set the theme on page load or when explicitly called
let setTheme = (theme) => {
  const use_theme =
    theme ||
    localStorage.getItem("theme") ||
    $("html").attr("data-theme") ||
    browserPref;

  // Remove all theme attributes to prevent conflicts
  $("html").removeAttr("data-theme").removeClass("playful");

  if (use_theme === "dark") {
    $("html").attr("data-theme", "dark");
    updateThemeIcon("dark");
    updateThemeMenu("dark");
  } else if (use_theme === "playful") {
    $("html").attr("data-theme", "playful-dark").addClass("playful");
    updateThemeIcon("playful");
    updateThemeMenu("playful");
  } else {
    // light is default
    updateThemeIcon("light");
    updateThemeMenu("light");
  }
};

// Update the theme toggle icon
let updateThemeIcon = (theme) => {
  const $icon = $("#theme-icon");
  if (!$icon.length) return;
  
  $icon.removeClass("fa-sun fa-moon fa-palette");
  if (theme === "dark") {
    $icon.addClass("fa-moon");
  } else if (theme === "playful") {
    $icon.addClass("fa-palette");
  } else {
    $icon.addClass("fa-sun");
  }
};

// Update the theme menu to reflect current selection
let updateThemeMenu = (theme) => {
  $(".theme-menu-item").removeClass("active");
  $(`[data-theme="${theme}"]`).addClass("active");
};

// Cycle through themes: light -> dark -> playful -> light
var toggleTheme = () => {
  const currentTheme = localStorage.getItem("theme") || "system";
  let newTheme = "light";
  
  if (currentTheme === "light" || currentTheme === "system") {
    newTheme = "dark";
  } else if (currentTheme === "dark") {
    newTheme = "playful";
  }
  
  localStorage.setItem("theme", newTheme);
  setTheme(newTheme);
};

// Set theme by explicit selection from menu
var setThemeByName = (themeName) => {
  localStorage.setItem("theme", themeName);
  setTheme(themeName);
};

/* ==========================================================================
   Plotly integration script so that Markdown codeblocks will be rendered
   ========================================================================== */

// Read the Plotly data from the code block, hide it, and render the chart as new node. This allows for the 
// JSON data to be retrieve when the theme is switched. The listener should only be added if the data is 
// actually present on the page.
import { plotlyDarkLayout, plotlyLightLayout } from './theme.js';
let plotlyElements = document.querySelectorAll("pre>code.language-plotly");
if (plotlyElements.length > 0) {
  document.addEventListener("readystatechange", () => {
    if (document.readyState === "complete") {
      plotlyElements.forEach((elem) => {
        // Parse the Plotly JSON data and hide it
        var jsonData = JSON.parse(elem.textContent);
        elem.parentElement.classList.add("hidden");

        // Add the Plotly node
        let chartElement = document.createElement("div");
        elem.parentElement.after(chartElement);

        // Set the theme for the plot and render it
        const computedTheme = determineComputedTheme();
        const isDark = (computedTheme === "dark" || computedTheme === "playful");
        const theme = isDark ? plotlyDarkLayout : plotlyLightLayout;
        if (jsonData.layout) {
          jsonData.layout.template = (jsonData.layout.template) ? { ...theme, ...jsonData.layout.template } : theme;
        } else {
          jsonData.layout = { template: theme };
        }
        Plotly.react(chartElement, jsonData.data, jsonData.layout);
      });
    }
  });
}

/* ==========================================================================
   Actions that should occur when the page has been fully loaded
   ========================================================================== */

$(document).ready(function () {
  // SCSS SETTINGS - These should be the same as the settings in the relevant files 
  const scssLarge = 925;          // pixels, from /_sass/_themes.scss
  const scssMastheadHeight = 70;  // pixels, from the current theme (e.g., /_sass/theme/_default.scss)

  // If the user hasn't chosen a theme, follow the OS preference
  setTheme();
  window.matchMedia('(prefers-color-scheme: dark)')
        .addEventListener("change", (e) => {
          const saved = localStorage.getItem("theme");
          if (!saved || saved === "system") {
            setTheme(e.matches ? "dark" : "light");
          }
        });

  // Enable the theme toggle icon to show menu
  $('#theme-toggle > a').on('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    $(".theme-menu").toggleClass("hidden");
  });

  // Close menu when clicking outside
  $(document).on('click', function(e) {
    if (!$(e.target).closest('.theme-toggle-wrapper').length) {
      $(".theme-menu").addClass("hidden");
    }
  });

  // Enable the sticky footer
  var bumpIt = function () {
    $("body").css("padding-bottom", "0");
    $("body").css("margin-bottom", $(".page__footer").outerHeight(true));
  }
  $(window).resize(function () {
    didResize = true;
  });
  setInterval(function () {
    if (didResize) {
      didResize = false;
      bumpIt();
    }}, 250);
  var didResize = false;
  bumpIt();

  // FitVids init
  fitvids();

  // Follow menu drop down
  $(".author__urls-wrapper button").on("click", function () {
    $(".author__urls").fadeToggle("fast", function () { });
    $(".author__urls-wrapper button").toggleClass("open");
  });

  // Restore the follow menu if toggled on a window resize
  jQuery(window).on('resize', function () {
    if ($('.author__urls.social-icons').css('display') == 'none' && $(window).width() >= scssLarge) {
      $(".author__urls").css('display', 'block')
    }
  });

  // Init smooth scroll, this needs to be slightly more than then fixed masthead height
  $("a").smoothScroll({
    offset: -scssMastheadHeight,
    preventDefault: false,
  });

});
