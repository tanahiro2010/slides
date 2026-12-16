---
published: true
---

# むかしむかし、サーバーがありました。

> The phrase "serverless" doesn't mean servers are no longer involved.（Ken Fromm, 2012）

## この記事の結論

1960年代のタイムシェアリングから 2021年の Hono まで、「サーバーを見えなくしてきた」出来事を一次資料で辿りました。**サーバーは一度も消えていません。** 消えたように見えたのは、管理を任せる相手が変わったからです。

- 人類が手放してきたのは、順に「計算機の所有」「機器の調達」「OS の管理」「実行環境の用意」「起動しておくこと」
- 手放すたびに、別の仕事が手元に来た。権限の設計、コールドスタート、実行時間の制限、サービスへの依存
- 関数、コンテナ、エッジ、バックエンドサービスは一直線の進化ではなく、並行して育った別の抽象化

課金の単位を並べると、任せる範囲の広がりがそのまま数字に出ます。

| 年 | サービス | 課金の単位 |
| --- | --- | ---: |
| 2006 | Amazon EC2 ベータ | 1 時間 |
| 2014 | AWS Lambda プレビュー | 100 ミリ秒 |
| 2017 | Google Cloud Functions ベータ | 100 ミリ秒 |
| 2020 | AWS Lambda | 1 ミリ秒 |

そして、この記事で一番伝えたいことを先に書いておきます。

**Serverless は「サーバーをなくした技術」ではなく、「管理を任せる相手を変えてきた歴史」です。** 何を任せて、何が手元に残るのか。そこを見ずに「サーバーレスだから楽」と選ぶと、残った側の仕事に後から気づくことになります。

> この記事は、LT のために作った紙芝居スライド「むかしむかし、サーバーがありました。」の内容に、発表では話しきれなかった技術の話を足したものです。
> 年号と逸話は、できる範囲で当事者の回想・公式発表・RFC・公式の障害報告にあたって確認しています。

---

## 1. 大きな計算機を、みんなで

Web が生まれるずっと前、計算機は 1 台がとても高価でした。一人一台は無理です。

そこで考えられたのが、1 台の計算機を複数人で時間を分けて使うタイムシェアリングです。John McCarthy は、初めて計算機に触れた頃からこの発想を持っていて、IBM をはじめとするメーカーや利用者がそれを目標にしていないことに驚いた、と回想しています。本人の言葉では「1955年ごろ」。そして 1961年、MIT で CTSS（Compatible Time-Sharing System）が動きました。改造した IBM 7090 を、端末から何人もが同時に使う仕組みです。

CTSS では、利用者ごとに計算時間の割り当てがありました。当時の学生だった Allan Scherr は、割り当てが「1学期に約4時間」しかなかったと書いています。足りなかった彼は、パスワードファイルを印刷させて他人の時間を使いました。記録に残る最も古いパスワード窃盗として知られる話で、1962年ごろのことです。

計算資源を分けて、使った分を数える。この考え方は 1960年代にはもうありました。60年後の Lambda は、それをミリ秒単位でやっています。

### 本日のお知らせ：全員のパスワードです

CTSS には、もう 1 つ有名な事故があります。

1966年、パスワードファイルと「今日のメッセージ」のファイルが入れ替わり、ログインした全員に全員のパスワードが表示されました。CTSS を率いた Fernando Corbató の講演によると、原因はエディタが一時ファイルに固定の名前を使っていたことです。2 人のシステムプログラマが同じディレクトリで同時に編集したため、中身が入れ替わりました。当事者の Tom Van Vleck によると、金曜の夕方 5 時でした。

Van Vleck は、この事故がパスワードを一方向で暗号化する発想の元になったと書いています。共有すると、事故の範囲も共有されます。

## 2. LO

1969年10月29日 22時30分。UCLA の Charley Kline は、SRI の Bill Duvall に向けて ARPANET で「LOGIN」と送ろうとしました。

L が届きました。O が届きました。そこでシステムが止まりました。

