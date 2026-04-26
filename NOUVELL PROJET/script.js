// --- AUTHENTIFICATION LOGIQUE ---
let generatedCode = "";

function showLogin() {
    document.getElementById("registerBox").classList.remove("hidden");
    document.getElementById("loginBox").classList.add("hidden"); // Correction ici pour l'inversion
    // En réalité pour swapper :
    document.getElementById("registerBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

function showRegister() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("registerBox").classList.remove("hidden");
}

function register() {
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPass").value;
    if(pass.length < 6) return alert("Mot de passe trop court !");
    
    generatedCode = Math.floor(100000 + Math.random() * 900000);
    alert("CODE DE VÉRIFICATION (Simulation) : " + generatedCode);
    
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPass", pass);
    
    document.getElementById("registerBox").classList.add("hidden");
    document.getElementById("verifyBox").classList.remove("hidden");
}

function verifyCode() {
    let code = document.getElementById("codeInput").value;
    if(code == generatedCode) {
        alert("Compte validé ! Connectez-vous.");
        showLogin();
    } else {
        alert("Code incorrect !");
    }
}

function login() {
    let email = document.getElementById("logEmail").value;
    let pass = document.getElementById("logPass").value;
    let sEmail = localStorage.getItem("userEmail");
    let sPass = localStorage.getItem("userPass");

    if(email === sEmail && pass === sPass && email !== null) {
        alert("Connexion réussie !");
        document.getElementById("authBox").style.display = "none"; // Masque l'auth
        startAnimations(); // Lance les animations du site
    } else {
        alert("Identifiants incorrects !");
    }
}

// --- FONCTIONS DU SITE ---
function startAnimations() {
    // Stock Progress
    const stockProgress = document.getElementById('stock-progress');
    if(stockProgress) stockProgress.style.width = '85%';

    // Fade-in effect
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = { threshold: 0.2 };
    const appearOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, appearOptions);
    faders.forEach(fader => appearOnScroll.observe(fader));
}

// FAQ Toggle
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        item.classList.toggle('active');
    });
});

// WhatsApp Order
document.getElementById('orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value;
    const product = document.getElementById('clientProduct').value;
    const message = `Bonjour Excellence Business, je suis ${name}. Je souhaite commander : ${product}`;
    const url = `https://wa.me/243972105874?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
});

//animation des nitresv conteur client et bouteille 

let client =0;
let bouteilles=0;

let interval = setInterval(() => {
    if (client < 954 ) { 
        client +=5;
        document.getElementById("client").innerText=client;
}

if (bouteilles < 3020) {
     bouteilles += 10;
     document.getElementById("bouteilles").innerText = bouteilles;

}

if (clients >= 954 && bouteilles >= 3020 ) {
    clearInterval(interval);
 }
},50 );
