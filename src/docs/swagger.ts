import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Enterprise CRM Application API',
      version: '1.0.0',
      description: 'API documentation for the Enterprise CRM application.',
    },
    servers: [
      {
        url: 'https://api.example.com/v1',
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;