約 1 時間後に、ログインは成功しています。指揮していた Leonard Kleinrock は後に、この最初のメッセージを「lo and behold」の lo だと書いています。

紙芝居では、ここで画面に「LO」の 2 文字だけを出しました。

## 3. 世界初の Web サーバーと、貼り紙

1989年3月、CERN の Tim Berners-Lee が「Information Management: A Proposal」を提出しました。上司の Mike Sendall は表紙にこう書いています。

> Vague, but exciting

曖昧だけど、面白い。Web の最初のレビューは、要件がふわっとしていました。それでも Sendall は続けることを認め、1990年9月に NeXT のコンピュータが届き、12月には最初の Web サーバーとブラウザが動きます。

その NeXT には、赤いインクの手書きの貼り紙がありました。

> This machine is a server. DO NOT POWER IT DOWN!!

可用性対策は、貼り紙 1 枚です。今ならマルチリージョンで書くところを、1990年は赤いインクで書いていました。

info.cern.ch は今も開けます。公開されているのは 1992年時点のコピーです。curl で確かめたところ、http では 200 が返り、https は証明書の期限切れでエラーになりました。開くなら http です。

## 4. サーバーに、仕事を頼む――CGI

1993年ごろから、Web で CGI（Common Gateway Interface）が使われ始めます。Web サーバーがリクエストのたびに別のプログラムを起動し、メソッドやクエリ文字列やヘッダを環境変数で渡し、そのプログラムが標準出力に書いたものをそのまま応答として返す、という仕組みです。

仕様になったのは 2004年の RFC 3875 で、本文には「since 1993」と書いてあります。実装が先に広まり、仕様は 11 年後に追いつきました。

### 実験：CGI はリクエストごとにプロセスを起こす

仕組みを手元で確かめました。Python 3.10 の `http.server` には CGI を動かすモードがあります。

```sh
#!/bin/sh
# CGI は、リクエストの情報を環境変数で受け取り、標準出力に書いたものがそのまま応答になる。
printf 'Content-Type: text/plain\r\n\r\n'
echo "pid=$$"
echo "REQUEST_METHOD=$REQUEST_METHOD"
echo "QUERY_STRING=$QUERY_STRING"
env | grep '^HTTP_' | sort
```

```sh
cd sandbox/cgi
python3 -m http.server --cgi 8765
curl -s -A "kamishibai/1.0" "http://127.0.0.1:8765/cgi-bin/env.sh?page=4"
```

同じリクエストを 2 回送った結果です。

```text
pid=88579
REQUEST_METHOD=GET
QUERY_STRING=page=4
HTTP_ACCEPT=*/*
HTTP_COOKIE=
HTTP_REFERER=
HTTP_USER_AGENT=kamishibai/1.0
---
pid=88607
REQUEST_METHOD=GET
QUERY_STRING=page=4
HTTP_ACCEPT=*/*
HTTP_COOKIE=
HTTP_REFERER=
HTTP_USER_AGENT=kamishibai/1.0
```

PID が毎回違います。リクエストのたびにプロセスが生まれ、応答を返したら終わり、状態は持ち越しません。

リクエストが来たときだけ起きて、終わったら消える形は、9 節の FaaS とよく似ています。CGI が FaaS の直接の祖先だと書いた一次資料は見つけていないので、ここは僕の見立てです。違いもはっきりしていて、CGI ではそのサーバー自体を自分で面倒見ていました。

### 脇道：ヘッダが環境変数になる、という設計

> ここから節の終わりまでは本筋から外れます。CGI の設計が 20 年後に何を起こしたか、という話です。

結果の `HTTP_USER_AGENT` は、curl の `-A` で送った User-Agent ヘッダです。RFC 3875 は、クライアントが送ったヘッダを `HTTP_` で始まるメタ変数として渡し、UNIX では同じ名前の環境変数でスクリプトに渡すと決めています。

