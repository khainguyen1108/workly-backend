import { APIError } from "../common/api.error";
import { environment } from "../config/enviroment";
import logger from "../config/logger";
import { StatusCode } from "../constant/constant";
import { NextFunction, Request, Response } from "express";

export class ResponseMiddleware {
    static handler(err: APIError, req: Request, res: Response, next: NextFunction): void {
        const { status = StatusCode.SERVER_ERROR, errorCode = 1, messageData } = err;

        let message = '';

        if (messageData && typeof err.message === 'string') {
            const data: Record<string, string> = messageData as Record<string, string>;

            message = err.message.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
                return data[key] ?? '';
            });
        } else if (typeof err.message === 'string') {
            message = err.message;
        } else {
            message = 'An unexpected error occurred.';
        }


        if (err.message.includes('Foreign key constraint violated')) {
            const violatedConstraint = err.message.match(/`([^`]+)_fkey/);
            const key = violatedConstraint ? violatedConstraint[1] : 'unknown_key';

            err.message = `Foreign key constraint violated on '${key}'`;
            err.status = StatusCode.BAD_REQUEST;
        }

        // if (err.status === StatusCode.SERVER_ERROR) {
        //     err.message = req.i18n.t(`common.status.${StatusCode.SERVER_ERROR}`);
        // }

        const response: any = {
            errorCode: errorCode,
            statusCode: err.status,
            message: err.message,
            stack: err.stack,
            errors: err.errors,
        };

        if (environment.NODE_ENV !== 'development') {
            delete response.stack;
        }
        res.status(status);
        res.json(response);
        res.end();
    }
}