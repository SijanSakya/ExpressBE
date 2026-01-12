import express from 'express';
import { createEmployee, getEmployeeById, getEmployeeList, searchEmployee } from '../controllers/employeeController.js';
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Employees
 *   description: API endpoints for managing employees
 */

/**
 * @swagger
 * /api/employees:
 *   get:
 *     summary: Get all employees
 *     tags: [Employees]
 *     responses:
 *       200:
 *         description: List of employees
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *   post:
 *     summary: Create a new employee
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               position:
 *                 type: string
 *               salary:
 *                 type: number
 *     responses:
 *       201:
 *         description: Employee created successfully
 *       400:
 *         description: Invalid input
 */

/**
 * @swagger
 * /api/employees/search:
 *   get:
 *     summary: Search employees by name
 *     tags: [Employees]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *         description: The employee name to search for
 *     responses:
 *       200:
 *         description: Matching employees
 */

/**
 * @swagger
 * /api/employees/{id}:
 *   get:
 *     summary: Get a single employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Employee ID
 *     responses:
 *       200:
 *         description: Employee details
 *       404:
 *         description: Employee not found
 */

router.get('/', getEmployeeList);

// serach by name
router.get('/search', searchEmployee);

// GET /api/employees/:id → get single employee by ID
router.get('/:id', getEmployeeById);

// POST /api/employees/ → add new employee
router.post('/', createEmployee);

export default router;
