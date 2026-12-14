FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY main.py test_main.py ./
ENV LOCAL_SQLITE_PATH=/data/local_cache.db PORT=4300
RUN mkdir -p /data
EXPOSE 4300
CMD ["uvicorn","main:app","--host","0.0.0.0","--port","4300"]
