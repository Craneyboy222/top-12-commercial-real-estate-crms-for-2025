/* JavaScript */

// Initialize Google Analytics
(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
  m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,'script','https://www.google-analytics.com/analytics.js','ga');

ga('create', 'UA-XXXXX-Y', 'auto');
ga('send', 'pageview');

// JWT Authentication Handling
function login(username, password) {
    fetch('/api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.token) {
            localStorage.setItem('token', data.token);
            console.log('Login successful');
        } else {
            console.error('Login failed');
        }
    })
    .catch(error => console.error('Error:', error));
}

function logout() {
    localStorage.removeItem('token');
    console.log('Logged out');
}

function fetchCRMs() {
    fetch('/api/crms')
        .then(response => response.json())
        .then(data => {
            console.log('CRMs:', data);
        })
        .catch(error => console.error('Error fetching CRMs:', error));
}