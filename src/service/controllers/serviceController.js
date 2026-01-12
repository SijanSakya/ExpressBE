import { BaseController } from '../../base/controllers/baseController.js';
import pool from '../../config/db.js';

// export const getServices = async (req, res) => {
//   try {
//     const result = await pool.query('SELECT * FROM services');
//     res.json(result.rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Error fetching services');
//   }
// };

// const services = [
//   { id: 1, name: 'Sijan', type: 'IT' },
//   { id: 2, name: 'Rohan', type: 'Design' },
//   { id: 3, name: 'Ritesh', type: 'Marketing' },
// ];

let services = [];

const loadServices = async () => {
  try {
    const result = await pool.query('SELECT * FROM services');
    services = result.rows;
  } catch (err) {
    console.error('Error loading services:', err);
  }
};
await loadServices();

export class ServiceController extends BaseController {
  constructor() {
    super(services);
  }
}

export const serviceController = new ServiceController();
