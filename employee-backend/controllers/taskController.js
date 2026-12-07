
const Task = require('../models/taskModel')
const User = require('../models/userModel')

// CREATE TASK - ADMIN ONLY
exports.createTask = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                message: 'Only admin can create tasks'
            })
        }

        const { title, description, priority, assignedTo } = req.body

        if (!title || !description) {
            return res.status(400).json({
                message: 'Title and description required'
            })
        }

        if (priority && !['Low', 'Medium', 'High'].includes(priority)) {
            return res.status(400).json({
                message: 'Invalid priority'
            })
        }

        if (assignedTo) {
            const employee = await User.findOne({
                _id: assignedTo,
                role: 'employee'
            })

            if (!employee) {
                return res.status(400).json({
                    message: 'Invalid employee'
                })
            }
        }

        const task = await Task.create({
            title,
            description,
            priority: priority || 'Medium',
            assignedTo: assignedTo || null,
            createdBy: req.user.id
        })

        res.status(201).json({
            message: 'Task created successfully',
            task
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// GET ALL TASKS
exports.getTasks = async (req, res) => {
    try {
        const filter = {}

        if (req.user.role === 'employee') {
            filter.assignedTo = req.user.id
        }

        if (req.query.status) {
            if (!['Pending', 'In Progress', 'Completed'].includes(req.query.status)) {
                return res.status(400).json({
                    message: 'Invalid status'
                })
            }

            filter.status = req.query.status
        }

        const tasks = await Task.find(filter)
            .populate('assignedTo', 'name email')
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json({
            message: 'Tasks fetched successfully',
            tasks
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// UPDATE TASK
exports.updateTask = async (req, res) => {
    try {
        const {
            title,
            description,
            priority,
            status,
            assignedTo
        } = req.body

        const task = await Task.findById(req.params.id)

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            })
        }

        // EMPLOYEE - UPDATE STATUS ONLY
        if (req.user.role === 'employee') {

            if (task.assignedTo?.toString() !== req.user.id) {
                return res.status(403).json({
                    message: 'Access denied'
                })
            }

            if (!status || !['Pending', 'In Progress', 'Completed'].includes(status)) {
                return res.status(400).json({
                    message: 'Valid status is required'
                })
            }

            if (Object.keys(req.body).some(key => key !== 'status')) {
                return res.status(403).json({
                    message: 'Employees can only update task status'
                })
            }

            task.status = status
        }

        // ADMIN - UPDATE ALL DETAILS
        else if (req.user.role === 'admin') {

            if (title !== undefined) {
                if (!title.trim()) {
                    return res.status(400).json({
                        message: 'Title cannot be empty'
                    })
                }
                task.title = title
            }

            if (description !== undefined) {
                if (!description.trim()) {
                    return res.status(400).json({
                        message: 'Description cannot be empty'
                    })
                }
                task.description = description
            }

            if (priority !== undefined) {
                if (!['Low', 'Medium', 'High'].includes(priority)) {
                    return res.status(400).json({
                        message: 'Invalid priority'
                    })
                }
                task.priority = priority
            }

            if (status !== undefined) {
                if (!['Pending', 'In Progress', 'Completed'].includes(status)) {
                    return res.status(400).json({
                        message: 'Invalid status'
                    })
                }
                task.status = status
            }

            if (assignedTo !== undefined) {
                if (assignedTo) {
                    const employee = await User.findOne({
                        _id: assignedTo,
                        role: 'employee'
                    })

                    if (!employee) {
                        return res.status(400).json({
                            message: 'Invalid employee'
                        })
                    }
                }

                task.assignedTo = assignedTo || null
            }
        }

        else {
            return res.status(403).json({
                message: 'Access denied'
            })
        }

        await task.save()

        res.status(200).json({
            message: 'Task updated successfully',
            task
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// DELETE TASK - ADMIN ONLY
exports.deleteTask = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                message: 'Only admin can delete tasks'
            })
        }

        const task = await Task.findByIdAndDelete(req.params.id)

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            })
        }

        res.status(200).json({
            message: 'Task deleted successfully'
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// DASHBOARD STATISTICS
exports.getDashboard = async (req, res) => {
    try {
        const filter = {}

        if (req.user.role === 'employee') {
            filter.assignedTo = req.user.id
        }

        const totalTasks = await Task.countDocuments(filter)

        const completedTasks = await Task.countDocuments({
            ...filter,
            status: 'Completed'
        })

        const pendingTasks = await Task.countDocuments({
            ...filter,
            status: 'Pending'
        })

        const inProgressTasks = await Task.countDocuments({
            ...filter,
            status: 'In Progress'
        })

        res.status(200).json({
            totalTasks,
            completedTasks,
            pendingTasks,
            inProgressTasks
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
