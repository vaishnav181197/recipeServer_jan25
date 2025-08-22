const recipes = require('../Models/recipeModel')


exports.allRecipes = async (req, res) => {
    try {
        const recipelist = await recipes.find()
        res.status(200).json(recipelist)
    }
    catch (ex) {
        console.log(ex)
        res.status(400).json(ex)
    }

}

exports.recipeDetails = async (req, res) => {
    try {
        const { rid } = req.params
        const recipeData = await recipes.findById(rid)
        res.status(200).json(recipeData)
    }
    catch (ex) {
        console.log(ex)
        res.status(400).json(ex)
    }

    
}

//admin

exports.addRecipe=async(req,res)=>{
     try {
        console.log(req.body)
        const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,
            cuisine,caloriesPerServing,image,mealType}=req.body
        const existingRecipe=await recipes.findOne({name,cuisine})
        if(existingRecipe){
            res.status(406).json("Recipe Already Existis")
        }
        else{
            const newRecipe=new recipes({name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,
            cuisine,caloriesPerServing,image,mealType})
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }
    catch (ex) {
        console.log(ex)
        res.status(400).json(ex)
    }
}

exports.updateRecipe=async(req,res)=>{
    try {
        const {rid}=req.params
        const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,
            cuisine,caloriesPerServing,image,mealType}=req.body
        const existingRecipe=await recipes.findById(rid)
        if(existingRecipe){
            const result=await recipes.findByIdAndUpdate(rid,{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,
            cuisine,caloriesPerServing,image,mealType})
            res.status(200).json(result)
        }
        else{
            
            res.status(406).json("Recipe Not Available!")
        }
    }
    catch (ex) {
        console.log(ex)
        res.status(400).json(ex)
    }   
}

exports.deleteRecipe=async(req,res)=>{
    try {
        const {rid}=req.params
        const oldrecipe=await recipes.findByIdAndDelete(rid)
        res.status(200).json(oldrecipe)
    }
    catch (ex) {
        console.log(ex)
        res.status(400).json(ex)
    }  
}