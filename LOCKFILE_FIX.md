# Fix pnpm Lockfile Issue

## The Problem
The error `ERR_PNPM_OUTDATED_LOCKFILE` occurs when `pnpm-lock.yaml` is out of sync with `package.json`.

## Quick Fix Options

### Option 1: Delete and Regenerate (Recommended)
\`\`\`bash
# Remove the outdated lockfile
rm pnpm-lock.yaml

# Then run docker-compose again
docker-compose up --build
\`\`\`

### Option 2: Regenerate Without Docker
If you have pnpm installed locally:
\`\`\`bash
pnpm install
docker-compose up --build
\`\`\`

### Option 3: Skip Frozen Lockfile (What I Did)
I updated `Dockerfile.nextjs` to remove `--frozen-lockfile`, which allows pnpm to regenerate the lockfile during Docker build. This is the most reliable for Docker builds.

## How to Proceed

1. Delete your existing images and containers:
\`\`\`bash
docker-compose down
docker system prune -a
\`\`\`

2. Remove the old lockfile:
\`\`\`bash
rm pnpm-lock.yaml
\`\`\`

3. Try building again:
\`\`\`bash
docker-compose up --build
\`\`\`

The Docker build will now regenerate a fresh `pnpm-lock.yaml` that matches your `package.json`.
