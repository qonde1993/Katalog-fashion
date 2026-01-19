const humberger = document.querySelector('.ri-menu-3-line');
const menu = document.querySelector('.menu');

humberger.addEventListener('click', () => {
    menu.classList.toggle('menu-active');
});

window.onscroll = () => {
    menu.classList.remove('menu-active');
};

const btnfilter = document.querySelectorAll('.produk-box ul li');
const imgfilter = document.querySelectorAll('.produk-list img');

btnfilter.forEach((data) =>{
    data.onclick = () =>{
        btnfilter.forEach((data) => {
            data.className = "";
        });
        data.className = "active";

        // filter image
        const btntext = data.textContent;
        imgfilter.forEach((img) => {
            img.style.display = "none";
            if (img.getAttribute('data-filter') == btntext.toLowerCase() || btntext.toLowerCase() == "all produk") {
                img.style.display = "block";
            }
        });
    };
});