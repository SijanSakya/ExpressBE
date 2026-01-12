// swagger.js
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Swagger-UI',
      version: '1.0.0',
      description: 'API documentation for Aashirbadh Admin backend',
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Local server',
      },
    ],
  },
  // 👇 Correct relative paths from project root
  apis: ['src/employee/routes/*.js', 'src/service/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

// 🧪 Debug log (keep temporarily)
console.log('Swagger paths found:', Object.keys(swaggerSpec.paths || {}));

export { swaggerSpec, swaggerUi };
