document.addEventListener('DOMContentLoaded', function () {
  // --- Bidding logic: Save bid to localStorage for dashboard ---
  const bidModal = document.getElementById('bid-modal');
  const bidForm = document.querySelector('.bid-form');
  let currentBidItem = null;

  // Open modal when Place Bid is clicked
  document.querySelectorAll('.place-bid').forEach(btn => {
    btn.addEventListener('click', function () {
      const itemCard = this.closest('.item-card');
      currentBidItem = {
        title: itemCard.querySelector('.item-title').textContent,
        // Optionally add more item info here
      };
      bidModal.classList.add('active');
    });
  });

  // Close modal
  document.querySelector('.close-modal').addEventListener('click', function () {
    bidModal.classList.remove('active');
  });

  // Save bid on submit
  bidForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const bidAmount = document.getElementById('bid-amount').value;
    if (!currentBidItem) return;
    const bids = JSON.parse(localStorage.getItem('bids') || '[]');
    bids.push({
      title: currentBidItem.title,
      bidAmount,
      bidDate: new Date().toISOString()
    });
    localStorage.setItem('bids', JSON.stringify(bids));
    bidModal.classList.remove('active');
    bidForm.reset();
    alert('Your bid has been placed and will appear in your dashboard!');
  });
  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  mobileMenuBtn.addEventListener('click', function () {
    navLinks.classList.toggle('active');
  });

  // Filter items
  const filterButtons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.item-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');

      const filter = this.getAttribute('data-filter');

      items.forEach((item) => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});