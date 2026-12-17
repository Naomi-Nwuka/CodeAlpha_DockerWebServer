# CodeAlpha Docker Web Server

A web page served by **Nginx** inside a **Docker** container, built for the CodeAlpha DevOps Internship (Task 4).

## What this project does

- Serves a custom, responsive web page with Nginx
- Runs inside a small container (`nginx:alpine`)
- Has a `/health` endpoint, used by a Docker health check to confirm the server is alive
- Shows a live health indicator on the page that calls the server's own `/health` endpoint, plus dark mode and clickable steps

## Project structure

```
CodeAlpha_DockerWebServer/
├── Dockerfile
├── nginx.conf
├── README.md
├── docs/
│   └── screenshot.png
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```

| File | Purpose |
|------|---------|
| `frontend/index.html` | The page structure |
| `frontend/style.css` | The look: colors, layout, dark mode |
| `frontend/script.js` | The behavior: live health check, dark mode switch, clickable steps, copy buttons |
| `nginx.conf` | Nginx settings: port, page location, `/health` endpoint |
| `Dockerfile` | Instructions to build the container image |

## How to run it

Requirements: Docker installed.

1. Build the image:
   ```
   docker build -t codealpha-webserver .
   ```
2. Run the container:
   ```
   docker run -d -p 8080:80 --name webserver codealpha-webserver
   ```
3. Open in your browser:
   - Web page: http://localhost:8080
   - Health check: http://localhost:8080/health (shows `OK`)

## Useful commands

| Command | What it does |
|---------|--------------|
| `docker ps` | Shows running containers and their health status |
| `docker logs webserver` | Shows Nginx logs (every visit is recorded) |
| `docker exec webserver ls /usr/share/nginx/html` | Looks inside the running container |
| `docker stop webserver` | Stops the container |
| `docker rm -f webserver` | Removes the container |

## Health check

The Dockerfile includes a `HEALTHCHECK` that visits `/health` every 30 seconds. After 3 failed checks in a row, Docker marks the container `unhealthy`. Check the status with `docker ps`.

The web page runs the same check from the browser: it calls `/health`, shows the result and response time, and repeats every 30 seconds.

## Troubleshooting

- **Page not loading:** run `docker ps` to confirm the container is running, then `docker logs webserver` for errors.
- **404 Not Found:** the page you asked for doesn't exist in the container. Check the files with `docker exec`.
- **Port already in use:** change `8080` to another port, e.g. `-p 8081:80`.
- **Changed a file but see no change:** rebuild the image, recreate the container, and hard-refresh the browser (`Ctrl + Shift + R`).
- **Container name already in use:** remove the old container with `docker rm -f webserver`.

## Best practices used

- Small base image (`nginx:alpine`)
- Configuration kept in its own file (`nginx.conf`)
- Health check built in
- No passwords or secrets inside the image

## Author

Naomi Nwuka