// Validar Login

const formLogin = document.getElementById('form-login');

if (formLogin) {
    formLogin.addEventListener('submit', function(event) {
        event.preventDefault();

        const emailDigitado = document.getElementById('email-login').value;
        const senhaDigitada = document.getElementById('senha-login').value;

        const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioCadastrado'));

        if (usuarioSalvo) {
            if (usuarioSalvo.email === emailDigitado && usuarioSalvo.senha === senhaDigitada) {
                alert('Login efetuado com sucesso!');
                window.location.href = "../html/index.html"; 
            } else {
                alert('E-mail ou senha incorretos. Tente novamente.');
            }
        } else {
            alert('Nenhum cadastro encontrado. Por favor, faça o cadastro primeiro!');
            window.location.href = "../html/cadastro.html";
        }
    });
}

// 3. Recuperar Senha

const formRecuperar = document.getElementById('form-recuperar');

if (formRecuperar) {
    formRecuperar.addEventListener('submit', function(event) {
        event.preventDefault();

        const emailDigitado = document.getElementById('email-recuperar').value;
        const novaSenha = document.getElementById('nova-senha').value;

        const usuarioSalvo = JSON.parse(localStorage.getItem('usuarioCadastrado'));

        if (!usuarioSalvo) {
            alert('Nenhum utilizador encontrado no sistema.');
            return;
        }

        if (usuarioSalvo.email === emailDigitado) {
            usuarioSalvo.senha = novaSenha;
            localStorage.setItem('usuarioCadastrado', JSON.stringify(usuarioSalvo));

            alert('Senha alterada com sucesso! Podes fazer o login agora.');
            window.location.href = "../html/perfil.html";
        } else {
            alert('Este e-mail não está associado a nenhuma conta.');
        }
    });
}

// Cadastro

const formCadastro = document.getElementById('form-cadastro');

if (formCadastro) {
    formCadastro.addEventListener('submit', function(event) {
        event.preventDefault();

        const nome = document.getElementById('nome-cadastro').value;
        const email = document.getElementById('email-cadastro').value;
        const senha = document.getElementById('senha-cadastro').value;
        const confirmarSenha = document.getElementById('confirmar-senha').value;

        if (senha !== confirmarSenha) {
            alert('As senhas não coincidem! Por favor, digite novamente.');
            return;
        }

        const novoUsuario = {
            nome: nome,
            email: email,
            senha: senha
        };

        localStorage.setItem('usuarioCadastrado', JSON.stringify(novoUsuario));

        alert('Cadastro realizado com sucesso! Bem-vindo(a), ' + nome + '!');
        window.location.href = "../html/perfil.html";
    });
}