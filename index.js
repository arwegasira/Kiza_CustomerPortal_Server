import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import helmet from 'helmet'
import { StatusCodes } from 'http-status-codes'
import errorHandlerMiddleware from './Middleware/errorHandler.js'
import notFoundMiddleware from './Middleware/notFound.js'
import jobsRoutes from './Routes/jobsRouter.js'

const app = express()

app.disable('x-powered-by')
app.use(helmet())

const origin =
  process.env.NODE_ENV === 'dev'
    ? process.env.DEV_FRONTEND_URL
    : process.env.PRO_FRONTEND_URL

const port = process.env.PORT || 3000

app.use(
  cors({
    origin,
    credentials: true,
  }),
)

app.use(express.json())

app.get('/', (req, res) => {
  res.status(StatusCodes.OK).json({ message: 'Customer Portal API!!' })
})

app.use('/api/v1/jobs', jobsRoutes)

app.use(notFoundMiddleware)
app.use(errorHandlerMiddleware)

const start = async () => {
  try {
    app.listen(port, () => console.log(`Server listening on port ${port}`))
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

if (process.argv[1]?.includes('index.js')) {
  start()
}

export default app
