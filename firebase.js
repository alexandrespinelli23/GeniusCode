import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    setPersistence, 
    browserLocalPersistence 
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { 
    getDatabase, 
    ref, 
    set
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";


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


function registrarUsuario(email, senha) {
    createUserWithEmailAndPassword(auth, email, senha)
        .then((userCredential) => {
            console.log("Usuário cadastrado com sucesso!", userCredential.user);
            const user = userCredential.user;

            const newUserData = {
                email: email,
                senha: senha, 
                cadastroCompleto: new Date().toISOString()
            };
            
            const userRef = ref(database, `GeniusCode/Armazenamento/${user.uid}`); 
            
            set(userRef, newUserData)
                .then(() => {
                    console.log("Dados do usuário salvos no Realtime Database!");
                    alert("Cadastro e dados salvos com sucesso!");
                    
                    window.location.href = "chat.html"; 
                })
                .catch((dbError) => {
                    console.error("Erro ao salvar dados no Database:", dbError);
                    alert("Erro! Conta criada, mas dados não salvos no DB.");
                });
            
        })
        .catch((error) => {
            const errorCode = error.code;
            let message = "Erro desconhecido ao cadastrar.";

            if (errorCode === 'auth/weak-password') {
                message = "A senha deve ter no mínimo 6 caracteres.";
            } else if (errorCode === 'auth/email-already-in-use') {
                message = "Este email já está cadastrado.";
            } else if (errorCode === 'auth/invalid-email') {
                message = "O formato do email é inválido.";
            }
            alert(`Erro no Cadastro: ${message}`);
            console.error("Erro no cadastro:", errorCode, error.message);
        });
}

function fazerLogin(email, senha) {
    setPersistence(auth, browserLocalPersistence) 
        .then(() => {
            return signInWithEmailAndPassword(auth, email, senha);
        })
        .then((userCredential) => {
            console.log("Login efetuado com sucesso!", userCredential.user);
            alert("Login bem-sucedido! Bem-vindo(a).");
            
            window.location.href = "chat.html"; 
        })
        .catch((error) => {
            const errorCode = error.code;
            let message = "Erro desconhecido ao fazer login.";
            
            if (errorCode === 'auth/user-not-found' || errorCode === 'auth/wrong-password') {
                message = "Email ou senha inválidos. Tente novamente.";
            }
            alert(`Erro no Login: ${message}`);
            console.error("Erro no login:", errorCode, error.message);
        });
}


const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const emailInput = document.getElementById('email').value;
        const passwordInput = document.getElementById('password').value;
        const confirmInput = document.getElementById('confirm').value;

        if (passwordInput !== confirmInput) {
            alert("As senhas não coincidem!");
            return;
        }

        registrarUsuario(emailInput, passwordInput);
    });
}


const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const emailInput = document.getElementById('email').value;
        const passwordInput = document.getElementById('password').value;
        
        fazerLogin(emailInput, passwordInput);
    });
}