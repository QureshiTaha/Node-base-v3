// CORE Modules
import express from "express";
import router from "#routes/index.js";

// Middleware
import corsMiddleware from "#middleware/cors.js";

// Utils
import dependencies from "#utils/dependency.js";
const { SERVER_CONFIGS, responseHandler, requestLogger } = dependencies;

const app = express();



export default {
    start: () => {
        corsMiddleware(app);
        app.use(express.json());
        app.use(responseHandler);
        app.use(requestLogger);
        app.use(SERVER_CONFIGS.API_PREFIX, router);
        app.listen(SERVER_CONFIGS.PORT, () => {
            console.log(`Server running on port ${SERVER_CONFIGS.PORT} on ${SERVER_CONFIGS.HOST} \n 🚀 \x1b[32m Running on : http://${SERVER_CONFIGS.HOST}:${SERVER_CONFIGS.PORT}${SERVER_CONFIGS.API_PREFIX} \x1b[0m`);
        });
    },
    cron: () => {
        // TODO: Implement cron jobs here
    }
}