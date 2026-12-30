import type { NextRequest } from 'next/server'

/**
 * 取客户端 IP。
 *
 * Next.js 15 移除了 NextRequest.ip（Next 14 里它是托管平台注入的只读字段），
 * 所以现在只能从代理链头的第一个值推断；都取不到时回落开发标识 / unknown。
 * 优先级与 CSRF 路由保持一致：CF-Connecting-IP > X-Real-IP > X-Forwarded-For。
 */
export function clientIp(request: NextRequest): string {
  const first = (value: string | null) => (value ? value.split(',')[0].trim() : '')
  const ip =
    first(request.headers.get('cf-connecting-ip')) ||
    first(request.headers.get('x-real-ip')) ||
    first(request.headers.get('x-forwarded-for'))
  if (ip) return ip
  return process.env.NODE_ENV === 'development' ? '127.0.0.1' : 'unknown'
}
