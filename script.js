document.addEventListener('DOMContentLoaded', () => {
  const applyForm = document.getElementById('job-form');
  if (applyForm) {
    applyForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Successfully registered!');
      applyForm.reset();
    });
    const params = new URLSearchParams(window.location.search);
    const job = params.get('job');
    if (job) {
      const positionSelect = document.getElementById('position');
      if (positionSelect) {
        positionSelect.value = job;
      }
    }
  }
});
