const express = require('express');
const userController = require('../controller/userController');
const autenticacao = require('../../../middleware/autenticacao');
const autorizacao = require('../../../middleware/autorizacao');
const router = express.Router();

router.post('/login', userController.login);
router.get('/', userController.listUsers);
router.get('/:id', userController.getUserById);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', autenticacao, autorizacao, userController.deleteUser);

module.exports = router;
