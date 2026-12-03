
// Select all FAQ question buttons
const faqQuestions = document.querySelectorAll(".faq-question");

// Add a click event to each question
faqQuestions.forEach(function(question) {

    question.addEventListener("click", function() {

        // Find the parent FAQ item
        const faqItem = question.parentElement;

        // Open or close the answer
        faqItem.classList.toggle("active");

    });

});
