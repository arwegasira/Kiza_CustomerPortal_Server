import { StatusCodes } from 'http-status-codes'

const errorHandlerMiddleware = (err, req, res, next) => {
  const customError = {
    message: err.message || 'Something went wrong, try again later',
    statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
  }

  res.status(customError.statusCode).json({ message: customError.message })
}

export default errorHandlerMiddleware
