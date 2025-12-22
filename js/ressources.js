document.addEventListener("DOMContentLoaded", () => {
    const btnTop = document.getElementById("btn-top");
    const btnBottom = document.getElementById("btn-bottom");

    btnTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    btnBottom.addEventListener("click", () => {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth"
        });
    });
});
