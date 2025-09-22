const form = document.getElementById('healthForm');
const recordsList = document.getElementById('recordsList');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const gender = document.getElementById('gender').value;
    const health = document.getElementById('health').value;

    const record = `${name} | Age: ${age} | Gender: ${gender} | Health: ${health}`;

    const li = document.createElement('li');
    li.textContent = record;
    recordsList.appendChild(li);

    form.reset();
});
