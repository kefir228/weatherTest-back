import type { NextFunction, Request, Response } from "express";
import { BadRequest } from "http-errors";
import type { ObjectSchema } from "joi";

interface Shemas {
  body?: ObjectSchema;
  params?: ObjectSchema;
  query?: ObjectSchema;
}

type ShemasKey = keyof Shemas;

export const validateRequest = (shemas: Shemas) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const sources: Record<ShemasKey, unknown> = {
        body: req.body,
        params: req.params,
        query: req.query,
      };

      (Object.keys(shemas) as ShemasKey[]).forEach((key) => {
        const shema = shemas[key];
        const data = sources[key];

        if (shema) {
          const { error } = shema.validate(data, { abortEarly: false });

          if (error) {
            throw new BadRequest(error.details.map((d) => d.message).join(", "));
          }
        }
      });

      next();
    } catch (err) {
      next(err);
    }
  };
};
