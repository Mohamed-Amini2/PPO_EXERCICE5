
import { parse as parseQueryString } from "querystring";
import { HttpRequest } from "../types/http";
export async function parseForm(req: HttpRequest): Promise<Record<string, string>> {
  return new Promise((resolve, reject) => {
    if (req.method !== "POST") {
      resolve({});
      return;
    }
    const { headers } = req;
    let body = '';
    req.on('data', (chunk: any) => {
      body += chunk;
      if (body.length > 1e6) {
        req.destroy();
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      const ct = headers['content-type'] || '';
      if (ct.includes('application/x-www-form-urlencoded')) {
        const parsed = parseQueryString(body);
        const result: Record<string, string> = {};
        for (const key in parsed) {
          const val = parsed[key as keyof typeof parsed];
          if (Array.isArray(val)) {
            result[key] = val[0];
          } else if (typeof val === 'string') {
            result[key] = val;
          }
        }
        resolve(result);
      } else {
        resolve({});
      }
    });
    req.on('error', (err: any) => reject(err));
  });
}