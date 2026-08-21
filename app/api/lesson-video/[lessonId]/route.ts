import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import { Readable } from 'stream'
import { getSession } from '@/lib/session'
import { mediaPathFor } from '@/lib/media'

export const runtime = 'nodejs'

export async function GET(req: NextRequest, { params }: { params: { lessonId: string } }) {
  const session = getSession()
  if (!session) return new NextResponse('Unauthorized', { status: 401 })

  const filePath = mediaPathFor(params.lessonId)
  if (!fs.existsSync(filePath)) return new NextResponse('Not found', { status: 404 })

  const stat = fs.statSync(filePath)
  const range = req.headers.get('range')

  if (!range) {
    const stream = Readable.toWeb(fs.createReadStream(filePath)) as ReadableStream
    return new NextResponse(stream, {
      status: 200,
      headers: {
        'Content-Type': 'video/mp4',
        'Content-Length': String(stat.size),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'private, max-age=3600',
      },
    })
  }

  const match = /bytes=(\d+)-(\d*)/.exec(range)
  const start = match ? parseInt(match[1], 10) : 0
  const end = match && match[2] ? parseInt(match[2], 10) : stat.size - 1
  const chunkSize = end - start + 1

  const stream = Readable.toWeb(fs.createReadStream(filePath, { start, end })) as ReadableStream
  return new NextResponse(stream, {
    status: 206,
    headers: {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': String(chunkSize),
      'Content-Type': 'video/mp4',
      'Cache-Control': 'private, max-age=3600',
    },
  })
}
