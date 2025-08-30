// Lunch Toggle
    document.getElementById('viewMoreBtn').addEventListener('click', function () {
      const section = document.getElementById('lunch-section');
      // Check which toggle is active
      const isVeg = document.getElementById('lunchVegBtn').classList.contains('active');
      // Show/hide only the relevant cards
      const hiddenVeg = section.querySelectorAll('.hidden-lunch.veg-card');
      const hiddenNonVeg = section.querySelectorAll('.hidden-lunch.nonveg-card');
      let targetCards = isVeg ? hiddenVeg : hiddenNonVeg;

      // Toggle only the relevant cards
      targetCards.forEach(item => item.classList.toggle('d-none'));

      // Change button text based on state
      const anyHidden = Array.from(targetCards).some(item => item.classList.contains('d-none'));
      this.textContent = anyHidden ? 'View More' : 'View Less';
    });

    let lastClickedCard = null;

    document.querySelectorAll('.show-details').forEach(card => {
      card.addEventListener('click', () => {
        document.getElementById('detailTitle').textContent = card.dataset.title;
        document.getElementById('detailPrice').textContent = card.dataset.price;
        document.getElementById('detailDescription').textContent = card.dataset.description;
        document.getElementById('detailImage').src = card.dataset.img;

        // Store the last clicked card
        lastClickedCard = card;

        // Find which section this card belongs to
        let section = card.closest('section');
        let detailPanel = document.getElementById('detailPanel');
        // Move the detail panel after the section
        section.parentNode.insertBefore(detailPanel, section.nextSibling);

        detailPanel.classList.remove('d-none');
        detailPanel.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Close detail panel
    document.getElementById('closeDetail').addEventListener('click', () => {
      document.getElementById('detailPanel').classList.add('d-none');
      // Scroll back to the last clicked card
      if (lastClickedCard) {
        lastClickedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });



    // Dinner Toggle
    document.getElementById('viewMoreDinnerBtn').addEventListener('click', function () {
      const items = document.querySelectorAll('.hidden-dinner');
      items.forEach(item => item.classList.toggle('d-none'));
      this.textContent = items[0].classList.contains('d-none') ? 'View More' : 'View Less';
    });

    // Monthly Menu Toggle
    document.getElementById('viewMoreMonthlyBtn').addEventListener('click', function () {
      const items = document.querySelectorAll('.hidden-monthly');
      items.forEach(item => item.classList.toggle('d-none'));
      this.textContent = items[0].classList.contains('d-none') ? 'View More' : 'View Less';
    });


    // Back to top button section
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
      } else {
        backToTopBtn.style.display = 'none';
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });


    // Veg/Non-Veg Toggle Functionality
    function toggleVegNonVeg(section, isVeg) {
      const allVegCards = section.querySelectorAll('.veg-card');
      const allNonVegCards = section.querySelectorAll('.nonveg-card');

      if (isVeg) {
        allVegCards.forEach(card => card.classList.remove('d-none'));
        allNonVegCards.forEach(card => card.classList.add('d-none'));
      } else {
        allVegCards.forEach(card => card.classList.add('d-none'));
        allNonVegCards.forEach(card => card.classList.remove('d-none'));
      }
    }

    // Lunch Veg/Non-Veg Toggle
    document.getElementById('lunchVegBtn').addEventListener('click', function () {
      this.classList.add('active');
      document.getElementById('lunchNonVegBtn').classList.remove('active');
      toggleVegNonVeg(document.getElementById('lunch-section'), true);
    });

    document.getElementById('lunchNonVegBtn').addEventListener('click', function () {
      this.classList.add('active');
      document.getElementById('lunchVegBtn').classList.remove('active');
      toggleVegNonVeg(document.getElementById('lunch-section'), false);
    });


    // Dinner Veg/Non-Veg Toggle
    document.getElementById('dinnerVegBtn').addEventListener('click', function () {
      this.classList.add('active');
      document.getElementById('dinnerNonVegBtn').classList.remove('active');
      toggleVegNonVeg(document.getElementById('dinner-section'), true);
    });

    document.getElementById('dinnerNonVegBtn').addEventListener('click', function () {
      this.classList.add('active');
      document.getElementById('dinnerVegBtn').classList.remove('active');
      toggleVegNonVeg(document.getElementById('dinner-section'), false);
    });


    // Monthly Menu Veg/Non-Veg Toggle
    document.getElementById('monthlyVegBtn').addEventListener('click', function () {
      this.classList.add('active');
      document.getElementById('monthlyNonVegBtn').classList.remove('active');
      document.getElementById('monthlyVegTable').classList.remove('d-none');
      document.getElementById('monthlyNonVegTable').classList.add('d-none');
    });

    document.getElementById('monthlyNonVegBtn').addEventListener('click', function () {
      this.classList.add('active');
      document.getElementById('monthlyVegBtn').classList.remove('active');
      document.getElementById('monthlyVegTable').classList.add('d-none');
      document.getElementById('monthlyNonVegTable').classList.remove('d-none');
    });
