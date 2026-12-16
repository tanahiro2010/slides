# sandbox

## cgi/

CGI がリクエストごとにプロセスを起動し、リクエストの情報を環境変数で渡すことを確かめる。

```sh
cd cgi
python3 -m http.server --cgi 8000   # Python 3.10。--cgi は 3.13 で削除予定の機能
curl -s -A "kamishibai/1.0" "http://127.0.0.1:8000/cgi-bin/env.sh?page=4"
```
