# Stage 1: build the React + Vite frontend
FROM node:20-slim AS frontend
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Python runtime — serves dist/ plus the /api backend (server.py)
FROM python:3.12-slim
WORKDIR /app
# ffmpeg is needed for /api/clip
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg \
    && rm -rf /var/lib/apt/lists/*
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY server.py ./
COPY streams.json ./
COPY --from=frontend /app/dist ./dist
# Hugging Face Spaces routes to port 7860; Render injects its own $PORT at
# runtime, which overrides this default.
ENV PORT=7860
EXPOSE 7860
CMD ["python", "server.py"]
