// Swap a video thumbnail for the YouTube player when clicked
document.querySelectorAll('a.video').forEach((link) => {
  link.addEventListener('click', (e) => {
    // Let modified clicks open YouTube in a new tab as usual
    if (e.ctrlKey || e.metaKey || e.shiftKey) return

    e.preventDefault()

    const frame = document.createElement('iframe')
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1`
    frame.title = link.dataset.title
    frame.allow = 'autoplay; encrypted-media; picture-in-picture'
    frame.allowFullscreen = true

    const box = document.createElement('div')
    box.className = 'media video'
    box.appendChild(frame)
    link.replaceWith(box)
  })
})

const backToTopButton = document.querySelector('.back-to-top')

window.addEventListener('scroll', () => {
  backToTopButton.classList.toggle('back-to-top--visible', window.scrollY > 700)
})
