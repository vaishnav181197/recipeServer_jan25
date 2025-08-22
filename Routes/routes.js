const express=require('express')
const jwtmiddle=require('../Middlewares/jwtmiddleware')

const recipeController=require('../Controllers/recipeController')
const userController=require('../Controllers/userController')
const savedRecipeController=require('../Controllers/savedRecipeController')
const downloadController=require('../Controllers/downloadController')
const testimonyController=require('../Controllers/testimonyController')




const router=express.Router()

router.get('/allrecipes',recipeController.allRecipes)
router.get('/recipedetails/:rid',jwtmiddle,recipeController.recipeDetails)
router.post('/saverecipe',jwtmiddle,savedRecipeController.saveRecipe)
router.get('/savedrecipelist',jwtmiddle,savedRecipeController.savedRecipeList)
router.delete('/deleteSrecipe/:rid',jwtmiddle,savedRecipeController.removeSavedRecipe)
router.post('/addDownload/:rid',jwtmiddle,downloadController.addDownloadCount)
router.get('/getDownloads/:rid',jwtmiddle,downloadController.getDownloadsCount)
router.get('/getdownloadlist',jwtmiddle,downloadController.getDownloadList)
router.post('/addtest',testimonyController.addTestimony)
router.get('/gettest',testimonyController.testimonyList)
router.get('/getrequests',jwtmiddle,testimonyController.requestList)
router.patch('/updaterequest/:tid',jwtmiddle,testimonyController.requestUpdation)

router.post('/addrecipe',jwtmiddle,recipeController.addRecipe)
router.put('/updaterecipe/:rid',jwtmiddle,recipeController.updateRecipe)
router.delete('/deleterecipe/:rid',jwtmiddle,recipeController.deleteRecipe)

router.post('/userreg',userController.regUser)
router.post('/userlog',userController.loginUser)
router.patch('/updateprofile',jwtmiddle,userController.updateProfile)
router.get('/userlist',jwtmiddle,userController.userList)



module.exports=router