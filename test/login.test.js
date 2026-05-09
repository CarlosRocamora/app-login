import { realizarLogin } from '../src/login.js'
import assert from 'node:assert'

describe('Testes do Módulo de Login', () => {
    describe('Testes da Função realizarLogin', () => {
        it('Deve retornar "Logado com sucesso." quando o usuário com login e senha fornecida for encontrado', () => {
            // Arrange
            const loginEsperado = 'carlos.henrique'
            const senhaEsperada = '123456'

            const mensagemEsperada = 'Logado com sucesso.'

            // Act
            const retornoDaFuncao = realizarLogin(loginEsperado, senhaEsperada)

            // Assert
            assert.equal(retornoDaFuncao, mensagemEsperada)
        })

        it('Deve retornar "Usuário não encontrado." quando o usuário com login e senha fornecida não for encontrado', () => {
            // Arrange
            const loginEsperado = 'usuario.invalido'
            const senhaEsperada = 'senha_invalida'

            const mensagemEsperada = 'Usuário não encontrado.'

            // Act
            const retornoDaFuncao = realizarLogin(loginEsperado, senhaEsperada)

            // Assert
            assert.equal(retornoDaFuncao, mensagemEsperada)
        })

        it('Deve retornar "Usuário não encontrado." quando o usuário com login válido e senha fornecida for inválida', () => {
            // Arrange
            const loginEsperado = 'carlos.henrique'
            const senhaEsperada = 'senha_invalida'

            const mensagemEsperada = 'Usuário não encontrado.'

            // Act
            const retornoDaFuncao = realizarLogin(loginEsperado, senhaEsperada)

            // Assert
            assert.equal(retornoDaFuncao, mensagemEsperada)
        })

    })
})