ちなみに Python の `http.server` が渡すのは Accept、User-Agent、Cookie、Referer の 4 つだけでした。`-H "X-Kamishibai: hi"` を付けても、スクリプトには届きません。ソースを見ると、渡すヘッダが固定で書かれています。

この「外から来た文字列が、そのまま環境変数になる」設計と、1989年に bash に入ったバグが出会ったのが、2014年の Shellshock（CVE-2014-6271）です。bash は環境変数の中の関数定義の後ろに続く文字列まで実行してしまい、Apache の mod_cgi などから攻撃できました。影響を受けたのは、bash で書いた CGI か、bash を呼ぶ CGI です。発見者の Stéphane Chazelas は、バグが入ったのを 1989年8月の bash 1.03 だと特定しています。

## 5. サーバー、貸します――S3 と EC2

2006年3月に Amazon S3、8月に Amazon EC2 のベータが出ます。

サーバーを買い、届くのを待ち、ラックに載せて配線し、OS を入れてからやっと使い始める、という手順の代わりに、API を呼べば計算資源が用意できるようになりました。EC2 は Xen の上の仮想マシンで、課金は 1 時間単位でした。

EC2 ベータの告知ブログを、AWS の Jeff Barr はメキシコの海岸から書いています。書き出しはこうです。

> From the steaming hot beaches of Cabo San Lucas I would like to tell you about the Amazon Elastic Compute Cloud

サーバーの場所を気にしなくていい時代は、発表する人の場所も自由にしたようです。

ただし、手放せたのは「機器の調達」までです。EC2 の上の OS の更新も、アプリの起動も、まだ利用者の仕事でした。

## 6. Heroku と App Engine

アプリを動かしたいだけなのに、なぜ毎回 OS から用意するのか。次に手放されたのはそこでした。

2007年10月、Heroku が待機リストを始めます。創業者の Adam Wiggins は、当時の Heroku を Rails 向けの「hosted development environment」と紹介していました。最初の Heroku は、ブラウザ上の IDE で Rails を書く製品だったのです。

2008年4月7日には、Google App Engine がプレビューを公開します。

- 対応言語は Python だけ
- 先着 1 万人
- 数時間で埋まり、4 日後にさらに 1 万人を招待

アプリの実行とスケーリングまで任せる、PaaS です。紙芝居のサーバーくんは、ここで舞台裏に下がります。

2008年の App Engine の発表文には、「serverless」という言葉が出てきません。10 年後の 2018年、Google は App Engine を振り返って「企業が serverless という概念をまだよく理解していなかった頃からの、フルマネージドな serverless プラットフォーム」と書いています。呼び名は、製品より後から付きました。

## 7. Firebase と Parse

2012年4月、Firebase が発表され、ベータが始まりました。

元は Envolve という、Web サイト向けのチャットサービスでした。ところが一番熱心な利用者たちは、チャットのメッセージよりもリアルタイムのデータそのものを使って、ゲームや共同作業のツールや分析の製品を作りたがっていました。チャットを作ったら、チャットを支える同期の仕組みのほうを欲しがられたわけです。

データの保存と同期を自分で作らない。BaaS（Backend as a Service）の代表例になり、2014年に Google に加わります。

### バックエンドを借りると、貸し主の都合も一緒に来る

同じ頃の BaaS に Parse があります。2013年に Facebook が買収したとき、Facebook はこう書きました。

> We don't intend to change this.

3 年後の 2016年1月、Parse は終了を発表し、2017年1月に止まりました。猶予は 1 年でした。

借りる範囲が広がるほど、貸し主の判断ひとつで自分のサービスの土台がなくなります。

## 8. Docker は PaaS の会社から生まれた

2013年3月15日、Solomon Hykes が PyCon で Docker を披露します。5 分ちょっとのライトニングトークでした。壇上で彼は「shipping to the server is hard」と言っています。

Docker を生んだのは dotCloud という PaaS の会社です。会社は同じ年に Docker, Inc. に名前を変え、本業だった PaaS は 2014年に cloudControl へ売却され、その PaaS も 2016年に親会社の破産で終わっています。

