const express = require("express")
const router = express.Router()

const UserController = require("../controllers/Usercontroller")
const upload = require("../middleware/upload")
router.get('/' , UserController.consulter)
router.post('/consulter' , UserController.consulterID)
router.post('/register' ,upload.single('image') , UserController.signup )
//router.post('/ajouter' , upload.single('image') , UserController.ajouter)
router.post('/login', UserController.login)
router.post('/modifier' , UserController.modifier)
router.delete('/supprimer' , UserController.supprimer)

module.exports = router
