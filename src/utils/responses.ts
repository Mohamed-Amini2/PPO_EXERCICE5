
import { HttpResponse } from "../types/http";

export function sendHtml(res: HttpResponse, status: number, body: string): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(body);
}

export function redirect(res: HttpResponse, location: string): void {
  res.statusCode = 302;
  res.setHeader('Location', location);
  res.end();
}