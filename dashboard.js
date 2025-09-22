// Load bids from localStorage and display
function loadBids() {
  const bids = JSON.parse(localStorage.getItem('bids')) || [];
  const tbody = document.querySelector('#bids-table tbody');
  const noBidsMsg = document.querySelector('.no-bids');
  tbody.innerHTML = '';

  if (bids.length === 0) {
    noBidsMsg.style.display = 'block';
    document.getElementById('clear-bids-btn').style.display = 'none';
    return;
  } else {
    noBidsMsg.style.display = 'none';
    document.getElementById('clear-bids-btn').style.display = 'block';
  }

  bids.forEach((bid, index) => {
    const tr = document.createElement('tr');

    const tdTitle = document.createElement('td');
    tdTitle.textContent = bid.title;
    tr.appendChild(tdTitle);

    const tdAmount = document.createElement('td');
    tdAmount.textContent = bid.bidAmount;
    tr.appendChild(tdAmount);

    const tdDate = document.createElement('td');
    const date = new Date(bid.bidDate);
    tdDate.textContent = date.toLocaleString();
    tr.appendChild(tdDate);

    // Action cell with Cancel button
    const tdAction = document.createElement('td');
    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'Cancel';
    cancelBtn.className = 'btn-cancel';
    cancelBtn.addEventListener('click', () => {
      cancelBid(index);
    });
    tdAction.appendChild(cancelBtn);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });
}


function cancelBid(index) {
  const bids = JSON.parse(localStorage.getItem('bids')) || [];
  if (index >= 0 && index < bids.length) {
    if (confirm(`Are you sure you want to cancel your bid on "${bids[index].title}"?`)) {
      bids.splice(index, 1);
      localStorage.setItem('bids', JSON.stringify(bids));
      loadBids();
    }
  }
}


document.getElementById('clear-bids-btn').addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all your bids?')) {
    localStorage.removeItem('bids');
    loadBids();
  }
});

// Initial load
loadBids();