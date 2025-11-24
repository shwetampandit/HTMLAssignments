// Chart animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    const charts = document.querySelectorAll('.chart-progress');
    
    const animateChart = (chart) => {
        const percent = chart.getAttribute('data-percent');
        const circumference = 2 * Math.PI * 45; // radius is 45
        const offset = circumference - (percent / 100) * circumference;
        chart.style.strokeDashoffset = offset;
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateChart(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    charts.forEach(chart => {
        observer.observe(chart);
    });
});


