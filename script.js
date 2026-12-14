const portrait = document.querySelector('.orbit img');
portrait.onload = () => { portrait.hidden = false; };
portrait.src = 'assets/profile.png';

// Show the download only when the response starts with a PDF signature.
async function checkResume() {
  const link = document.querySelector('#resume');
  try {
    const response = await fetch(link.href);
    if (!response.ok) return;
    const file = await response.blob();
    if (await file.slice(0, 5).text() === '%PDF-') link.hidden = false;
  } catch {
    // The site also works without a public résumé.
  }
}
checkResume();