Docker がしたのは、アプリと依存関係をコンテナにまとめて環境の差を減らすことです。そのコンテナを動かす場所の管理を誰かに任せられるようになるのは、もう少し後です。

## 9. AWS Lambda

2014年11月13日、AWS Lambda のプレビューが発表されます。

写真が S3 にアップロードされたら、あらかじめ用意した関数が動き、実行資源の割り当てはサービス側が持ち、課金はリクエスト数と実行時間の分だけで済む。関数を単位に実行を任せる FaaS（Function as a Service）です。2015年4月9日に正式提供になりました。

Azure Functions は 2016年3月にプレビュー、11月に GA。Google Cloud Functions は 2016年にアルファ、2017年にベータ、2018年7月に GA です。大手のクラウドが、FaaS を出し揃えました。

### 最初の Lambda と、いまの Lambda

最初の制限を今と並べると、こうなります。

| | 2014 プレビュー | 2026 |
| --- | --- | --- |
| 言語 | Node.js のみ | Python・Java ほか |
| 最大実行時間 | 60 秒 | 30 分（Event Functions） |
| /tmp | 512 MB | 10 GB |
| 課金の単位 | 100 ミリ秒 | 1 ミリ秒 |

最大実行時間は 2015年に 5 分、2018年に 15 分、2026年11月に Event Functions で 30 分へ延びています。「Lambda は 15 分まで」という覚え方は、もう古くなりました。/tmp は 2022年3月まで、7 年以上 512 MB のままでした。

課金の単位は、EC2 の 1 時間から 100 ミリ秒へ、2020年12月には 1 ミリ秒へ。Fromm が 2012年の寄稿で「計算資源を時間ではなく秒や分で数える」と書いた方向に、そのまま進んでいます。

### 温めておく、という仕事

起動しっぱなしにしないということは、最初のリクエストで起動を待つということです。コールドスタートと呼ばれます。

対策として、関数を定期的に呼んで起こしておく文化が生まれました。2017年に作られた npm パッケージ `serverless-plugin-warmup` の説明文は「Keep your lambdas warm during winter.」です。

2019年12月、AWS 自身が Provisioned Concurrency を出します。料金を払って、関数をあらかじめ初期化しておく機能です。

起動しっぱなしをやめたら、起動しておく機能が有料で戻ってきたことになります。

## 10. 障害のお知らせも、障害中――2017年の S3

2017年2月28日、米国東部（US-EAST-1）の S3 で障害が起きました。AWS の公式報告によると、権限を持つ担当者が確立された手順でサーバーを少しだけ外そうとしたところ、コマンドへの入力が不適切で、想定より多くのサーバーが削除されました。

さらに、AWS のステータス画面（Service Health Dashboard）の管理コンソールも S3 に依存していて、各サービスの状態を更新できませんでした。AWS は X にこう投稿しています。

> The dashboard not changing color is related to S3 issue.

障害をお知らせする係も、障害中だったわけです。

AWS はその後、削除の速度に制限をかけて容量の下限を割る削除をできなくし、ステータス画面を複数のリージョンで動かすように変え、予定していた Index サブシステムの分割も前倒ししました。手を入れたのは、どれも道具の側です。

利用者からは見えなくても、裏では誰かがコマンドを打って運用しています。1966年の CTSS と同じく、共有している基盤の事故は、共有している全員に届きました。

## 11. Cloudflare Workers

2017年9月29日、Kenton Varda が Cloudflare Workers を発表しました。2018年2月にオープンベータ、3月13日に一般提供です。

発表の副題は「Run JavaScript Service Workers at the Edge」で、ブラウザで使う Service Workers の API で書いたコードを、ブラウザではなく Cloudflare のエッジで動かす仕組みでした。オープンベータの時点で、配備先は 120 を超えるデータセンターでした。

### isolate とコンテナ

Workers はコードを V8 の isolate で動かします。発表の中で Varda はこう書いています。

