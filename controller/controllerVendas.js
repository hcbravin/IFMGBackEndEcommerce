const Produto = require('../model/nao_relacional/Produtos')
const { Usuario, Pedido, ItemPedido } = require('../model/relacional/modelo_relacional')

exports.detalhe_produto = async function(req, res) {
    try {
        const id = req.params.id

        const produto = await Produto.findById(id).lean()

        if (!produto) {
            return res.status(404).send('Produto não encontrado')
        }

        const contexto = {
            titulo_pagina: 'Detalhe do Produto',
            produto: produto
        }

        res.render('produtoDetalhe', contexto)

    } catch (error) {
        console.error('Erro ao consultar produto:', error)
        res.status(500).send('Erro ao carregar produto')
    }
}

exports.comprar_get = async function(req, res) {
    try {
        const id = req.params.id

        const produto = await Produto.findById(id).lean()

        if (!produto) {
            return res.status(404).send('Produto não encontrado')
        }

        const contexto = {
            titulo_pagina: 'Finalizar Compra',
            produto: produto
        }

        res.render('comprarProduto', contexto)

    } catch (error) {
        console.error('Erro ao preparar compra:', error)
        res.status(500).send('Erro ao preparar compra')
    }
}

exports.comprar_post = async function(req, res) {
    try {
        const produto_id = req.params.id
        const quantidade = Number(req.body.quantidade)

        const produto = await Produto.findById(produto_id)

        if (!produto || quantidade > produto.estoque) {
            return res.status(400).send('Produto indisponível')
        }

        // Usuário fictício (prova prática)
        const usuario = await Usuario.findOne()

        // Cria pedido
        const pedido = await Pedido.create({
            status: 'CONCLUIDO',
            usuario_id: usuario.id
        })

        // Cria item do pedido
        await ItemPedido.create({
            pedido_id: pedido.id,
            produto_id: produto._id.toString(),
            quantidade: quantidade,
            preco_unitario: produto.preco
        })

        // Atualiza estoque no MongoDB
        produto.estoque -= quantidade
        await produto.save()

        res.redirect('/vendas/confirmacao')

    } catch (error) {
        console.error('Erro ao efetivar compra:', error)
        res.status(500).send('Erro ao efetivar compra')
    }
}

exports.listar_pedidos = async function(req, res) {
    try {
        const pedidos = await Pedido.findAll({
            include: [
                {
                    model: Usuario,
                    attributes: ['nome', 'email']
                },
                {
                    model: ItemPedido
                }
            ],
            order: [['id', 'DESC']]
        })

        const contexto = {
            titulo_pagina: 'Pedidos Realizados',
            pedidos: pedidos
        }

        res.render('listaPedidos', contexto)

    } catch (error) {
        console.error('Erro ao listar pedidos:', error)
        res.status(500).send('Erro ao listar pedidos')
    }
}


exports.alterar_status = async function(req, res) {
    try {
        const id = req.params.id
        const status = req.params.status

        await Pedido.update(
            { status: status },
            { where: { id: id } }
        )

        res.redirect('/vendas/pedidos')

    } catch (error) {
        console.error('Erro ao alterar status:', error)
        res.status(500).send('Erro ao alterar status')
    }
}


/**
 * GET - Povoamento do banco
 */
