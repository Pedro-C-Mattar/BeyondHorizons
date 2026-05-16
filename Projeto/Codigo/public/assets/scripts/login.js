
const LOGIN_URL = 'login.html';
let RETURN_URL = 'perfil.html';
const API_URL = 'http://localhost:3000/usuarios';

var db_usuarios = [];

var usuarioCorrente = {};

function initLoginApp() {
    const href = window.location.href;
    const isLoginPage = href.includes('login.html') || href.endsWith('/') || href.includes('index.html');

    if (!isLoginPage) {
        localStorage.setItem('returnURL', href);
        RETURN_URL = href;

        const usuarioCorrenteJSON = localStorage.getItem('usuarioCorrente');
        if (usuarioCorrenteJSON) {
            usuarioCorrente = JSON.parse(usuarioCorrenteJSON);
        } else {
            window.location.href = LOGIN_URL;
            return;
        }

        document.addEventListener('DOMContentLoaded', function () {
            showUserInfo('userInfo');
        });
    } else {
        let returnURL = localStorage.getItem('returnURL');
        RETURN_URL = returnURL || RETURN_URL;

        carregarUsuarios(() => {
            console.log('Usuários carregados...');
        });
    }
}


function carregarUsuarios(callback) {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            db_usuarios = data;
            callback()
        })
        .catch(error => {
            console.error('Erro ao ler usuários via API JSONServer:', error);
            // fallback: keep db_usuarios empty
        });
}


function loginUser(login, senha) {
    // support being called as an event handler
    if (typeof login === 'object' && login !== null && 'preventDefault' in login) {
        login.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        login = username;
        senha = password;
    }

    for (var i = 0; i < db_usuarios.length; i++) {
        var usuario = db_usuarios[i];
        if (String(login) === String(usuario.login) && String(senha) === String(usuario.senha)) {
            usuarioCorrente.id = usuario.id;
            usuarioCorrente.login = usuario.login;
            usuarioCorrente.email = usuario.email;
            usuarioCorrente.nome = usuario.nome;

            localStorage.setItem('usuarioCorrente', JSON.stringify(usuarioCorrente));

            updateHeaderLoginLink();
            return usuario;
        }
    }
    return false;
}


function logoutUser() {
    localStorage.removeItem('usuarioCorrente');
    usuarioCorrente = {};
    if (typeof updateHeaderLoginLink === 'function') updateHeaderLoginLink();
    // after logout go to home
    window.location.href = 'index.html';
}

function addUser(nome, login, senha, email) {
    let usuario = { "login": login, "senha": senha, "nome": nome, "email": email };

    return fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(usuario),
    })
        .then(response => {
            if (!response.ok) throw new Error('Erro ao inserir usuário');
            return response.json();
        })
        .then(data => {
            db_usuarios.push(data);
            return data;
        });
}

function showUserInfo(element) {
    var elemUser = document.getElementById(element);
    if (elemUser && usuarioCorrente && usuarioCorrente.nome) {
        elemUser.innerHTML = `${usuarioCorrente.nome} (<a class="btEditU" href="perfil.html?id=${usuarioCorrente.id}">${usuarioCorrente.login}</a>) <a class="btEditU" href="#" onclick="logoutUser()">Sair</a>`;
    }
}

function updateHeaderLoginLink() {
    const anchors = document.querySelectorAll('#semBorda');
    const usuarioJSON = localStorage.getItem('usuarioCorrente');
    if (usuarioJSON) {
        const u = JSON.parse(usuarioJSON);
        anchors.forEach(a => {
            a.href = `perfil.html?id=${u.id}`;
            a.innerHTML = `<span class="menuHover">Perfil</span>`;
        });
    } else {
        anchors.forEach(a => {
            a.href = 'login.html';
            a.innerHTML = `<span class="menuHover">Login</span>`;
        });
    }
}


initLoginApp();
// Ensure header link reflects current session on load
updateHeaderLoginLink();