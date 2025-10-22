// Ambil elemen
const modal = document.getElementById('programModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeBtn = document.querySelector('.close');
const donasiBtn = document.getElementById('donasiNow');

document.querySelectorAll('.btn-detail').forEach(btn => {
  btn.addEventListener('click', e => {
    const card = e.target.closest('.program-card');
    const title = card.dataset.title;
    const desc = card.dataset.desc;

    modalTitle.textContent = title;
    modalDesc.textContent = desc;

    modal.style.display = 'flex';
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', e => {
  if (e.target === modal) modal.style.display = 'none';
});

donasiBtn.addEventListener('click', () => {
  window.location.href = "donasi.html"; 
});

document.querySelectorAll('.btn-donasi').forEach(btn => {
  btn.addEventListener('click', () => {
    window.location.href = "donasi.html";
  });
});
