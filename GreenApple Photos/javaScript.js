<script>
const counters = document.querySelectorAll('.txt-bold');

const speed = 200;

const runCounter = (counter) => {
    const text = counter.innerText;

    // number extract करतो (safe way)
    const target = parseInt(text.replace(/[^0-9]/g, ''));

    let count = 0;

    const updateCount = () => {
        const increment = target / speed;

        if (count < target) {
            count += increment;

            // फक्त number change करतो, बाकी format same ठेवतो
            counter.innerText = Math.ceil(count) + '+';
            
            setTimeout(updateCount, 10);
        } else {
            counter.innerText = target + '+';
        }
    };

    updateCount();
};

// Scroll trigger
let started = false;

window.addEventListener('scroll', () => {
    const section = document.querySelector('.insideFourthSectionDiv2');
    const sectionTop = section.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight && !started) {
        counters.forEach(counter => runCounter(counter));
        started = true;
    }
});
</script>