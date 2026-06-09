

// Loading Screen
window.addEventListener('load', () => {
   setTimeout(() => {
      document.getElementById('loadingScreen').classList.add('hidden');
   }, 1000);
});

// Menu Item Click Handler
const menuItems = document.querySelectorAll('.menu-item');
const contentSections = document.querySelectorAll('.content-section');
const menuGrid = document.getElementById('menuGrid');
const mainHeader = document.getElementById('mainHeader');
const mainFooter = document.getElementById('mainFooter');
let isTransitioning = false;

menuItems.forEach(item => {
   item.addEventListener('click', () => {
      if (isTransitioning) return;

      const sectionId = item.dataset.section;
      showSection(sectionId);
   });
});

function showSection(sectionId) {
   isTransitioning = true;

   // First, ensure all menu items are in visible state before transitioning
   menuItems.forEach((item) => {
      // Remove initial-load class
      item.classList.remove('initial-load');

      // Set to visible state explicitly
      item.style.opacity = '1';
      item.style.transform = 'translateY(0) scale(1)';
      item.style.animation = 'none';
   });

   // Force reflow to apply the visible state
   void menuGrid.offsetWidth;

   // Now apply staggered fade out transition
   menuItems.forEach((item, index) => {
      setTimeout(() => {
         item.style.transition = 'all 0.4s ease-out';
         item.style.opacity = '0';
         item.style.transform = 'translateY(40px) scale(0.9)';
      }, index * 50);
   });

   // Hide header and footer
   mainHeader.style.animation = 'none';
   mainHeader.style.opacity = '1';
   mainFooter.style.animation = 'none';
   mainFooter.style.opacity = '1';

   void mainHeader.offsetWidth;

   mainHeader.style.transition = 'opacity 0.4s ease';
   mainHeader.style.opacity = '0';
   mainFooter.style.transition = 'opacity 0.4s ease';
   mainFooter.style.opacity = '0';

   // Show content section after menu animation
   setTimeout(() => {
      menuGrid.style.display = 'none';
      mainHeader.style.display = 'none';
      mainFooter.style.display = 'none';

      // Reset menu item styles for next time
      menuItems.forEach(item => {
         item.style.transition = '';
         item.style.opacity = '';
         item.style.transform = '';
         item.classList.remove('exit-up', 'visible');
      });

      const section = document.getElementById(sectionId);
      section.classList.add('active');

      // Animate stats if introduction section
      if (sectionId === 'introduction') {
         setTimeout(animateStats, 500);
      }

      isTransitioning = false;
   }, 550);
}

