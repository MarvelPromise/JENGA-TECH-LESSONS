const myForm = document.getElementById('registration-form');
const resultDiv = document.getElementById('welcome-message');

myForm.addEventListener('submit', function(event){
    event.preventDefault();

    const userName= document.getElementById('student-name').value;
    const selectedCourse = document.getElementById('course').value.toUpperCase();

    resultDiv.innerHTML = `
    <div style = margin-top:25px; padding: 20px; background-color: #d4edda; color: #155724; border-radius: 15px;>
    <h2> Success &#128522; </h2>
    <p> Hello, Welcome <strong>${userName}</strong>! You have successfully enrolled in the <strong>${selectedCourse}</strong> track</p>
    </div>
    `;

    myForm.reset();
})