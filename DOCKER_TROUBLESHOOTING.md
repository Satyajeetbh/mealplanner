# Docker Troubleshooting Guide

## Error: "unable to get image 'mealplanner-backend'"

This error means Docker daemon is not running or not properly connected.

### Solution for Windows (Docker Desktop):

1. **Open Docker Desktop**
   - Search for "Docker Desktop" in Windows Start Menu
   - Click to launch it
   - Wait for it to fully start (you should see the Docker icon in system tray)
   - This can take 2-3 minutes on first launch

2. **Verify Docker is Running**
   \`\`\`bash
   docker --version
   docker ps
   \`\`\`
   - If these commands work, Docker is ready

3. **Try the docker-compose command again**
   \`\`\`bash
   docker-compose up --build
   \`\`\`

### If Docker Desktop Won't Start:

1. **Restart Docker Desktop**
   - Right-click Docker icon in system tray → Exit
   - Wait 30 seconds
   - Search for "Docker Desktop" and launch again

2. **Reset Docker Desktop** (if still not working)
   - Settings → General → Reset Docker Desktop
   - This will clear containers and images but fix most issues

3. **Check WSL 2** (Windows Subsystem for Linux)
   - Docker Desktop on Windows requires WSL 2
   - Open PowerShell as Administrator and run:
   ```powershell
   wsl --list --verbose
   \`\`\`
   - You should see a WSL distro listed. If not, run:
   ```powershell
   wsl --install
   \`\`\`

### If Still Having Issues:

1. **Check Docker logs**
   - Open Docker Desktop Settings → Troubleshoot
   - Click "Restart Docker Engine"

2. **Clear Docker cache**
   \`\`\`bash
   docker system prune -a
   docker system prune --volumes
   \`\`\`
   - Then try `docker-compose up --build` again

## Port Already in Use

If you get "port 3000 already in use" or "port 8000 already in use":

\`\`\`bash
# Option 1: Stop existing containers
docker-compose down

# Option 2: Use different ports (edit docker-compose.yml)
# Change ports like "3001:3000" for frontend
# Change ports like "8001:8000" for backend
\`\`\`

## Database Connection Issues

If backend can't connect to database:

\`\`\`bash
# Check if database container is running
docker ps

# View backend logs
docker logs mealplanner_backend

# Restart all services
docker-compose restart
\`\`\`

## Viewing Logs

\`\`\`bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
\`\`\`

## Complete Reset

If everything is broken, start fresh:

\`\`\`bash
# Stop all containers
docker-compose down

# Remove all containers, images, volumes
docker system prune -a --volumes

# Rebuild everything
docker-compose up --build
\`\`\`

## Quick Commands Reference

\`\`\`bash
# Start services
docker-compose up --build

# Stop services (keeps data)
docker-compose down

# Stop and remove everything
docker-compose down -v

# View running containers
docker ps

# View all containers
docker ps -a

# Access Django shell inside container
docker-compose exec backend python manage.py shell

# Create Django superuser
docker-compose exec backend python manage.py createsuperuser

# Run Django management commands
docker-compose exec backend python manage.py <command>