> We can't very well give every customer their own virtual machine in each location -- or even their own container.

全拠点で顧客ごとに VM やコンテナを立てるのは現実的ではないので、1 つの V8 の中に、軽い isolate を顧客ごとに作ります。Cloudflare は 2018年のブログで、isolate の起動を 5 ミリ秒としています（ベンダー自身の数字です）。

Varda 本人は同じ記事で、自分の専門を「container-based sandboxing」だと書いています。コンテナの人が、関数ごとにコンテナを立てない基盤を作りました。ちなみに彼は Protocol Buffers v2 の主な作者でもあります。

「コンテナを一切使わない」と言うと言い過ぎです。公式ドキュメントによると、Workers のランタイム自体はコンテナの上で起動します。正確には「関数ごとにはコンテナを立てない」です。

どこで動かすかも任せる対象になりましたが、処理がいつもユーザーの最寄りの拠点で動くとは限りません。

## 12. Cloud Run と、関数以外の Serverless

2019年4月9日、Google Cloud Run が発表されます。発表文の言葉では「a new serverless compute platform for containerized apps」で、Docker で作ったコンテナを預けて動かせるようになりました。

同じ 2019年の 2月、UC Berkeley は技術レポート「Cloud Programming Simplified: A Berkeley View on Serverless Computing」を出しています。Serverless は、もう関数だけを指す言葉ではありません。

| 形 | 例 | 任せるもの | 手元に残るもの |
| --- | --- | --- | --- |
| 関数 | Lambda、Cloud Functions | 実行環境、起動と停止、スケール | 関数のコード、権限、実行時間の制限への対応 |
| コンテナ | Cloud Run | OS、スケール | イメージの中身、権限 |
| エッジ | Workers | 実行場所、起動 | ランタイムの制約への対応、権限 |
| バックエンド | Firebase | データの保存と同期 | データの設計、アクセスの規則 |

どの行にも「権限」が残っています。

2025年には、Cloudflare も Containers のパブリックベータを始めました。関数とコンテナとエッジは、いまも並んで使われています。

## 13. Hono は、アプリを作るつもりで生まれた

2021年12月。和田さん（Yusuke Wada）は Cloudflare Workers でアプリを作ろうとしていました。

本人が 2024年に書いた回想によると、フレームワークなしではコードが冗長になり、好みに合うものも見つかりませんでした。itty-router は「very nice but too simple」、Worktop と Sunder は API が好みに合わなかった。そこで自分でフレームワークを書き始めます。Hono、日本語の「炎」です。

アプリを作る予定だったはずが、フレームワークを作っていた。本人もこれを「a classic example of yak shaving」と書いています。そのうえで、結果的に意味があった、とも。今では Cloudflare の D1、KV、Queues、Workers Logs の中でも使われています。

### 計測：最初の commit から npm 公開まで

開始時期を GitHub と npm で確かめました。

```sh
gh api "repos/honojs/hono/commits?per_page=1&page=3063" \
  --jq '.[0] | "\(.commit.author.date) \(.commit.message|split("\n")[0])"'
gh api repos/honojs/hono --jq '.created_at'
curl -s https://registry.npmjs.org/hono | python3 -c "
import json,sys; d=json.load(sys.stdin); t=d['time']
vs=sorted(d['versions'], key=lambda v: t[v]); print(vs[0], t[vs[0]])"
```

| | 日時（UTC） |
| --- | --- |
| 最初の commit「Initial commit」 | 2021-12-14 19:26:22 |
| リポジトリ作成 | 2021-12-14 20:05:30 |
| `hono@0.0.1` を npm に公開 | 2021-12-14 20:08:48 |

最初の commit から npm 公開まで、42 分でした。日付は本人の「December 2021」と一致します。

### 考察：ランタイムの差を吸収する層

Hono は Web 標準の API（`Request` と `Response`）だけを使って外部ライブラリに依存せず、Workers も Deno も Bun も Node.js も Web 標準を実装しているので、同じコードがどこでも動きます。

