
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(question) {
    question.addEventListener("click", function() {
        const faqItem = question.closest(".faq-item");
        const isOpen = faqItem.classList.contains("active");

        faqQuestions.forEach(function(otherQuestion) {
            otherQuestion.setAttribute("aria-expanded", "false");
            otherQuestion.closest(".faq-item").classList.remove("active");
        });

        if (!isOpen) {
            faqItem.classList.add("active");
            question.setAttribute("aria-expanded", "true");
        }
    });
});