function backToMenu() {
   if (isTransitioning) return;
   isTransitioning = true;

   const activeSection = document.querySelector('.content-section.active');
   if (activeSection) {
      // Get fixed elements that need to fade out
      const sectionHeaderSmall = activeSection.querySelector('.section-header-small');
      const backBtn = activeSection.querySelector('.back-btn');

      // Step 1: Cancel the forwards animation so we can control opacity
      activeSection.style.animation = 'none';
      activeSection.style.opacity = '1'; // Reset to visible state first

      // Force reflow to apply the animation cancel
      void activeSection.offsetWidth;

      // Step 2: Now apply fade out transition to ALL elements
      activeSection.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      activeSection.style.opacity = '0';
      activeSection.style.transform = 'translateY(-20px)';

      if (sectionHeaderSmall) {
         sectionHeaderSmall.style.transition = 'opacity 0.5s ease';
         sectionHeaderSmall.style.opacity = '0';
      }
      if (backBtn) {
         backBtn.style.transition = 'opacity 0.5s ease';
         backBtn.style.opacity = '0';
      }

      // Step 3: Wait for complete fade out
      setTimeout(() => {
         // Hide section completely
         activeSection.classList.remove('active');
         activeSection.style.animation = '';
         activeSection.style.opacity = '';
         activeSection.style.transform = '';
         activeSection.style.transition = '';

         if (sectionHeaderSmall) {
            sectionHeaderSmall.style.opacity = '';
            sectionHeaderSmall.style.transition = '';
         }
         if (backBtn) {
            backBtn.style.opacity = '';
            backBtn.style.transition = '';
         }

         // Step 4: Prepare menu elements (hidden initially)
         menuGrid.style.display = 'grid';
         mainHeader.style.display = 'block';
         mainFooter.style.display = 'block';

         // Cancel CSS animations to prevent re-triggering
         mainHeader.style.animation = 'none';
         mainFooter.style.animation = 'none';

         mainHeader.style.opacity = '0';
         mainHeader.style.transform = 'translateY(20px)';
         mainFooter.style.opacity = '0';

         menuItems.forEach(item => {
            item.classList.remove('exit-up', 'initial-load', 'return', 'visible');
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px) scale(0.9)';
         });

         // Step 5: Brief pause then fade in menu
         setTimeout(() => {
            // Fade in header
            mainHeader.style.transition = 'all 0.5s ease';
            mainHeader.style.opacity = '1';
            mainHeader.style.transform = 'translateY(0)';

            // Fade in footer
            mainFooter.style.transition = 'all 0.5s ease';
            mainFooter.style.opacity = '1';

            // Staggered fade in for menu items
            menuItems.forEach((item, index) => {
               setTimeout(() => {
                  item.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                  item.style.opacity = '1';
                  item.style.transform = 'translateY(0) scale(1)';
               }, index * 80);
            });

            // Step 6: Clean up after all animations complete
            setTimeout(() => {
               mainHeader.style.transition = '';
               mainHeader.style.transform = '';
               mainFooter.style.transition = '';

               menuItems.forEach(item => {
                  item.style.transition = '';
                  item.style.opacity = '';
                  item.style.transform = '';
                  item.classList.add('visible');
               });

               isTransitioning = false;
            }, 600);
         }, 150);
      }, 550);
   }
}

// Animate Stats
function animateStats() {
   const metricValues = document.querySelectorAll('.metric-value[data-target]');
   metricValues.forEach((el, index) => {
      setTimeout(() => {
         const target = parseInt(el.dataset.target);
         let current = 0;
         const increment = target / 40;
         const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
               current = target;
               clearInterval(timer);
            }
            el.textContent = Math.floor(current);
         }, 30);
      }, index * 200);
   });
}

// Tab Switching
function switchTab(btn, tabId) {
   document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
   btn.classList.add('active');

   document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
   document.getElementById(tabId).classList.add('active');
}

// Gallery Filter
function filterGallery(category, btn) {
   document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
   btn.classList.add('active');

   const items = document.querySelectorAll('.gallery-item');
   items.forEach(item => {
      if (category === 'all' || item.dataset.category === category) {
         item.style.display = 'block';
         item.style.animation = 'tabFade 0.4s ease-out';
      } else {
         item.style.display = 'none';
      }
   });
}


const parkingForm = document.getElementById("parkingForm");
const confirmationMessage = document.getElementById("confirmationMessage");

parkingForm.addEventListener("submit", function(event) {
event.preventDefault();

  // Get input values
 const plate = document.getElementById("licensePlate").value;
 const time = document.getElementById("parkingTime").value;

 // Display confirmation message
  confirmationMessage.innerHTML = `
            ✅ Parking confirmed!<br>
            Vehicle: <strong>${plate}</strong><br>
            Parking Time: <strong>${time} hour(s)</strong>
            Parking cost: £<strong>${time}</strong>
        `;

        // Optional: clear form after submit
  parkingForm.reset();
    });

