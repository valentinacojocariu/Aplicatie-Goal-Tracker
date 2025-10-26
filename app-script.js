document.addEventListener('DOMContentLoaded', () => {
    
    const goalForm = document.getElementById('goal-form');
    const goalInput = document.getElementById('goal-input');
    const goalsList = document.getElementById('goals-list');

    function addGoal(goalText) {
        const listItem = document.createElement('li');
        listItem.className = 'goal-item';
        
        listItem.innerHTML = `
            <span>${goalText}</span>
            <button class="delete-btn">Șterge</button>
        `;

        listItem.querySelector('span').addEventListener('click', () => {
            listItem.classList.toggle('completed');
        });

        listItem.querySelector('.delete-btn').addEventListener('click', () => {
            goalsList.removeChild(listItem);
        });

        goalsList.appendChild(listItem);
    }

    goalForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const newGoal = goalInput.value.trim();
        
        if (newGoal !== "") {
            addGoal(newGoal);
            goalInput.value = ''; 
        }
    });

    addGoal("Proiect Baze de Date SQL - Finalizare");
    addGoal("Prezentare pentru Proiectul Semestrial");
    addGoal("Exerciții Java (Curs OOP)");

});