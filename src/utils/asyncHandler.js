/**
 * Utility to catch errors in async middleware/controllers
 * and pass them to the global error handler.
 */
export const asyncHandler = (fn) => (req, res, next) => {
  return Promise.resolve(fn(req, res, next)).catch(next);
};