// Accesibility
let currentFontSize = 100;

   function setDyslexicFont() {
        document.body.style.fontFamily = "'OpenDyslexic', sans-serif";
    }

   function increaseFontSize() {
      currentFontSize += 10;
      document.body.style.fontSize = currentFontSize + "%";
   }

   function decreaseFontSize() {
      currentFontSize -= 10;

      if (currentFontSize < 70) {
         currentFontSize = 70;
      }

       document.body.style.fontSize = currentFontSize + "%";
   }

   function resetAccessibility() {
      currentFontSize = 100;

      document.body.style.fontFamily = "'Outfit', sans-serif";
      document.body.style.fontSize = "100%";
   }
let narratorEnabled = false;
let speechSynth = window.speechSynthesis;

function toggleNarrator() {

    narratorEnabled = !narratorEnabled;

    const narratorBtn = document.getElementById("narratorBtn");
    const narratorText = narratorBtn.querySelector(".narrator-text");

    if (narratorEnabled) {

        narratorBtn.classList.add("active");
        narratorText.textContent = "Narrator On";

        speakPageContent();

    } else {

        narratorBtn.classList.remove("active");
        narratorText.textContent = "Narrator Off";

        speechSynth.cancel();
    }
}

/* Narrate current section */
function speakPageContent() {

    speechSynth.cancel();

    const activeSection = document.querySelector(".content-section.active");

    if (!activeSection) return;

    const text = activeSection.innerText;

    const speech = new SpeechSynthesisUtterance(text);

    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    speechSynth.speak(speech);
}

/* =========================
   MENU SEARCH
========================= */

const searchInput = document.getElementById('menuSearch');

if (searchInput) {

    searchInput.addEventListener('keydown', function (e) {

        // Only trigger when Enter is pressed
        if (e.key !== 'Enter') return;

        const searchTerm = this.value.toLowerCase().trim();

        let matchedItem = null;

        menuItems.forEach(item => {

            const title = item
                .querySelector('.menu-title')
                .textContent
                .toLowerCase();

            const section = item.dataset.section.toLowerCase();

            if (
                title.includes(searchTerm) ||
                section.includes(searchTerm)
            ) {
                matchedItem = item;
            }
        });

        // If a match exists, open that section
        if (matchedItem) {

            const sectionId = matchedItem.dataset.section;

            // Close current active section if one exists
            const activeSection =
                document.querySelector('.content-section.active');

            if (activeSection) {
                activeSection.classList.remove('active');
            }

            // Show requested section
            showSection(sectionId);

            // Clear search
            this.value = '';
        }
    });
}
function openFloorMap(imageSrc) {
    document.getElementById('floorMapImage').src = imageSrc;
    document.getElementById('floorMapModal').classList.add('active');
}

function closeFloorMap() {
    document.getElementById('floorMapModal').classList.remove('active');
}
function openMallMap() {
    document
        .getElementById("mallMapModal")
        .classList.add("active");
}

function closeMallMap() {
    document
        .getElementById("mallMapModal")
        .classList.remove("active");
}

function showFloor(floorNumber) {

    const floors = [
        document.getElementById("floor1"),
        document.getElementById("floor2"),
        document.getElementById("floor3")
    ];

    const buttons = [
        document.getElementById("btn1"),
        document.getElementById("btn2"),
        document.getElementById("btn3")
    ];

    floors.forEach(f =>
        f.classList.remove(
            "floor-active",
            "floor-middle",
            "floor-back"
        )
    );

    buttons.forEach(btn =>
        btn.classList.remove("active-floor")
    );

    buttons[floorNumber - 1].classList.add("active-floor");

    if (floorNumber === 1) {
        floors[0].classList.add("floor-active");
        floors[1].classList.add("floor-middle");
        floors[2].classList.add("floor-back");
    }

    if (floorNumber === 2) {
        floors[1].classList.add("floor-active");
        floors[2].classList.add("floor-middle");
        floors[0].classList.add("floor-back");
    }

    if (floorNumber === 3) {
        floors[2].classList.add("floor-active");
        floors[0].classList.add("floor-middle");
        floors[1].classList.add("floor-back");
    }
}