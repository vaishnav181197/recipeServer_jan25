const jwt = require('jsonwebtoken')


const jwtmiddleware = (req, res, next) => {
    try {
        // console.log(req.headers)
        const token = req.headers.authorization.split(" ")[1]
        try {
            const verifiedData = jwt.verify(token, process.env.SECRETKEY)
            req.payload = verifiedData.userId
            next()
        }
        catch(err){
            console.log(err)
            res.status(406).json(err)
        }
        
    }
    catch (err) {
        console.log(err)
        res.status(404).json(err)
    }


}


module.exports=jwtmiddleware