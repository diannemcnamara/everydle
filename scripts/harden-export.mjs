import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createHash } from "node:crypto";
const hashes=new Set();
async function scan(dir){
 for(const e of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,e.name);
  if(e.isDirectory()) await scan(path);
  else if(e.name.endsWith(".html")){
   const html=await readFile(path,"utf8");
   for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
    if(!/\bsrc\s*=/i.test(m[1]) && m[2]) hashes.add("'sha256-"+createHash("sha256").update(m[2],"utf8").digest("base64")+"'");
   }
   if(/<script\b[^>]*\bsrc\s*=\s*["']https?:\/\//i.test(html)) throw Error("External script found: "+path);
  }
 }
}
await scan("out");
const csp=["default-src 'self'","script-src 'self' "+[...hashes].join(" "),"style-src 'self' 'unsafe-inline'","img-src 'self' data:","font-src 'self'","connect-src 'self'","object-src 'none'","base-uri 'none'","frame-ancestors 'none'","form-action 'none'"].join("; ");
await writeFile("out/.htaccess",`# Scoped to Everydle only. Requires Apache mod_headers for security headers.
Options -Indexes
DirectoryIndex index.html
<IfModule mod_headers.c>
Header always set Content-Security-Policy "${csp}"
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "DENY"
Header always set Referrer-Policy "no-referrer"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"
</IfModule>
<FilesMatch "^\\.">
Require all denied
</FilesMatch>
`);
console.log("Static security headers generated; "+hashes.size+" inline script hashes.");
