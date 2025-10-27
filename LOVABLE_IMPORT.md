# Lovable Copy & Paste Guide

If you want to move this project into Lovable without touching Git tooling, paste the commands below into any terminal that has the project files. They bundle the code and guide you through the Lovable UI steps.

```bash
# 1. Ensure you're at the project root (contains package.json)
cd /path/to/permit-mvp

# 2. Create a clean ZIP archive without any git metadata
zip -r zero-kickback-permit.zip . -x "*.git*"

# 3. Upload the ZIP inside Lovable
#    - Open Lovable ➜ New Project ➜ "Upload ZIP"
#    - Choose zero-kickback-permit.zip
#    - Lovable unpacks the archive and detects Next.js automatically

# 4. Configure environment variables (Lovable ➜ Settings ➜ Environment)
#    Copy these keys and values from .env.local.example:
#    NEXT_PUBLIC_SUPABASE_URL=
#    NEXT_PUBLIC_SUPABASE_ANON_KEY=
#    SUPABASE_SERVICE_ROLE_KEY=
#    EMAIL_PROVIDER=mock
#    EMAIL_FROM=noreply@example.com
#    APP_URL=http://localhost:3000

# 5. Use Lovable's default install & run steps
#    Install: npm install
#    Start (preview): npm run dev
#    Production preview: npm run build && npm start
```

Need to edit code inside Lovable? The entire `/app`, `/components`, `/lib`, `/db`, and `/types` directories from this repo are what you want to keep intact. Once imported, you can modify files directly in Lovable's editor without re-uploading the ZIP.
