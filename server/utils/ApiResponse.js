export function ApiResponse(res, statusCode, data, message = "Success") {
  return res.status(statusCode).json({
    success: true,
    statusCode,
    message,
    data,
    timestamp: new Date().toISOString(),
  });
}
