// import { Application } from './application';
import { logger } from "common";
import { Application } from "@/application";

/**
 * Entrypoint for bootstrapping and starting the application.
 * Might configure aspects like logging, telemetry, memory leak observation or even orchestration before.
 * This is about to come later!
 */

Application.createApplication().then(() => {
    logger.info('The post service was started successfully!');
});