exports.povoamento = async function(req, res) {
    try {

        // ===== USUÁRIOS (MySQL) =====
        const usuario1 = await Usuario.create({
            nome: 'Alice',
            email: 'alice@email.com',
            senha: '123'
        })

        const usuario2 = await Usuario.create({
            nome: 'Bruno',
            email: 'bruno@email.com',
            senha: '123'
        })

        // ===== PRODUTOS (MongoDB) =====
        const produto1 = await Produto.create({
            nome: 'Notebook',
            preco: 3500,
            estoque: 10,
            detalhes: {
                processador: 'Intel i7',
                memoria: '16GB',
                armazenamento: '512GB SSD'
            }
        })

        const produto2 = await Produto.create({
            nome: 'Mouse Gamer',
            preco: 150,
            estoque: 30,
            detalhes: {
                dpi: '16000',
                conexao: 'USB',
                rgb: true
            }
        })

        const produto3 = await Produto.create({
            nome: 'Teclado Mecânico',
            preco: 450,
            estoque: 20,
            detalhes: {
                switch: 'Blue',
                layout: 'ABNT2'
            }
        })

        // ===== PEDIDO (MySQL) =====
        const pedido1 = await Pedido.create({
            status: 'CONCLUIDO',
            usuario_id: usuario1.id
        })

        // ===== ITENS DO PEDIDO =====
        await ItemPedido.create({
            pedido_id: pedido1.id,
            produto_id: produto1._id.toString(),
            quantidade: 1,
            preco_unitario: produto1.preco
        })

        await ItemPedido.create({
            pedido_id: pedido1.id,
            produto_id: produto2._id.toString(),
            quantidade: 2,
            preco_unitario: produto2.preco
        })

        res.redirect('/')

    } catch (error) {
        console.error('Erro no povoamento:', error)
        res.status(500).send('Erro ao povoar o banco')
    }
}


exports.dashboard = async function(req, res) {
    try {

        // Total de produtos
        const total_produtos = await Produto.countDocuments()

        // Produtos com estoque baixo
        const estoque_baixo = await Produto.find({
            estoque: { $lt: 5 }
        }).lean()

        // Produtos caros
        const produtos_caros = await Produto.find({
            preco: { $gt: 1000 }
        }).lean()

        // Pesquisa por nome (opcional)
        const termo = req.query.termo
        let resultado_pesquisa = []

        if (termo) {
            resultado_pesquisa = await Produto.find({
                nome: { $regex: termo, $options: 'i' }
            }).lean()
        }

        const contexto = {
            titulo_pagina: 'Dashboard de Produtos',
            total_produtos,
            estoque_baixo,
            produtos_caros,
            resultado_pesquisa,
            termo
        }

        res.render('dashboard', contexto)

    } catch (error) {
        console.error('Erro no dashboard:', error)
        res.status(500).send('Erro ao carregar dashboard')
    }
}

/**
 * GET - Gerenciamento de pedidos (tabela administrativa)
 */
exports.gerenciar_pedidos = async function(req, res) {
    try {
        const pedidos_db = await Pedido.findAll({
            include: [
                {
                    model: Usuario,
                    attributes: ['nome']
                },
                {
                    model: ItemPedido
                }
            ],
            order: [['criado_em', 'DESC']]
        })

        // Processamento para a tabela
        const pedidos = pedidos_db.map(pedido => {

            let valor_total = 0

            pedido.ItemPedidos.forEach(item => {
                valor_total += item.quantidade * item.preco_unitario
            })

            return {
                id: pedido.id,
                data_pedido: pedido.criado_em.toLocaleString('pt-BR'),
                ultima_atualizacao: pedido.atualizado_em.toLocaleString('pt-BR'),
                status: pedido.status,
                usuario: pedido.Usuario.nome,
                produtos_distintos: pedido.ItemPedidos.length,
                valor_total: valor_total.toFixed(2)
            }
        })

        res.render('gerenciarPedidos', {
            titulo_pagina: 'Gerenciamento de Pedidos',
            pedidos: pedidos
        })

    } catch (error) {
        console.error('Erro no gerenciamento de pedidos:', error)
        res.status(500).send('Erro ao carregar pedidos')
    }
}



exports.alterar_status = async function(req, res) {
    try {
        const id = req.params.id
        const status = req.params.status

        await Pedido.update(
            { status: status },
            { where: { id: id } }
        )

        res.redirect('/vendas/gerenciar-pedidos')

    } catch (error) {
        console.error('Erro ao alterar status:', error)
        res.status(500).send('Erro ao alterar status do pedido')
    }
}