どこで動かすかを任せられるようになると、今度は「どこでも同じように書けること」が欲しくなります。Hono 自身は実行基盤を持たないフレームワークで、プラットフォームが増えた結果として要るようになった道具だと、僕は見ています。12 節の表には入らない層です。

## 14. そして、まず IAM を書く

紙芝居のエンジニアくんは、ずっと同じことを言っています。

「これで、ようやくコードが書けますね。」

最後のページで、語り手が返します。

「……まず IAM を書きましょう。」

手放したものの代わりに、手元に来た仕事があります。

- 権限の設計（IAM）
- コールドスタート
- 実行時間やメモリの制限
- サービスへの依存（Parse の終了、2017年の S3）

抽象化しすぎて戻した例もあります。Amazon Prime Video の動画品質を監視するツールは、Step Functions と Lambda を組み合わせた構成で想定負荷の約 5% でスケールの限界に当たり、1 つのプロセスにまとめ直したところ、インフラ費が 90% 以上下がったそうです。対象は監視ツール 1 つで、Prime Video 全体の構成の話ではありません。

「serverless」という言葉の意味も動いています。SQLite の公式ドキュメントは、2007年にはもう「SQLite Is Serverless」と名乗っていて、それは別のプロセスとしてデータベースサーバーを立てず、アプリケーションのプロセスの中で直接ファイルを読み書きする、という意味でした。2018年、SQLite はそのページに「最近は別の意味で使われている」という節を足し、Classic Serverless と Neo-Serverless を分けて定義しました。

## 15. まとめ

The server never disappeared.

紙芝居の最後のページは、木枠も古紙も外して、黒い画面にこの一文だけを出しました。

サーバーは消えていませんが、コードを書くことに集中できる時間は、確かに増えました。

次に「サーバーレスで」と言うときは、何を任せて、何が手元に残るのかを 1 行書き出してから選んでみてください。12 節の表の右の列が、その下書きになります。

めでたし、めでたし。

### 参考

