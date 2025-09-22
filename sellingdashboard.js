
function loadItems() {
  const items = JSON.parse(localStorage.getItem('itemsForSale')) || [];
  const tbody = document.querySelector('#items-table tbody');
  const noItemsMsg = document.querySelector('.no-items');
  tbody.innerHTML = '';

  if (items.length === 0) {
    noItemsMsg.style.display = 'block';
    document.getElementById('clear-items-btn').style.display = 'none';
    return;
  } else {
    noItemsMsg.style.display = 'none';
    document.getElementById('clear-items-btn').style.display = 'block';
  }

  items.forEach((item, index) => {
    const tr = document.createElement('tr');

    // Image cell
    const tdImage = document.createElement('td');
    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.title;
    img.className = 'item-image';
    tdImage.appendChild(img);
    tr.appendChild(tdImage);

    // Title cell
    const tdTitle = document.createElement('td');
    tdTitle.textContent = item.title;
    tr.appendChild(tdTitle);

    // Category cell
    const tdCategory = document.createElement('td');
    tdCategory.textContent = item.category;
    tr.appendChild(tdCategory);

    // Amount cell
    const tdAmount = document.createElement('td');
    tdAmount.textContent = item.amount;
    tr.appendChild(tdAmount);

    // Date added cell
    const tdDate = document.createElement('td');
    const date = new Date(item.dateAdded);
    tdDate.textContent = date.toLocaleString();
    tr.appendChild(tdDate);

    // Action cell with Remove button
    const tdAction = document.createElement('td');
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'btn-remove';
    removeBtn.addEventListener('click', () => {
      removeItem(index);
    });
    tdAction.appendChild(removeBtn);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });
}


function removeItem(index) {
  const items = JSON.parse(localStorage.getItem('itemsForSale')) || [];
  if (index >= 0 && index < items.length) {
    if (confirm(`Are you sure you want to remove "${items[index].title}" from your selling list?`)) {
      items.splice(index, 1);
      localStorage.setItem('itemsForSale', JSON.stringify(items));
      loadItems();
    }
  }
}


document.getElementById('clear-items-btn').addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all your selling items?')) {
    localStorage.removeItem('itemsForSale');
    loadItems();
  }
});

// Initial load
loadItems();