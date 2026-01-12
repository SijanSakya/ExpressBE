import pool from '../../config/db.js';

export const getEmployeeList = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM employee ORDER BY emp_id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching services');
  }
};

export const getEmployeeById = async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'Invalid employee ID' });

  try {
    const result = await pool.query('SELECT * FROM employee WHERE emp_id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Employee not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching employee');
  }
};

export const searchEmployee = async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Please provide a search term' });
  }

  // Query all fields for the search term
  const query = `
    SELECT * FROM employee
    WHERE
      CAST(emp_id AS TEXT) ILIKE $1
      OR fname ILIKE $1
      OR lname ILIKE $1
      OR email ILIKE $1
      OR dept ILIKE $1
      OR CAST(salary AS TEXT) ILIKE $1
      OR CAST(hire_date AS TEXT) ILIKE $1
    ORDER BY emp_id ASC
  `;

  const values = [`%${q}%`]; // partial, case-insensitive match

  try {
    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error searching employees' });
  }
};
export const createEmployee = (req, res) => {
  try {
    const { emp_id, fname, lname, email, dept, salary, hire_date } = req.body;

    if (!fname || !lname || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newEmployee = {
      id: Date.now(),
      emp_id,
      fname,
      lname,
      email,
      dept,
      salary,
      hire_date,
    };

    res.status(201).json({
      message: 'Employee created successfully',
      employee: newEmployee,
    });
  } catch (err) {
    console.error('Error creating employee:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
