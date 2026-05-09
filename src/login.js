const usuarios = [
    {
        nome: 'Carlos',
        login: 'carlos.henrique',
        senha: '123456'
    },
    {
        nome: 'Rodrigo',
        login: 'rodrigo.alberto',
        senha: 'abc123'
    },
    {
        nome: 'João',
        login: 'joão.roberto',
        senha: 'senha123'
    },
]

export function realizarLogin(login, senha) {
    // Laço
    for (let usuario of usuarios)  {
        if (usuario.login == login && usuario.senha == senha) {
            return 'Logado com sucesso.'
        }
    }

    return 'Usuário não encontrado.'
}




