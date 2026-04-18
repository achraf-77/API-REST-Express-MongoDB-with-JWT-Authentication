const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');
// N-haydou l-auth daba bach t-tester mzyan
// const auth = require('../middleware/auth'); 

router.post('/', clientController.createClient);
router.get('/', clientController.getClients);
router.put('/:id', clientController.updateClient); // Khass updateClient tkon f controller
router.delete('/:id', clientController.deleteClient); // Khass deleteClient tkon f controller

module.exports = router;