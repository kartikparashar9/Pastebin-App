import ApiError from "../utils/ApiError.js";

const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join(", ");

      return next(new ApiError(400, message));
    }

    req.body = result.data.body;
    req.params = result.data.params;

    // Do not assign to req.query.
    res.locals.validatedQuery = result.data.query;

    next();
  };
};

export default validate;