- [John McCarthy — Computer History Museum](https://www.computerhistory.org/pdp-1/john-mccarthy/) — 本人の回想。タイムシェアリングを考え始めた時期
- [1961 — Timeline of Computer History](https://www.computerhistory.org/timeline/1961/) — CTSS のデモ
- [The Compatible Time Sharing System (1961–1973) Fiftieth Anniversary Commemorative Overview](https://history.computer.org/pubs/2011-06-ctss.pdf) — IEEE Computer Society。Allan Scherr 本人の寄稿を含む
- [The IBM 7094 and CTSS — Tom Van Vleck](https://multicians.org/thvv/7094.html) — 1966年のパスワードファイルの事故
- [The Day the Infant Internet Uttered its First Words — Leonard Kleinrock](https://www.lk.cs.ucla.edu/internet_first_words.html) — 「LO」で止まった最初の通信
- [CERN celebrates 20th anniversary of World Wide Web](https://home.cern/cern-celebrates-20th-anniversary-of-world-wide-web/) — 「Vague, but exciting」
- [A short history of the Web — CERN](https://home.cern/science/computing/the-birth-of-the-web/short-history-web/) — NeXT と赤インクの貼り紙
- [RFC 3875: The Common Gateway Interface Version 1.1](https://www.rfc-editor.org/rfc/rfc3875) — CGI の仕様。1993年からの利用、`HTTP_*` メタ変数
- [CVE-2014-6271 — NVD](https://nvd.nist.gov/vuln/detail/CVE-2014-6271) — Shellshock
- [oss-security: Stéphane Chazelas, 2014-10-04](https://seclists.org/oss-sec/2014/q4/102) — バグが入った時期の特定
- [Announcing Amazon S3 — AWS](https://aws.amazon.com/about-aws/whats-new/2006/03/13/announcing-amazon-s3---simple-storage-service/) — 2006年3月13日
- [Amazon EC2 Beta — Jeff Barr](https://aws.amazon.com/blogs/aws/amazon_ec2_beta/) — 海岸からの告知、Xen、時間単位の課金
- [The Big Kickoff: Sign Up for the Heroku Waiting List — Adam Wiggins](https://www.heroku.com/blog/the_big_kickoff/) — Heroku の待機リスト
- [Introducing Google App Engine + our new blog](https://googleappengine.blogspot.com/2008/04/introducing-google-app-engine-our-new.html) — プレビュー公開、先着 1 万人
- [Reflecting on our ten year App Engine journey — Google Cloud](https://cloud.google.com/blog/products/gcp/reflecting-on-our-ten-year-app-engine-journey) — 2018年の振り返りで「serverless」と呼んでいる
- [Developers, meet Firebase!](https://firebase.blog/posts/2012/04/developers-meet-firebase/) — Envolve からの経緯、ベータ
- [Welcoming Parse to Facebook](https://developers.facebook.com/blog/post/2013/04/25/welcoming-parse-to-facebook/) — 「We don't intend to change this.」
- [Docker: Nine Years YOUNG](https://www.docker.com/blog/docker-nine-years-young/) — 2013年3月15日の PyCon
- [Introducing AWS Lambda](https://aws.amazon.com/about-aws/whats-new/2014/11/13/introducing-aws-lambda/) — プレビュー、100 ミリ秒単位の課金
- [AWS Lambda – Run Code in the Cloud — Jeff Barr](https://aws.amazon.com/blogs/aws/run-code-cloud/) — プレビュー時の制限（60 秒、512 MB）
- [AWS Lambda Update – Production Status and a Focus on Mobile Apps](https://aws.amazon.com/blogs/aws/aws-lambda-update-production-status-and-a-focus-on-mobile-apps/) — 2015年4月9日の GA
- [New for AWS Lambda – 1ms Billing Granularity](https://aws.amazon.com/blogs/aws/new-for-aws-lambda-1ms-billing-granularity-adds-cost-savings/) — 2020年12月
- [Announcing 30-minute timeout for on-demand AWS Lambda Event Functions](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/) — タイムアウトの変遷
- [New – Provisioned Concurrency for Lambda Functions](https://aws.amazon.com/blogs/aws/new-provisioned-concurrency-for-lambda-functions/) — 2019年12月
- [Summary of the Amazon S3 Service Disruption](https://aws.amazon.com/message/41926/) — 2017年2月の公式報告（[日本語版](https://aws.amazon.com/jp/message/41926/)）
- [Introducing Cloudflare Workers — Kenton Varda](https://blog.cloudflare.com/introducing-cloudflare-workers/) — 発表、isolate を選んだ理由
- [Cloud Computing without Containers — Cloudflare](https://blog.cloudflare.com/cloud-computing-without-containers/) — isolate の起動時間
- [How Workers works — Cloudflare Docs](https://developers.cloudflare.com/workers/reference/how-workers-works/) — ランタイムとコンテナの関係
- [Announcing Cloud Run — Google Cloud](https://cloud.google.com/blog/products/serverless/announcing-cloud-run-the-newest-member-of-our-serverless-compute-stack) — 2019年4月
- [Cloud Programming Simplified: A Berkeley View on Serverless Computing](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2019/EECS-2019-3.html) — UC Berkeley、2019年2月
- [The story of web framework Hono, from the creator of Hono — Yusuke Wada](https://blog.cloudflare.com/the-story-of-web-framework-hono-from-the-creator-of-hono/) — 開発の動機と yak shaving
- [Why The Future Of Software And Apps Is Serverless — Ken Fromm](https://web.archive.org/web/20121024215335/http://readwrite.com:80/2012/10/15/why-the-future-of-software-and-apps-is-serverless) — 2012年の寄稿（Wayback）
- [SQLite Is Serverless](https://www.sqlite.org/serverless.html) — Classic Serverless と Neo-Serverless
- [Scaling up the Prime Video audio/video monitoring service and reducing costs by 90%](https://web.archive.org/web/2023/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90) — 2023年（Wayback）
