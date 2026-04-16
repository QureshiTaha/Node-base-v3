import logger from "./logger.js";
import { asyncHandler } from "./asyncHandler.js";
import SERVER_CONFIGS from './serverConfigs.js'
import { responseHandler } from "./responseHandler.js";
import { requestLogger } from "./requestLogger.js";

const dependencies = {
  SERVER_CONFIGS,
  logger,
  requestLogger,
  asyncHandler,
  responseHandler,
};

export default dependencies;
