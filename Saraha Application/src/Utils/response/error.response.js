// seconde stage of error path handler
export const errorResponse = ({
  message = "Error",
  status = 400,
  extra = undefined,
}) => {
  const error = new Error(
    typeof message === "string"? message :message?.message, //handel type of message
  );
  error.status = status;
  error.extra = extra;
  throw error;
};

//first stage  of error path handler

export const BadRequestExcetion = ({
  message = "Bad Request Excetion",
  status = 400,
  extra,
}) => {
  return errorResponse({message,status : 400, extra});
};
export const ConflictRequestExcetion = ({
  message = "Conflict Request Excetion",
  status = 400,
  extra,
}) => {
  return errorResponse({message,status : 409, extra});
};
export const NotFoundRequestExcetion = ({
  message = "Not Found Request Excetion",
  status = 400,
  extra,
}) => {
  return errorResponse({message,status : 404, extra});
};
export const UnaothorizeRequestExcetion = ({
  message = " Unaothorize Request Excetion",
  status = 400,
  extra,
}) => {
  return errorResponse({message,status : 401, extra});
};
export const ForbiddinRequestExcetion = ({
  message = "Forbiddin Request Excetion",
  status = 400,
  extra,
}) => {
  return errorResponse({message,status : 403, extra});
};

// the final stage  of error path handler

export const globalHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const extra = err.extra || undefined;
  return res
    .status(status)
    .json({ message: err.message, stack: err.stack, extra });
};
