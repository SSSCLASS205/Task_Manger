class customApiError extends Error  {
    constructor(message,statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

const CreateError = ( msg , statusCode )=>{
    const error = new customApiError(msg,statusCode)
}   

module.exports = {
    CreateError,
    customApiError
}