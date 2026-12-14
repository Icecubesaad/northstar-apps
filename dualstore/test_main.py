from fastapi.testclient import TestClient
import main
def test_independent_stores(tmp_path,monkeypatch):
 monkeypatch.setattr(main,'LOCAL_SQLITE_PATH',str(tmp_path/'local.db'))
 with TestClient(main.app) as c:
  assert c.get('/health').json()['stores']=={'local_sqlite':'ok','canonical_postgres':'ok'}
  n=c.post('/api/local-notes',json={'title':'Travel plan','body':'Synthetic draft'});assert n.status_code==201;ni=n.json()['id']
  assert c.get('/api/local-notes/'+str(ni)).status_code==200
  assert c.patch('/api/local-notes/'+str(ni),json={'title':'Bookmark','body':'Synthetic link','kind':'bookmark'}).json()['kind']=='bookmark'
  d=c.post('/api/documents',json={'title':'Public guide','body':'Synthetic published text'});assert d.status_code==201;di=d.json()['id']
  assert c.get('/api/documents/'+str(di)).status_code==200
  assert c.patch('/api/documents/'+str(di),json={'title':'Updated guide','body':'Revision'}).json()['title']=='Updated guide'
  assert c.delete('/api/local-notes/'+str(ni)).status_code==204;assert c.delete('/api/documents/'+str(di)).status_code==204
