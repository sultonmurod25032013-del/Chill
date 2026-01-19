// Search filter
const input = document.querySelector('.search-box input');
const cards = document.querySelectorAll('.popular-card');

input.addEventListener('input', () => {
  const value = input.value.toLowerCase();
  cards.forEach(card => {
    const text = card.querySelector('p').innerText.toLowerCase();
    card.style.display = text.includes(value) ? 'block' : 'none';
  });
});

// Bottom nav active
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// Notification click
const dot = document.querySelector('.dot');
document.querySelector('.bell').addEventListener('click', () => {
  if (dot) dot.style.display = 'none';
});
