const prisma = require('../prisma');

// Crear tarea
const createTask = async (req, res) => {
  try {
    const { title, userId } = req.body;
    
    const task = await prisma.task.create({
      data: {
        title,
        userId: parseInt(userId)
      }
    });
    
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar todas las tareas
const getTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      include: {
        user: true
      }
    });
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar tareas por usuario
const getTasksByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const tasks = await prisma.task.findMany({
      where: {
        userId: parseInt(userId)
      },
      include: {
        user: true
      }
    });
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTasksByUser
};