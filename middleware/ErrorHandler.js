const {customApiError} = require('../custom-errors/errors')
const errorHandler = (err,req,res,next) =>{
    if(err instanceof customApiError){
        return res.status(err.statusCode).json({msg:err.message})
    }
    return res.status(500).json({msg:err})
}

module.exports = { errorHandler : errorHandler}
