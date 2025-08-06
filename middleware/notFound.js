const notFound = (req ,res)=>{
    console.log(1111111)
    res.status(404).json({ message : 'Not Found' })
}

module.exports = {notFound: notFound}