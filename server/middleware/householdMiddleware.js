import { ApiError } from "../utils/ApiError.js";

export function householdAccess(req, res, next) {
  const householdId = req.body.householdId || req.query.householdId || req.params.householdId;
  if (!householdId) {
    return next(new ApiError(400, "householdId is required"));
  }
  req.householdId = householdId;
  next();
}

export function requireHouseholdMember(req, res, next) {
  if (!req.user || !req.user.householdId) {
    return next(new ApiError(403, "User is not part of a household"));
  }
  const householdId = req.body.householdId || req.query.householdId || req.params.householdId || req.user.householdId;
  if (String(householdId) !== String(req.user.householdId)) {
    return next(new ApiError(403, "Access denied: not a member of this household"));
  }
  next();
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, "Insufficient role permissions"));
    }
    next();
  };
}
