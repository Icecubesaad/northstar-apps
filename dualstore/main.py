import os, sqlite3
from pathlib import Path
import psycopg
from psycopg.rows import dict_row
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, field_validator
LOCAL_SQLITE_PATH=os.getenv('LOCAL_SQLITE_PATH','./data/local_cache.db')
DATABASE_URL=os.getenv('DATABASE_URL','postgresql://demo:demo@localhost:5432/dualstore')
app=FastAPI(title='DualStore')
def local_db():
 p=Path(LOCAL_SQLITE_PATH);p.parent.mkdir(parents=True,exist_ok=True);d=sqlite3.connect(p);d.row_factory=sqlite3.Row;return d
def initialize():
 with local_db() as d:d.execute("CREATE TABLE IF NOT EXISTS local_notes(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,body TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('draft','bookmark')))")
 with psycopg.connect(DATABASE_URL,row_factory=dict_row) as d:d.execute("CREATE TABLE IF NOT EXISTS published_documents(id SERIAL PRIMARY KEY,title TEXT NOT NULL,body TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'published')")
class Note(BaseModel):
 title:str=Field(min_length=1,max_length=160);body:str=Field(min_length=1,max_length=10000);kind:str='draft'
 @field_validator('title','body')
 @classmethod
 def clean(cls,v):
  if not v.strip():raise ValueError('must not be blank')
  return v.strip()
 @field_validator('kind')
 @classmethod
 def kind_ok(cls,v):
  if v not in ('draft','bookmark'):raise ValueError('kind must be draft or bookmark')
  return v
class Document(BaseModel):
 title:str=Field(min_length=1,max_length=160);body:str=Field(min_length=1,max_length=20000)
 @field_validator('title','body')
 @classmethod
 def clean(cls,v):
  if not v.strip():raise ValueError('must not be blank')
  return v.strip()
@app.on_event('startup')
def startup():initialize()
@app.get('/health')
def health():
 try:
  with local_db() as d:d.execute('SELECT 1')
  with psycopg.connect(DATABASE_URL,row_factory=dict_row) as d:d.execute('SELECT 1')
 except Exception as e:raise HTTPException(503,'one or more database stores are unavailable') from e
 return {'status':'ok','stores':{'local_sqlite':'ok','canonical_postgres':'ok'}}
@app.get('/api/local-notes')
def notes():
 with local_db() as d:return [dict(x) for x in d.execute('SELECT * FROM local_notes ORDER BY id DESC').fetchall()]
@app.post('/api/local-notes',status_code=201)
def create_note(x:Note):
 with local_db() as d:c=d.execute('INSERT INTO local_notes(title,body,kind) VALUES(?,?,?)',(x.title,x.body,x.kind));d.commit();r=d.execute('SELECT * FROM local_notes WHERE id=?',(c.lastrowid,)).fetchone()
 return dict(r)
@app.get('/api/local-notes/{i}')
def get_note(i:int):
 with local_db() as d:r=d.execute('SELECT * FROM local_notes WHERE id=?',(i,)).fetchone()
 if not r:raise HTTPException(404,'Local note not found')
 return dict(r)
@app.patch('/api/local-notes/{i}')
def update_note(i:int,x:Note):
 with local_db() as d:c=d.execute('UPDATE local_notes SET title=?,body=?,kind=? WHERE id=?',(x.title,x.body,x.kind,i));d.commit();r=d.execute('SELECT * FROM local_notes WHERE id=?',(i,)).fetchone()
 if not c.rowcount:raise HTTPException(404,'Local note not found')
 return dict(r)
@app.delete('/api/local-notes/{i}',status_code=204)
def delete_note(i:int):
 with local_db() as d:c=d.execute('DELETE FROM local_notes WHERE id=?',(i,));d.commit()
 if not c.rowcount:raise HTTPException(404,'Local note not found')
@app.get('/api/documents')
def docs():
 with psycopg.connect(DATABASE_URL,row_factory=dict_row) as d:r=d.execute('SELECT * FROM published_documents ORDER BY id DESC').fetchall()
 return [dict(x) for x in r]
@app.post('/api/documents',status_code=201)
def create_doc(x:Document):
 with psycopg.connect(DATABASE_URL,row_factory=dict_row) as d:r=d.execute('INSERT INTO published_documents(title,body) VALUES(%s,%s) RETURNING *',(x.title,x.body)).fetchone()
 return dict(r)
@app.get('/api/documents/{i}')
def get_doc(i:int):
 with psycopg.connect(DATABASE_URL,row_factory=dict_row) as d:r=d.execute('SELECT * FROM published_documents WHERE id=%s',(i,)).fetchone()
 if not r:raise HTTPException(404,'Document not found')
 return dict(r)
@app.patch('/api/documents/{i}')
def update_doc(i:int,x:Document):
 with psycopg.connect(DATABASE_URL,row_factory=dict_row) as d:r=d.execute('UPDATE published_documents SET title=%s,body=%s WHERE id=%s RETURNING *',(x.title,x.body,i)).fetchone()
 if not r:raise HTTPException(404,'Document not found')
 return dict(r)
@app.delete('/api/documents/{i}',status_code=204)
def delete_doc(i:int):
 with psycopg.connect(DATABASE_URL,row_factory=dict_row) as d:c=d.execute('DELETE FROM published_documents WHERE id=%s',(i,))
 if not c.rowcount:raise HTTPException(404,'Document not found')
