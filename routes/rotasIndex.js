var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex')

/* GET home page. */
router.get('/', controllerIndex.get_tela_principal)
router.post('/',controllerIndex.post_tela_principal)
router.get('/sobre',controllerIndex.sobre)

module.exports = router;
