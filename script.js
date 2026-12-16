const portrait = document.querySelector('.orbit img');
portrait.onload = () => { portrait.hidden = false; };
const folders = ['assets','assests'];
let attempt = 0;
portrait.onerror = () => { if (++attempt < 2) portrait.src = folders[attempt] + '/profile.png'; };
portrait.src = 'assets/profile.png';

// Show the download only when the response starts with a PDF signature.
async function checkResume() {
  const link = document.querySelector('#resume');
  for (const folder of folders) {
    for (const name of ['resume.pdf','Sajith_Shaik_Resume.pdf']) {
      const path = folder + '/' + name;
      try {
        const response = await fetch(path);
        if (!response.ok) continue;
        const file = await response.blob();
        if (await file.slice(0,5).text() !== '%PDF-') continue;
        link.href = path;
        link.hidden = false;
        return;
      } catch { /* Try the other filename. */ }
    }
  }
}
checkResume();

// Count each calendar month of employment once, including the current month.
function monthNumber(value) {
  const [year, month] = value.split('-').map(Number);
  return year * 12 + month - 1;
}
const jobs = document.querySelectorAll('.timeline article');
const months = new Set();
const today = new Date();
const current = today.getFullYear() * 12 + today.getMonth();
for (const job of jobs) {
  const end = job.dataset.end ? monthNumber(job.dataset.end) : current;
  for (let i = monthNumber(job.dataset.start); i <= end; i++) months.add(i);
}
document.querySelector('#total').textContent =
  Math.floor(months.size / 12) + '+ years across ' + jobs.length + ' companies';
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const item of entries) if (item.isIntersecting) {
      item.target.classList.add('arrived');
      observer.unobserve(item.target);
    }
  });
  jobs.forEach(job => observer.observe(job));
}


// ========================================
// CONTACT POPUP
// ========================================

function openContact() {
    const modal = document.getElementById("contactModal");

    if (modal && !modal.open) {
        modal.showModal();
    }
}

function closeContact() {
    const modal = document.getElementById("contactModal");

    if (modal && modal.open) {
        modal.close();
    }
}

// Close popup when clicking outside

document.getElementById("contactModal")
    ?.addEventListener("click", function (event) {
        if (event.target === this) {
            const rect = this.getBoundingClientRect();

            if (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            ) {
                closeContact();
            }
        }
    });
