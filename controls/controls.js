const Task = require('../models/task')
const { asyncWrapper } = require('../middleware/asyncWrapper')
const { CreateError } =require('../custom-errors/errors')

const getTasks = asyncWrapper(async (req ,res) =>{

    const data = await Task.find({});
    res.status(200).json({data})

}
)

const createTask =asyncWrapper( async(req ,res) =>{
    
    const task = await Task.create(req.body)
    res.status(201).json({ task })

}
)
const getTaskById = asyncWrapper(async (req, res,next) => {
    const { id: taskId } = req.params;
    const data = await Task.findOne({ _id: taskId }).exec();
    if (!data) {
        return next(CreateError('Not Found',404))
    }
    res.status(200).json({ data });
}
)

const updateTask = asyncWrapper(async(req ,res) =>{
    const { id: taskId } = req.params;
    console.log(taskId);
    const data = await Task.findByIdAndUpdate({ _id: taskId },req.body,{
        new:true,
        runValidators: true,
    }).exec();
    if (!data) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ data});
})

const deleteTask = asyncWrapper(async(req ,res) =>{
    const { id: taskId } = req.params;
    console.log(taskId);
    const data = await Task.findOneAndDelete({ _id: taskId }).exec();
    if (!data) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ data:null, status:'success' });
}
)

module.exports = { 
    createTask,
    deleteTask,
    updateTask,
    getTasks , 
    getTaskById } ;   