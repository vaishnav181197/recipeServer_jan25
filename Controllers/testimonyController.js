const testimonies=require('../Models/testimonyModel')


exports.addTestimony=async(req,res)=>{
    try{
        const {name,email,testimony}=req.body
        const existing=await testimonies.findOne({email,status:'approved'})
        if(existing){
            res.status(406).json('Already Exists!!')
        }else{
            const newTestimony=new testimonies({name,email,testimony,status:'pending'})
            await newTestimony.save()
            res.status(200).json(newTestimony)
        }
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}

exports.testimonyList=async(req,res)=>{
    try{
        const testimonylist=await testimonies.find({status:'approved'})
        res.status(200).json(testimonylist)
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}


//admin

exports.requestList=async(req,res)=>{
    try{
        const requestlist=await testimonies.find()
        res.status(200).json(requestlist)
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}


exports.requestUpdation=async(req,res)=>{
    try{
        const {tid}=req.params
        const {status}=req.body
        const request=await testimonies.findById(tid)
        request.status=status
        await request.save()
        res.status(200).json(request)
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}