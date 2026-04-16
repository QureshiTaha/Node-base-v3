const isObject = (val) => val && typeof val === "object" && !Array.isArray(val);

const sanitizeData = (data) => {
  return data === undefined ? null : data;
};

const sanitizeMeta = (meta) => {
  return isObject(meta) ? meta : null;
};

const sanitizeError = (error, isDev) => {
  if (!error) return null;

  if (typeof error === "string") {
    return { message: error };
  }

  return {
    message: error.message || "Internal Server Error",
    ...(isDev && { stack: error.stack }),
  };
};

export const responseHandler = (req, res, next) => {
  const isDev = process.env.NODE_ENV !== "production";

  const baseResponse = ({
    statusCode = 200,
    success = true,
    message = "",
    data = null,
    error = [],
    meta = null,
  }) => {
    const safeResponse = {
      success: Boolean(success),
      message: message || (success ? "Success" : "Failed"),
      data: sanitizeData(data),
      error: success ? null : sanitizeError(error, isDev),
      meta: sanitizeMeta(meta),
      timestamp: new Date().toISOString(),
    };

    return res.status(statusCode).json(safeResponse);
  };


  res.ok = (message = "Success", data = null, meta = null) => {
    return baseResponse({
      statusCode: 200,
      success: true,
      message,
      data,
      meta,
    });
  };


  res.fail = (
    message = "Something went wrong",
    statusCode = 500,
    error = null,
    meta = null
  ) => {
    return baseResponse({
      statusCode,
      success: false,
      message,
      error: error || message,
      meta,
    });
  };

  // 🔁 Full control (optional)
  res.sendResponse = (options = {}) => {
    return baseResponse(options);
  };

  next();
};



/**
 * ============================================================
 * 📦 STANDARD RESPONSE HANDLER - USAGE GUIDE
 * ============================================================
 *
 * 🔹 Response Structure (ALWAYS SAME)
 * {
 *   success: boolean,
 *   message: string,
 *   data: any | null,
 *   error: { message: string, stack?: string } | null,
 *   meta: object | null,
 *   timestamp: string (ISO)
 * }
 *
 * ============================================================
 * ✅ SUCCESS RESPONSES
 * ============================================================
 *
 * 1. Basic success with data
 * res.ok(data);
 *
 * Example:
 * res.ok(result.recordset);
 *
 * ------------------------------------------------------------
 *
 * 2. Success with custom message
 * res.ok(data, "Fetched successfully");
 *
 * ------------------------------------------------------------
 *
 * 3. Success with metadata (pagination, counts, etc.)
 * res.ok(data, "Fetched successfully", {
 *   page: 1,
 *   limit: 10,
 *   total: 100
 * });
 *
 * ------------------------------------------------------------
 *
 * 4. Success with no data (create/delete)
 * res.ok(null, "Created successfully");
 *
 * OR
 * res.ok(null, "Deleted successfully");
 *
 *
 * ============================================================
 * ❌ FAILURE RESPONSES
 * ============================================================
 *
 * 5. Basic failure (default 500)
 * res.fail();
 *
 * ------------------------------------------------------------
 *
 * 6. Failure with message
 * res.fail("Something went wrong");
 *
 * ------------------------------------------------------------
 *
 * 7. Failure with custom status code
 * res.fail("Invalid input", 400);
 *
 * ------------------------------------------------------------
 *
 * 8. Failure with error object
 * res.fail("Database error", 500, error);
 *
 * NOTE:
 * - In development → stack trace included
 * - In production → stack hidden
 *
 * ------------------------------------------------------------
 *
 * 9. Failure with metadata
 * res.fail("Validation failed", 400, null, {
 *   field: "email"
 * });
 *
 *
 * ============================================================
 * 🔁 FULL CONTROL (RARE - ADVANCED USE)
 * ============================================================
 *
 * 10. Custom response
 * res.sendResponse({
 *   statusCode: 202,
 *   success: true,
 *   message: "Accepted",
 *   data: {},
 *   meta: {}
 * });
 *
 *
 * ============================================================
 * 🧠 BEST PRACTICES
 * ============================================================
 *
 * ✔ Always use res.ok / res.fail (avoid manual res.json)
 * ✔ Never send undefined → handler converts to null
 * ✔ Keep messages user-friendly
 * ✔ Use meta for pagination, not inside data
 * ✔ Do NOT expose raw errors in production
 *
 *
 * ============================================================
 * 🚀 EXAMPLE CONTROLLER
 * ============================================================
 *
 * export const getData = async (req, res) => {
 *   try {
 *     const result = await db.query("...");
 *
 *     return res.ok(
 *       result.recordset,
 *       "Data fetched successfully"
 *     );
 *
 *   } catch (error) {
 *     return res.fail(
 *       "Failed to fetch data",
 *       500,
 *       error
 *     );
 *   }
 * };
 *
 *
 * ============================================================
 * 🧪 EDGE CASE HANDLING (AUTO BY HANDLER)
 * ============================================================
 *
 * Input            → Output
 * ----------------------------------
 * data: undefined  → data: null
 * meta: "string"   → meta: null
 * error: string    → { message: string }
 * error: object    → { message, stack? }
 *
 *
 * ============================================================
 * 🔒 GUARANTEES
 * ============================================================
 *
 * - Frontend NEVER breaks due to missing keys
 * - Consistent API contract across all endpoints
 * - Safe error handling
 * - Clean and readable controllers
 *
 * ============================================================
 */