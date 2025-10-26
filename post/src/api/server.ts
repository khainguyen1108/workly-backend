import { environment, logger } from "common";
import express, { Express } from "express";
import { Server } from "http";
import router from "@/api/router";
import helmet from "helmet";
import cors from "cors";

export class ExpressServer {
    private server?: Express;
    private httpServer?: Server;

    public async setup(port: number): Promise<Express> {
        const server = express();
        this.configureRoutes(server);
        this.setupSecurityMiddlewares(server);
        this.httpServer = this.listen(server, port);
        this.server = server;
        return this.server;
    }

    public async kill(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (this.httpServer) {
                this.httpServer.close((err) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve();
                    }
                });
            } else {
                resolve();
            }
        });
    }

    private setupSecurityMiddlewares(server: Express) {
        server.use(helmet());
        server.use(helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }));
        server.use(
            helmet.contentSecurityPolicy({
                directives: {
                    defaultSrc: ["'self'"],
                    styleSrc: ["'unsafe-inline'"],
                    scriptSrc: ["'unsafe-inline'", "'self'"],
                },
            }),
        );

        const allowedOrigins = ['http://localhost:8000'];

        server.use(
            cors({
                origin: (origin, callback) => {
                    if (!origin || allowedOrigins.includes(origin)) {
                        callback(null, true);
                    } else {
                        callback(new Error('Not allowed by CORS'));
                    }
                },
                credentials: true,
            }),
        );
        server.set('trust proxy', true);
    }


    public listen(server: Express, port: number): Server {
        logger.info(`Starting post service on port ${port} (${environment.NODE_ENV})`);
        return server.listen(port);
    }

    private configureRoutes(server: Express) {
        server.use(router)
    }
}