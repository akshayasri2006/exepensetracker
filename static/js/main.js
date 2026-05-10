document.addEventListener('DOMContentLoaded', () => {
    // Theme toggling
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        const currentTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);

        themeToggleBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            let newTheme = theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
            
            // Re-render chart to update text colors if it exists
            if (window.myChart) {
                updateChartColors(newTheme);
            }
        });
    }

    // Chart.js Initialization
    if (document.getElementById('categoryChart') && window.chartData) {
        const ctx = document.getElementById('categoryChart').getContext('2d');
        const theme = document.documentElement.getAttribute('data-theme') || 'light';
        const textColor = theme === 'dark' ? '#f9fafb' : '#4b5563';

        window.myChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: window.chartData.labels,
                datasets: [{
                    data: window.chartData.data,
                    backgroundColor: [
                        '#4f46e5', '#10b981', '#f59e0b', '#ef4444', 
                        '#8b5cf6', '#06b6d4', '#f43f5e', '#64748b'
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: textColor,
                            font: { family: "'Inter', sans-serif" }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
});

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-toggle i');
    if (icon) {
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}

function updateChartColors(theme) {
    if (!window.myChart) return;
    const textColor = theme === 'dark' ? '#f9fafb' : '#4b5563';
    window.myChart.options.plugins.legend.labels.color = textColor;
    window.myChart.update();
}

// Table search filter
function filterTable() {
    let input = document.getElementById("searchInput");
    if (!input) return;
    
    let filter = input.value.toUpperCase();
    let table = document.getElementById("dataTable");
    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) { // Skip header row
        let match = false;
        let tds = tr[i].getElementsByTagName("td");
        for (let j = 0; j < tds.length; j++) {
            if (tds[j]) {
                let txtValue = tds[j].textContent || tds[j].innerText;
                if (txtValue.toUpperCase().indexOf(filter) > -1) {
                    match = true;
                    break;
                }
            }
        }
        if (match) {
            tr[i].style.display = "";
        } else {
            tr[i].style.display = "none";
        }
    }
}

// PDF Export function
function exportToPDF() {
    const element = document.getElementById('export-content');
    if (!element) return;
    
    // Temporarily adjust styles for better PDF output if needed
    const opt = {
        margin:       1,
        filename:     'expense-report.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
}
