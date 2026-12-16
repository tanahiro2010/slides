#!/bin/sh
# CGI は、リクエストの情報を環境変数で受け取り、標準出力に書いたものがそのまま応答になる。
printf 'Content-Type: text/plain\r\n\r\n'
echo "pid=$$"
echo "REQUEST_METHOD=$REQUEST_METHOD"
echo "QUERY_STRING=$QUERY_STRING"
env | grep '^HTTP_' | sort
