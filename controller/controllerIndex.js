const Produto = require('../model/nao_relacional/Produtos')

exports.get_tela_principal = async function(req, res) {
    try {
        const produtos = await Produto.find()
            .limit(8)
            .lean()

        const contexto = {
            titulo_pagina: 'Loja Virtual',
            produtos: produtos
        }

        contexto.produtos_qt = produtos.length

        res.render('index', contexto)

    } catch (error) {
        console.error('Erro ao carregar produtos:', error)
        res.status(500).send('Erro ao carregar a página inicial')
    }
}

exports.post_tela_principal = async function(req, res) {
    try {
        const termo = req.body.termo

        const produtos = await Produto.find({
            nome: { $regex: termo, $options: 'i' }
        })
        .limit(8)
        .lean()

        const contexto = {
            titulo_pagina: 'Loja Virtual',
            produtos: produtos,
            pesquisa: termo
        }

        contexto.produtos_qt = produtos.length

        res.render('index', contexto)

    } catch (error) {
        console.error('Erro na pesquisa:', error)
        res.status(500).send('Erro ao pesquisar produtos')
    }
}


exports.sobre = async function(req, res) {
    const contexto = {
        titulo_pagina: 'Sobre a Loja'
    }
    res.render('sobre', contexto)
}