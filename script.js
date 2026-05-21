const projects = [
    {
        city: "Rostov-on-Don\nLCD admiral",
        area: "81 m²",
        time: "3.5 months",
        cost: "Upon request",
        image: "./assets/img_atr1.png"
    },
    {
        city: "Sochi\nThieves",
        area: "105 m²",
        time: "4 months",
        cost: "Upon request",
        image: "./assets/img_atr2.png"
    },
    {
        city: "Rostov-on-Don\nPatriotic",
        area: "93 m²",
        time: "3 months",
        cost: "Upon request",
        image: "./assets/img_atr3.png"
    }
];

let currentIndex = 0;

// DOM items
const cityVal = document.getElementById('val-city');
const areaVal = document.getElementById('val-area');
const timeVal = document.getElementById('val-time');
const costVal = document.getElementById('val-cost');
const imgDisplay = document.getElementById('project-img-display');

const dots = document.querySelectorAll('#slider-dots .dot');
const tabs = document.querySelectorAll('#project-tabs .tab-item');

function updateSlider(index) {
    currentIndex = index;

    // Update data
    cityVal.innerHTML = projects[currentIndex].city.replace('\n', '<br>');
    areaVal.textContent = projects[currentIndex].area;
    timeVal.textContent = projects[currentIndex].time;
    costVal.textContent = projects[currentIndex].cost;

    // FIX IMAGE
    imgDisplay.src = projects[currentIndex].image;

    // Update dots
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
    });

    // Update tabs
    tabs.forEach((tab, idx) => {
        tab.classList.toggle('active', idx === currentIndex);
    });
}

// Arrow events
document.getElementById('prev-project').addEventListener('click', () => {
    let index = currentIndex - 1;
    if(index < 0) index = projects.length - 1;
    updateSlider(index);
});

document.getElementById('next-project').addEventListener('click', () => {
    let index = currentIndex + 1;
    if(index >= projects.length) index = 0;
    updateSlider(index);
});

// Dots events
dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => updateSlider(idx));
});

// Tabs events
tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => updateSlider(idx));
});

// Active Fantasies Item toggler
const fantasyStyles = document.querySelectorAll('.style-item');
fantasyStyles.forEach(style => {
    style.addEventListener('click', () => {
        fantasyStyles.forEach(s => s.classList.remove('active'));
        style.classList.add('active');
    });
});