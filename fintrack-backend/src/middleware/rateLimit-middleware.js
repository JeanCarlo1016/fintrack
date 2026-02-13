const userRequests = new Map();

/**
 * @param {number} limit - max requests
 * @param {number} windowMs - window time in ms
 */
export const rateLimitByUser = (limit = 30, windowMs = 60_000) => {
  return (req, res, next) => {
    const userId = req.user._id.toString();
    const now = Date.now();

    const record = userRequests.get(userId);

    if (!record) {
      userRequests.set(userId, {
        count: 1,
        startTime: now,
      });
      return next();
    }

    const elapsed = now - record.startTime;

    if (elapsed > windowMs) {
      userRequests.set(userId, {
        count: 1,
        startTime: now,
      });
      return next();
    }

    if (record.count >= limit) {
      return res.status(429).json({
        message: "Rate limit exceeded. Try again later.",
      });
    }

    record.count += 1;
    next();
  };
};
