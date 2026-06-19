import 'dotenv/config'
import { StatusCodes } from 'http-status-codes'

const requiredEnvVars = ['fmAccount', 'fmPassword', 'fmUrl', 'fmDatabase']
for (const key of requiredEnvVars) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`)
  }
}

const fmAccount = process.env.fmAccount
const fmPassword = process.env.fmPassword
const fmUrl = process.env.fmUrl
const fmDatabase = process.env.fmDatabase
const fmOdataBaseUrl = `${fmUrl}/fmi/odata/v4/${fmDatabase}/job`
const FETCH_TIMEOUT_MS = 30_000
const MAX_LIMIT = 500

// OData string values must have single quotes escaped by doubling them
const sanitizeODataString = (value) => String(value).replace(/'/g, "''")

const fetchJobs = async (req, res, next) => {
  const { jobId, itemName } = req.query

  const page = Math.max(1, Math.floor(Number(req.query.page) || 1))
  const limit = Math.min(
    MAX_LIMIT,
    Math.max(1, Math.floor(Number(req.query.limit) || 100)),
  )
  const skip = (page - 1) * limit
  const filters = []
  if (jobId) {
    filters.push(`JobSerialId eq '${sanitizeODataString(jobId)}'`)
  }
  // if (itemName) {
  //   filters.push(`item_name eq '${sanitizeODataString(itemName)}'`)
  // }
  // let url = `${fmOdataBaseUrl}?$top=${limit}&$skip=${skip}&$count=true&$orderby=JobSerialId&$expand=task`
  let url = `${fmOdataBaseUrl}?$top=${1}&$skip=${skip}&$count=true&$expand=job_task`

  if (filters.length > 0) {
    url = `${url}&$filter=${filters.join(' and ')}`
  }

  try {
    const result = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Basic ${Buffer.from(`${fmAccount}:${fmPassword}`).toString('base64')}`,
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    })
    if (!result.ok) {
      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        message: 'Failed to fetch job data',
      })
    }
    const data = await result.json()
    const count = data['@count'] || 0
    const pageCount = Math.ceil(count / limit)
    return res.status(StatusCodes.OK).json({
      message: 'success',
      data: data,
      meta: { count, pageCount, page },
    })
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: 'Unable to reach the data source',
    })
  }
}

export { fetchJobs }
//TODO:
// - Select only necessary fields using $select to reduce payload size
