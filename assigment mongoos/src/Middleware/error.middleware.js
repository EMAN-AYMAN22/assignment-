export const globalMiddlewareError = (err, req, res, next) => {
return res.status(err.cause?.status || 500).json({
    message: err.message ,
    status: err.cause?.status || 500 ,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    error: process.env.NODE_ENV === "development" ? err : undefined,
})
};