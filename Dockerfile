FROM node:24-bookworm-slim AS frontend
WORKDIR /project/web
COPY web/package*.json ./
RUN npm ci --ignore-scripts --no-fund
COPY web/index.html web/vite.config.js ./
COPY web/src ./src
COPY encore-src/media ../encore-src/media
COPY assets/live ../assets/live
RUN npm run build

FROM python:3.13-slim-bookworm
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1 BOOKING_STATE=/state
WORKDIR /project
COPY server/requirements.txt ./server/requirements.txt
RUN pip install --no-cache-dir -r server/requirements.txt && pip check && mkdir /state && chown 10001:10001 /state
COPY --from=frontend /project/web/dist ./web/dist
COPY server ./server
USER 10001:10001
EXPOSE 8000
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "2", "--threads", "3", "--timeout", "35", "--worker-tmp-dir", "/tmp", "server.app:create_app()"]
