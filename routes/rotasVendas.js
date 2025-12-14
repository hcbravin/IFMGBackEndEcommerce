var express = require('express')
var router = express.Router()

var controllerVendas = require('../controller/controllerVendas')


// Rotas
router.get('/produto/:id', controllerVendas.detalhe_produto)
router.get('/comprar/:id', controllerVendas.comprar_get)
router.post('/comprar/:id', controllerVendas.comprar_post)
router.get('/pedidos', controllerVendas.listar_pedidos)
router.get('/pedido/status/:id/:status', controllerVendas.alterar_status)


router.get('/povoamento', controllerVendas.povoamento)
router.get('/dashboard', controllerVendas.dashboard)
router.get('/gerenciar-pedidos', controllerVendas.gerenciar_pedidos)
router.get('/pedido/status/:id/:status', controllerVendas.alterar_status)





module.exports = router
