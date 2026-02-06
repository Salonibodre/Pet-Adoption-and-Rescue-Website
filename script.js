document.querySelectorAll('.adopt-btn').forEach(button => {
    button.addEventListener('click', () => {
        alert('Thank you for your interest in adopting a pet!');
    });
});

document.querySelectorAll(".faq-item").forEach(item => {
    item.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});
