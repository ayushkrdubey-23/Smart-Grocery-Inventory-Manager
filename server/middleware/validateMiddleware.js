export function validateMiddleware(schema) {
  return (req, res, next) => {
    try {
      const data = { ...req.body, ...req.params, ...req.query };
      schema.parse(data);
      next();
    } catch (error) {
      const errors = error.errors ? error.errors.map((e) => e.message) : [error.message];
      res.status(400).json({
        success: false,
        statusCode: 400,
        message: "Validation error",
        errors,
        timestamp: new Date().toISOString(),
      });
    }
  };
}
