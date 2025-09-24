document.getElementById('btnProjects').addEventListener('click', function() {
  document.getElementById('projects').scrollIntoView({behavior:'smooth'});
});

document.querySelectorAll('.project-item').forEach(item => {
  item.addEventListener('click', () => {
    alert(item.dataset.detail);
  });
});
