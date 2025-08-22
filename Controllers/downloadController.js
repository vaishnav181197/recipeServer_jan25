const downloads=require('../Models/downloadModel')


exports.addDownloadCount=async(req,res)=>{
    try{
        const {rid}=req.params
        const {recipeName}=req.body
        const existingCount=await downloads.findOne({recipeId:rid})
        if(existingCount){
            existingCount.count+=1
            await existingCount.save()
            res.status(200).json("Download Count Updated")
        }
        else{
            const newDownload=new downloads({recipeId:rid,count:1,recipeName})
            await newDownload.save()
            res.status(200).json(newDownload)
        }
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}

exports.getDownloadsCount=async(req,res)=>{
    try{
        const {rid}=req.params
        const existingCount=await downloads.findOne({recipeId:rid})
        res.status(200).json(existingCount)
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}

exports.getDownloadList=async(req,res)=>{
    try{
        const downloadlist=await downloads.find()
        res.status(200).json(downloadlist)
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}