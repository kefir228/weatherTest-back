import Joi from "joi";

import { CITY_MAX_LENGTH, CITY_MIN_LENGTH, CITY_PATTERN } from "@/constants";

export const cityQuerySchema = Joi.object({
  city: Joi.string()
    .min(CITY_MIN_LENGTH)
    .max(CITY_MAX_LENGTH)
    .pattern(CITY_PATTERN)
    .required()
    .messages({
      "string.pattern.base": "City can only contain letters, spaces, and dashes",
      "string.empty": "City is required",
      "string.min": `City must be at least ${CITY_MIN_LENGTH} characters`,
      "string.max": `City must be at most ${CITY_MAX_LENGTH} characters`,
    }),
});
