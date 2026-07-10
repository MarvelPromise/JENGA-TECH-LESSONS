window.addEventListener('load', function(){

const form = document.getElementById("form");
const submitButton = document.getElementById("submit-btn");
const radioButtons = document.querySelectorAll('input[name="path"]');
const otherReasonsInput = document.getElementById("otherReasons");
const stars = document.querySelectorAll("#userExperienceCheck .bi");
const ratingInput = document.getElementById("ratingInput");
const modal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModalBtn");
const popupUsername = document. getElementById("popupUserName");


radioButtons.forEach(function(radio) {
    radio.addEventListener('change', function(event){

        if (event.target.id === 'other-path'){ 
            otherReasonsInput.style.display = "inline-block";
        }
        else{
            otherReasonsInput.style.display = "none";
        };
    });
});

stars.forEach(function(starClicked) {
    starClicked.addEventListener('click', function(){
        const currentRating = parseInt(starClicked.getAttribute('data-index'));
        ratingInput.value = currentRating;

        stars.forEach(function(star){
            let starIndex = parseInt(star.getAttribute('data-index'));

            if (starIndex <= currentRating){
                star.classList.add('bi-star-fill', 'gold-star');
                star.classList.remove('bi-star');
            }
            else{
                star.classList.remove('bi-star-fill', 'gold-star');
                star.classList.add('bi-star');
            }
        })
    })
})

function successMessage(){

}
form.addEventListener("submit", function(event){
    event.preventDefault();
    
    
    const username = form.querySelector("#Name").value;
    popupUsername.textContent = username
    modal.style.display = 'flex';
});

closeModal.addEventListener("click", function(e){
    modal.style.display = 'none';
});
window.addEventListener("click", function(e){
    if (e.target === modal){
        modal.style.display =" none";
    }
});

});