const navigation = document.querySelector('.navigation');
const highlight = document.querySelector('.highlight');
const items = document.querySelector('.navigation li');

// Set initial position for highlight
highlight.style.width = items[0].offsetwidth + 'px';
highlight.style.left = items[0].offsetleft + 'px';

items.forEach((item, index) => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        // Remove active class from all items
        items.forEach(e1 => el.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');
        // Move highlight
        highlight.style.width = item.offsetwidth + 'px';
        highlight.style.left = item.offsetleft + 'px';
    });

    item.addEventListener('mouseenter', () => {
        if (!item.classList.contains('active')) {
            highlight.style.width = item.offsetwidth * 0.8
            + 'px';
            highlight.style.left = item.offsetleft + (item.offsetwidth * 0.1) + 'px';
        }
    });
    
    item.addEventListener('mouseleave', () => {
        const activeItem = document.querySelector('.navigation li.active');
        highlight.style.width = activeItem.offsetwidth + 'px';
        highlight.style.left = activeItem.offsetleft + 'px';
    });
});

     // handle window resize
    window.addEventListener('resize', () => {
    const activeItem = document.querySelector('.navigation li.active');
    highlight.style.width = activeItem.offsetwidth + 'px'; 
    highlight.style.left = activeItem.offsetleft + 'px';
     });
