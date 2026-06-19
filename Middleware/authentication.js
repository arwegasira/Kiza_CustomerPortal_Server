import { UnauthenticatedError } from '../Error/index.js'

const authenticationMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthenticatedError('Not authenticated')
  }

  const token = authHeader.split(' ')[1]

  if (!token) {
    throw new UnauthenticatedError('Not authenticated')
  }

  req.token = token
  next()
}

export default authenticationMiddleware
