import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyA-szCFKLpti_HIq3w3bgOaw3ZbiiNbBPY",
    authDomain: "geniuscode-56f14.firebaseapp.com",
    databaseURL: "https://geniuscode-56f14-default-rtdb.firebaseio.com",
    projectId: "geniuscode-56f14",
    storageBucket: "geniuscode-56f14.firebasestorage.app",
    messagingSenderId: "580067275858",
    appId: "1:580067275858:web:23e2bdc90c8aadd6be5b8b",
    measurementId: "G-ZVM3M88LFS"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app); 
const database = getDatabase(app); 


document.addEventListener('DOMContentLoaded', () => {
    
    document.body.style.display = 'none'; 
    
    setTimeout(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                console.log("Sessão Firebase encontrada. Permanece no chat.");
                
                document.getElementById('sidebarUserName').textContent = user.displayName || 'Usuário'; 
                document.getElementById('sidebarUserEmail').textContent = user.email || 'email@example.com'; 

                document.body.style.display = 'block';
                
                if (typeof setupChatListeners === 'function') {
                    setupChatListeners();
                }

            } else {
                console.log("Usuário deslogado. Redirecionando para login.");
                window.location.href = "login.html";
            }
        });
    }, 500); 
});


window.logout = function() {
    signOut(auth).then(() => {

        console.log("Logout bem-sucedido.");

        localStorage.clear(); 

        window.location.href = "login.html"; 
    }).catch((error) => {

        console.error("Erro ao fazer logout:", error);
        alert("Erro ao sair. Tente novamente.");
    });
}