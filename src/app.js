import express from 'express';
import employeeRoutes from './employee/routes/employeeRoutes.js';
import serviceRoutes from './service/routes/serviceRoutes.js';
import { swaggerSpec, swaggerUi } from './swagger.js';

const app = express();
app.use(express.json());

// Mount routes
app.use('/api/services', serviceRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/swagger-ui', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Root route
app.get('/', (req, res) => res.send('Backend is working'));

export default app;
