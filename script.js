let logs = JSON.parse(localStorage.getItem('fitData_Jabir')) || [];

const ctx = document.getElementById('fitnessChart').getContext('2d');
let fitChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: logs.map(l => l.name),
        datasets: [{
            label: 'Calories Burned',
            data: logs.map(l => l.cal),
            borderColor: '#00ff88',
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(0, 255, 136, 0.1)'
        }]
    },
    options: {
        plugins: { legend: { labels: { color: '#fff' } } },
        scales: {
            y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.1)' } },
            x: { ticks: { color: '#fff' }, grid: { display: false } }
        }
    }
});

document.getElementById('fitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('actName').value;
    const cal = parseInt(document.getElementById('actCal').value);
    logs.push({ id: Date.now(), name, cal });
    updateApp();
    e.target.reset();
});

window.removeActivity = (id) => {
    logs = logs.filter(l => l.id !== id);
    updateApp();
};

function updateApp() {
    localStorage.setItem('fitData_Jabir', JSON.stringify(logs));
    const listDiv = document.getElementById('activityList');
    listDiv.innerHTML = logs.map(item => `
        <div class="item">
            <span><strong>${item.name}</strong>: ${item.cal} kcal</span>
            <button class="del-btn" onclick="removeActivity(${item.id})">Delete</button>
        </div>
    `).join('');
    fitChart.data.labels = logs.map(l => l.name);
    fitChart.data.datasets[0].data = logs.map(l => l.cal);
    fitChart.update();
}
updateApp();