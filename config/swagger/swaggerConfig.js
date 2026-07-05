import swaggerJsDoc from 'swagger-jsdoc';
import docs from '../../docs/index.js';
import swaggerComponents from './swaggerComponents.js';
import { isProduction, prodApiUrl, devApiUrl } from '../appConfig.js';
import { projectName } from '../../utils/constants.js';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: `${projectName} API Documentation`,
            version: '1.0.0',
            description: `API documentation for ${projectName} application`,
        },
        servers: [
            {
                url: isProduction ? prodApiUrl : devApiUrl,
            },
        ],
        components: swaggerComponents,
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: docs, // Path to the doc files
};

const specs = swaggerJsDoc(options);

export default specs;
