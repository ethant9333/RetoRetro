function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

//Search bar
function search() {
  var input = document.getElementById("Searchbar");
  var filter = input.value.trim().toUpperCase();
  var ul = document.getElementById("Menu");
  ul.innerHTML = ""; // clear old results

  if (filter === "") {
    return;
  }

  var matches = searchIndex.filter(function(item) {
    return item.keywords.toUpperCase().indexOf(filter) > -1 ||
           item.label.toUpperCase().indexOf(filter) > -1;
  });

  if (matches.length === 0) {
    var li = document.createElement("li");
    li.textContent = "No results found";
    ul.appendChild(li);
    return;
  }

  matches.forEach(function(item) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = item.anchor ? item.page + "#" + item.anchor : item.page;
    a.textContent = item.label;
    li.appendChild(a);
    ul.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const details = document.querySelector(".search");
  const input = document.getElementById("Searchbar");
  input.addEventListener("focus", () => {
    details.setAttribute("open", "");
  });
  input.addEventListener("blur", () => {
    setTimeout(() => {
      details.removeAttribute("open");
    }, 150);
  });
});

//accordion
var acc = document.getElementsByClassName("accordion");
var i;
for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    /* Toggle between adding and removing the "active" class,
	to highlight the button that controls the panel */
    this.classList.toggle("active");
    /* Toggle between hiding and showing the active panel */
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}

// Open the correct accordion panel when arriving from a search link
function openPanelFromLink() {
  if (!location.hash) return; // no # in the link? do nothing
  const target = document.querySelector(location.hash); // find the heading
  const panel = target && target.closest(".panel"); // find the drawer around it
  if (panel) {
    panel.style.display = "block"; // open the drawer
    panel.previousElementSibling.classList.add("active"); // highlight its button
    target.scrollIntoView(); // scroll to the heading
  }
}

openPanelFromLink(); // runs when the page loads
window.addEventListener("hashchange", openPanelFromLink);  // runs if the link changes on the same page

// Modal Image
// Find the modal container
var modal = document.getElementById("myModal");

// Find the image inside the modal that will display
// the enlarged album cover
var modalImg = document.getElementById("img01");

// Find the caption area underneath the image
var captionText = document.getElementById("caption");

// Get all album cover images on the page
var images = document.querySelectorAll(".album-cover");

// Add a click event to every album cover
images.forEach(function(img) {

  img.addEventListener("click", function() {

    // Show the modal when an image is clicked
    modal.style.display = "block";

    // Copy the clicked image source into the modal
    modalImg.src = this.src;

    // Copy the image alt text into the caption area
    captionText.innerHTML = this.alt;

  });

});

// Close button
// Find the X button
var span = document.getElementsByClassName("close")[0];

// When the X button is clicked, hide the modal
span.onclick = function() {

  modal.style.display = "none";

}

/* Expand, Collapse Buttons*/
const toggleBtn = document.getElementById("toggle-all");

if (toggleBtn) {
  toggleBtn.addEventListener("click", function() {
    const accButtons = document.querySelectorAll(".accordion");
    const opening = toggleBtn.textContent === "Expand All"; // true = opening, false = closing!

    toggleBtn.disabled = true; // stop double-clicks while the drawers are moving

    accButtons.forEach(function (btn, index) {
      /* Opening goes top to bottom; closing goes bottom to top */
      const step = opening ? index : accButtons.length - 1 - index;

      setTimeout(function () {
        const panel = btn.nextElementSibling;
        panel.style.display = opening ? "block" : "none";
        btn.classList.toggle("active", opening);

        /* After the lastdrawer finishes, this will flip the label and re-enable the button*/
        if (step === accButtons.length - 1) {
          toggleBtn.textContent =opening ? "Collapse All" : "Expand All";
          toggleBtn.disabled = false;
        }
      }, step * 300); /* 300 milliseconds between each drawer*/
    });
  });
}