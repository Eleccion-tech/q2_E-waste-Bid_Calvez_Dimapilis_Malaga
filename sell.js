document.addEventListener('DOMContentLoaded', () => {
  const sellForm = document.getElementById('sell-form');
  const successMessage = document.getElementById('success-message');

  sellForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('item-title').value.trim();
    const description = document.getElementById('item-description').value.trim();
    const category = document.getElementById('item-category').value;
    const amount = parseFloat(document.getElementById('item-amount').value);
    const imageInput = document.getElementById('item-image');

    if (!title || !description || !category || isNaN(amount) || amount <= 0 || imageInput.files.length === 0) {
      alert('Please fill in all fields correctly.');
      return;
    }

    const file = imageInput.files[0];
    const reader = new FileReader();

    reader.onload = function(event) {
      const imageDataUrl = event.target.result;

      // Retrieve existing items or initialize empty array
      const items = JSON.parse(localStorage.getItem('itemsForSale')) || [];

      // Add new item
      items.push({
        id: Date.now().toString(),
        title,
        description,
        category,
        amount: amount.toFixed(2),
        image: imageDataUrl,
        dateAdded: new Date().toISOString()
      });

      // Save back to localStorage
      localStorage.setItem('itemsForSale', JSON.stringify(items));

      // Reset form and show success message
      sellForm.reset();
      successMessage.style.display = 'block';

      // Hide message after 3 seconds
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 3000);
    };

    reader.readAsDataURL(file);
  });
});