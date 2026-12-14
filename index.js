const backToTopButton = document.querySelector('.back-to-top')

window.addEventListener('scroll', () => {
  backToTopButton.classList.toggle('back-to-top--visible', window.scrollY > 700)
})
