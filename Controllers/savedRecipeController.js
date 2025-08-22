const savedRecipes = require('../Models/savedRecipeModel')

exports.saveRecipe = async (req, res) => {
    try {
        const userId = req.payload
        const { recipeId, name, cuisine, image } = req.body
        const existingSavedRecipe = await savedRecipes.findOne({ userId, recipeId })
        if (existingSavedRecipe) {
            res.status(406).json("Recipe Already Saved!!")
        }
        else {
            const newSavedRecipe = new savedRecipes({ userId, recipeId, name, cuisine, image })
            await newSavedRecipe.save()
            res.status(200).json(newSavedRecipe)
        }
    }
    catch (err) {
        console.log(err)
        res.status(400).json(err)
    }

}

exports.savedRecipeList = async (req, res) => {
    try {
        const userId = req.payload
        const recipeList = await savedRecipes.find({ userId })
        res.status(200).json(recipeList)
    }
    catch (err) {
        console.log(err)
        res.status(400).json(err)
    }

}

exports.removeSavedRecipe=async(req,res)=>{
    try {
        const {rid} = req.params
        const recipe = await savedRecipes.findByIdAndDelete(rid)
        res.status(200).json(recipe)
    }
    catch (err) {
        console.log(err)
        res.status(400).json(err)
    }
}