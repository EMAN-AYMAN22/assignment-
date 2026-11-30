export const successResponse = ({
    res,status=200, data=undefined, message="Request was successful"
}) => {
  return res.status(status).json({
    message,
    status: "success",
    data,
    
  });
};

