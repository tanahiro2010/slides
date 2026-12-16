# references — むかしむかし、サーバーがありました。（Serverless の歴史）

| | |
| --- | --- |
| 調査日 | 2026-12-16 |
| 対象 | PRD.md 第4節の年表と第12節の出典台帳（S01〜S24）、design.md のストーリーボード |
| 用途 | slide.html / article.md |
| 取得方法 | 全ソースを `curl -sL` で取得し、本文テキストから該当箇所を抜き出して照合した |

PRD.md の出典台帳には「すべて確認済み」と書かれていますが、今回は全 URL を取り直して本文と突き合わせました。

## 確認した主張

| # | 主張 | 判定 | 根拠 |
| --- | --- | --- | --- |
| 1 | McCarthy がタイムシェアリングを構想し、1960年代初頭に MIT で CTSS が動いた | ✅ 確認（年代は要修正） | CHM の McCarthy ページ / CHM Timeline 1961 |
| 2 | 1969-10-29、ARPANET の最初の通信は「LO」で止まり、後に成功した | ✅ 確認 | Kleinrock（UCLA） |
| 3 | 1989年の提案に Sendall が「曖昧だが面白い」と書き、1990年末に NeXT で最初の Web サーバーが動いた | ✅ 確認 | CERN 2件 |
| 4 | 最初の Web サーバーに「電源を切るな」と赤字の貼り紙があった | ✅ 確認 | CERN「A short history of the Web」 |
| 5 | CGI は 1993 年から Web で使われ、2004 年に RFC 3875 になった | ✅ 確認 | RFC 3875 本文 |
| 6 | 2006年3月に S3、8月に EC2 ベータ | ✅ 確認 | AWS What's New 2件 / Our Origins |
| 7 | Jeff Barr が EC2 ベータの告知をカボ・サン・ルーカスの海岸から書いた | ✅ 確認 | AWS News Blog 2006-08-25 |
| 8 | 2007年10月、Heroku が Rails 向け環境として待機リストを開始 | ✅ 確認（日付は最終更新日） | Heroku Blog |
| 9 | 2008年に Google App Engine が登場 | ✅ 確認（日付を追加） | App Engine Blog 2008-04-07 / Google Cloud Blog 2018 |
| 10 | 2012年4月に Firebase が「公開」された | ❌ **ベータの発表だった** | Firebase Blog 2012-04-12 |
| 11 | Firebase はチャットサービス Envolve から生まれた | ✅ 確認 | 同上 |
| 12 | 2013-03-15、Hykes が PyCon で Docker を初公開デモ | ✅ 確認 | Docker Blog 2022 |
| 13 | 2014-11-13 に Lambda プレビュー、2015年 GA、当初から実行時間課金 | ✅ 確認 | AWS What's New / AWS News Blog 2024 |
| 14 | Azure Functions は 2016年3月プレビュー・11月 GA | ✅ 確認 | Azure Blog 2016-11-15 |
| 15 | Google Cloud Functions は 2017年ベータ・2018年 GA | ✅ 確認（2016年アルファは Wayback と報道で確認） | Google Cloud Blog / リリースノート |
| 16 | 2017-02-28 の S3 障害は入力ミスで想定より多くのサーバーが外れ、SHD も S3 依存で更新できなかった | ✅ 確認 | AWS 公式の障害報告（日本語・英語） |
| 17 | Workers は 2017-09-29 発表、2018-02-01 オープンベータ、2018-03-13 一般提供 | ✅ 確認 | Cloudflare Blog 2件 |
| 18 | 2019年2月に Berkeley が Serverless の技術レポートを出した | ✅ 確認 | UC Berkeley EECS |
| 19 | 2019年4月に Cloud Run が発表された | ✅ 確認 | Google Cloud Blog 2019-04-09 |
| 20 | 2019-07-02 の Cloudflare 障害は WAF ルールによる CPU 枯渇 | ✅ 確認 | Cloudflare Blog |
| 21 | 2021年12月、和田さんが Workers 用アプリを作ろうとして Hono を作り始めた | ✅ 確認 | Cloudflare Blog 2024 / 自分の計測 |
| 22 | Hono は Web 標準 API だけを使うので複数ランタイムで動く | ✅ 確認 | 同上 / Hono ドキュメント |
| 23 | 「serverless」という言葉は 2012 年の Ken Fromm の寄稿で広まった | ⚠️ 寄稿の存在は確認、「広まった」は未確認 | ReadWrite（現ページ）/ Wayback 2012-10-24 |
| 24 | App Engine は当時から Serverless と呼ばれていた | ❌ **後から付いた呼び名** | Google Cloud Blog 2018 |

---

## 1. McCarthy とタイムシェアリング

判定: 確認。ただし PRD の「1950年代後半」は本人の回想と合いません。

- [John McCarthy — Computer History Museum](https://www.computerhistory.org/pdp-1/john-mccarthy/) — 一次（本人の回想を引用）
  > I remember thinking about time-sharing about the time of my first contact with computers ... This might have been around 1955.
  - McCarthy は PDP-1 のタイムシェアリングを Jack Dennis に、Project MAC での研究を Minsky と Corbató に促したと書かれています。
- [1961 — Timeline of Computer History](https://www.computerhistory.org/timeline/1961/) — 博物館の年表
  > The increasing number of users needing access to computers in the early 1960s leads to experiments in timesharing computer systems.
  - CTSS は Corbató の指揮で、改造した IBM 7090 上に作られました。

PRD の年表は「1950年代後半〜1960年代初頭」としていますが、本人は「1955年ごろ」と回想しています。スライドでは「1960年代初頭 / CTSS」のままで問題ありません。記事で構想の時期に触れるなら「本人の回想では1955年ごろ」と書きます。

### 記事に使える切り口

- 計算機を一人で持たず、みんなで分けて使う発想は、Web より 30 年以上前からありました。

---

## 2. ARPANET の「LO」

判定: 確認。

- [The Day the Infant Internet Uttered its First Words — Leonard Kleinrock](https://www.lk.cs.ucla.edu/internet_first_words.html) — 一次（当事者）
  > They succeeded in transmitting the "l" and the "o" and then the system crashed!
  - 日時は 1969-10-29 22:30、UCLA の Charley Kline から SRI の Bill Duvall への送信です。
  - 約1時間後に login 全体の送信に成功しています。

PRD の制約どおり「Kline の入力ミス」とは書かず、「システムが止まった」と書きます。ここは Web の誕生ではなく ARPANET の話なので、章を分けて扱います。

---

## 3–4. Web の誕生と赤字の貼り紙

判定: 確認。

- [CERN celebrates 20th anniversary of World Wide Web — CERN, 2009-03-13](https://home.cern/cern-celebrates-20th-anniversary-of-world-wide-web/) — 一次
  > By writing the words 'Vague, but exciting' on the document's cover, and giving Berners-Lee the go-ahead to continue ...
  - NeXT cube が届いたのは 1990年9月、Web が動いたのは同年12月です。
- [A short history of the Web — CERN](https://home.cern/science/computing/the-birth-of-the-web/short-history-web/) — 一次
  > the computer had a hand-written label in red ink: "This machine is a server. DO NOT POWER IT DOWN!!"
  - 最初の提案は 1989年3月です。1990年11月に Robert Cailliau と正式な提案にまとめ直しています。

ナレーションの「まだ曖昧だけど、面白そう」は原文 'Vague, but exciting' の訳として通ります。ただし PRD 第4.3節では引用の扱いを「要旨」にすると決めているので、画面に原文を大きく出すかどうかはスライド制作時に決めます。

### 記事に使える切り口

- 世界初の Web サーバーの可用性対策は、手書きの貼り紙でした。設計書に「冗長化」の項目はまだありません。

---

## 5. CGI

判定: 確認。

- [RFC 3875 — The Common Gateway Interface Version 1.1](https://www.rfc-editor.org/rfc/rfc3875.txt)（2004年10月）— 一次
  > The interface has been in use by the World-Wide Web (WWW) since 1993.
  - NCSA で開発・文書化された CGI/1.1 の「current practice」を仕様にしたものと書かれています。

1993年の利用開始と 2004 年の仕様化には 11 年の差があります。仕様化より実装が先に普及した例として使えます。PRD の制約どおり、CGI を FaaS の直接の起源とは書きません。

---

## 6–7. S3 / EC2 と海岸からの告知

判定: 確認。

- [Announcing Amazon S3 — AWS What's New](https://aws.amazon.com/about-aws/whats-new/2006/03/13/announcing-amazon-s3---simple-storage-service/) — 一次
  - 掲載日は Mar 13, 2006 です。「storage for the Internet」と書かれています。
- [Our Origins — AWS](https://aws.amazon.com/about-aws/our-origins/) — 一次（回顧）
  - 「spring of 2006」に AWS を始め、S3 の「数か月後」に EC2 を出したと書かれています。
- [Announcing Amazon EC2 beta — AWS What's New](https://aws.amazon.com/about-aws/whats-new/2006/08/24/announcing-amazon-elastic-compute-cloud-amazon-ec2---beta/) — 一次
  - 掲載日は Aug 24, 2006 です。
- [Amazon EC2 Beta — Jeff Barr](https://aws.amazon.com/blogs/aws/amazon_ec2_beta/)（2006-08-25）— 一次
  > From the steaming hot beaches of Cabo San Lucas I would like to tell you about the Amazon Elastic Compute Cloud
  - limited beta での開始で、Xen 上の仮想マシンとして提供されていました。AMI は S3 に置くブートディスクです。
  - 当時は仮想 CPU を時間単位で課金していました（"per clock hour"）。

### 記事に使える切り口

- EC2 は時間単位、Lambda は 100 ミリ秒単位の課金でした（13 を参照）。課金の粒度が細かくなっていく流れは、記事の技術パートで1節にできます。

---

## 8. Heroku

判定: 確認。日付は最終更新日なので「2007年10月」までにとどめます。

- [The Big Kickoff: Sign Up for the Heroku Waiting List — Adam Wiggins](https://www.heroku.com/blog/the_big_kickoff/) — 一次
  - ページに出ているのは「Last Updated: October 31, 2007」で、初出の日付は表示されていません。
  > James, Orion, and I have spent the last several months developing ... a hosted development environment
  - 当初の Heroku はホスティングだけでなく、ブラウザ上の Rails 開発環境として紹介されていました。

PRD のナレーションは「Rails 向けのホスティング環境」としています。原文の「hosted development environment」に合わせて「Rails 向けの開発・ホスティング環境」と直すほうが正確です。

---

## 9. Google App Engine

判定: 確認。日付は 2008-04-07 です。

- [Introducing Google App Engine + our new blog — Google App Engine Blog](https://googleappengine.blogspot.com/2008/04/introducing-google-app-engine-our-new.html)（2008-04-07）— 一次
  > At tonight's Campfire One we launched a preview release of Google App Engine
- [Reflecting on our ten year App Engine journey — Google Cloud](https://cloud.google.com/blog/products/gcp/reflecting-on-our-ten-year-app-engine-journey)（2018-04-13）— 一次（回顧）

2008年の時点ではプレビューでした。Lambda や Workers と同じく、年表には「発表（プレビュー）」と書きます。

---

## 10–11. Firebase

判定: Envolve の話は確認。2012年4月は「公開」ではなく「ベータの発表」でした。

- [Developers, meet Firebase! — Michael Lehenbauer](https://firebase.blog/posts/2012/04/developers-meet-firebase/)（2012-04-12）— 一次
  > Firebase actually grew out of Envolve, our existing chat service for websites. We discovered that our most exciting customers wanted to do more with real-time data than just send chat messages.
  - 末尾で読者に「sign up for the beta」と呼びかけています。

PRD 第4.1節の「Firebase 公開」と S07 のナレーション「2012年には Firebase が公開されます」は、「発表され、ベータが始まります」に直します。

### 記事に使える切り口

- チャットを作ったら、利用者はチャットよりリアルタイム同期のほうを欲しがっていました。PRD の笑いどころは原文どおりです。

---

## 12. Docker

判定: 確認。

- [Docker: Nine Years YOUNG — Docker](https://www.docker.com/blog/docker-nine-years-young/)（2022-03-15）— 一次（回顧）
  > Nine years ago today, March 15, 2013, Solomon Hykes, the founder of Docker, first demoed Docker publicly to the world at PyCon.
  - 壇上で「shipping to the server is hard」と話したと書かれています。

### 記事に使える切り口

- Hykes の動機は「サーバーへ届けるのが難しい」でした。Serverless の「サーバーを気にしたくない」と並べると、同じ悩みを別の方向から解いたことが伝わります。

---

## 13. AWS Lambda

判定: 確認。

- [Introducing AWS Lambda — AWS What's New](https://aws.amazon.com/about-aws/whats-new/2014/11/13/introducing-aws-lambda/)（2014-11-13）— 一次
  > With AWS Lambda you pay only for the requests served and the compute time required to run your code. Billing is metered in increments of 100 milliseconds
  > AWS Lambda is available in Preview.
- [AWS Lambda turns ten — AWS News Blog](https://aws.amazon.com/blogs/aws/aws-lambda-turns-ten-the-first-decade-of-serverless-innovation/)（2024-11-18）— 一次（回顧）
  - 2014年のプレビューは Node.js 対応で、トリガーは S3、DynamoDB、Kinesis でした。
  - 2015年に GA となり、SNS トリガーと Java が加わっています。

GA は 2015-04-09 です（[AWS News Blog](https://aws.amazon.com/blogs/aws/aws-lambda-update-production-status-and-a-focus-on-mobile-apps/)）。最初に推測した What's New の URL は 404 でした。

---

## 14–15. Azure Functions / Google Cloud Functions

判定: 確認。

- [Announcing general availability of Azure Functions — Microsoft](https://azure.microsoft.com/en-us/blog/announcing-general-availability-of-azure-functions/)（2016-11-15）— 一次
  > Released in preview in March 2016, we're excited to announce the general availability of Azure Functions today.
- [Cloud Functions serverless platform is now GA — Google Cloud](https://cloud.google.com/blog/products/gcp/cloud-functions-serverless-platform-is-generally-available)（ページのメタデータ上 2018-08-13）— 一次
  > We launched Cloud Functions to beta last year at Google Cloud Next '17
  - ベータの時点から 100 ミリ秒単位の課金でした。

2016 年のアルファは、公式 LP の Wayback と報道で確認できました（「笑いどころの追加調査」の後の積み残しを参照）。GA はリリースノート上 2018-07-24 で、このブログはその後に出た記事です。

---

## 16. 2017年2月の S3 障害

判定: 確認。

- [米国東部リージョンで発生した Amazon S3 サービス障害について — AWS](https://aws.amazon.com/jp/message/41926/) — 一次（日本語版）
  > 適切に権限を与えられたS3チームメンバーが確立された手順に従い、…コマンドへの入力が不適切であったため、想定よりも多くのサーバが削除される結果となりました。
  > AWS Service Health Dashboard (SHD) の管理コンソールが Amazon S3 上にあったことから、SHDにおいて各サービスのステータスをアップデートできない状態にありました。
- [Summary of the Amazon S3 Service Disruption — AWS](https://aws.amazon.com/message/41926/) — 一次（英語版）
  - 発生は 9:37AM PST で、SHD が更新できなかったのは 11:37AM PST までです。その間は Twitter（@AWSCloud）と SHD のバナーで告知しました。
  - 改善策として、削除の速度を制限し、容量の下限を割る削除をできなくしました。SHD は複数リージョンで動くように変えました。Index サブシステムの分割も前倒ししています。

報告書は「権限を持つ担当者が、確立された手順どおりに」作業したと書いています。スライドで個人の失敗として笑わず、依存の循環に焦点を当てるという PRD の方針は、この書き方と合っています。

### 記事に使える切り口

- 障害を知らせる仕組みも、知らせるべき障害に依存していました。対策は「人を責める」ではなく「ツールに安全装置をつける」でした。

---

## 17. Cloudflare Workers

判定: 確認。

- [Introducing Cloudflare Workers — Kenton Varda](https://blog.cloudflare.com/introducing-cloudflare-workers/)（2017-09-29）— 一次
  > UPDATE 2018/3/13: Cloudflare Workers is now available to everyone.
  - 発表時の副題は「Run JavaScript Service Workers at the Edge」です。Service Workers に似た API として紹介されています。
- [Cloudflare Workers is now on Open Beta — Cloudflare](https://blog.cloudflare.com/cloudflare-workers-is-now-on-open-beta/)（2018-02-01）— 一次
  > deploying globally to over 120+ data centers around the world

「120 以上のデータセンター」は 2018 年時点の数字です。記事で使うなら年を添えます。

---

## 18–19. Berkeley レポートと Cloud Run

判定: 確認。

- [Cloud Programming Simplified: A Berkeley View on Serverless Computing](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2019/EECS-2019-3.html) — 一次
  - Technical Report No. UCB/EECS-2019-3、2019-02-10 です。著者は Eric Jonas ほかで、David A. Patterson、Ion Stoica も入っています。
- [Announcing Cloud Run — Google Cloud](https://cloud.google.com/blog/products/serverless/announcing-cloud-run-the-newest-member-of-our-serverless-compute-stack)（2019-04-09）— 一次
  > a new serverless compute platform for containerized apps with portability built-in: Cloud Run
  - Knative と GKE 上の Cloud Run も同時に発表しています。
- [Cloud Run: Bringing serverless to containers](https://cloud.google.com/blog/products/serverless/cloud-run-bringing-serverless-to-containers)（2019-05-20）— 一次

---

## 20. 2019年7月の Cloudflare 障害

判定: 確認。

- [Details of the Cloudflare outage on July 2, 2019 — Cloudflare](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/) — 一次
  > we deployed a new rule in our WAF Managed Rules that caused CPUs to become exhausted on every CPU core that handles HTTP/HTTPS traffic on the Cloudflare network worldwide

PRD の注記どおり、これは WAF の障害です。Workers の障害としては書きません。

---

## 21–22. Hono

判定: 確認。開始日は自分でも計測しました。

- [The story of web framework Hono, from the creator of Hono — Yusuke Wada](https://blog.cloudflare.com/the-story-of-web-framework-hono-from-the-creator-of-hono/)（2024-10-17）— 一次（本人）
  > It was three years ago, in December 2021. At that time, I wanted to create applications for Cloudflare Workers, but the code became verbose without using a framework, and couldn't find a framework that suited my needs.
  > "While trying to create my applications, I ended up creating my framework for them." — a classic example of yak shaving.
  - 本人はこれを yak shaving と呼び、そのうえで「ultimately meaningful」だったと書いています。
  - itty-router は「very nice but too simple」、Worktop と Sunder は API が好みに合わなかったと書かれています。
  > Hono does not depend on external libraries, but uses only the Web Standards API, and each runtime supports Web Standards.
- [Web Standards — Hono documentation](https://hono.dev/docs/concepts/web-standard) — 一次
  - Getting Started には Workers、Deno、Bun、Fastly、Vercel、Netlify、AWS Lambda、Azure Functions、Cloud Run、Node.js などが並んでいます。

PRD の「本来やりたい仕事のための寄り道」は、本人の「yak shaving」の訳として通ります。ただし本人は最後に「意味があった」と書いているので、ナレーションのオチもそこまで含めると本人の回顧に沿います。ほかのフレームワークを下げる言い方は使いません（本人も itty-router を「very nice」と書いています）。

### 記事に使える切り口

- 最初の commit から npm への 0.0.1 公開までは、およそ 40 分でした（下の計測）。

---

## 23–24. 「serverless」という言葉

判定: 2012 年の寄稿は確認しました。App Engine の「serverless」は後からの呼び名です。

- [Why The Future Of Software And Apps Is Serverless — Ken Fromm, ReadWrite](https://web.archive.org/web/20121024215335/http://readwrite.com:80/2012/10/15/why-the-future-of-software-and-apps-is-serverless) — 一次（寄稿）
  > Even with the rise of cloud computing, the world still revolves around servers. That won't last, though. Cloud apps are moving into a serverless world
  - 筆者は Iron.io の VP of Business Development です。日付は 2012-10-15 です。
  - 現在の readwrite.com の同じ記事は、カジノのアフィリエイト広告に囲まれたページになっています。記事からリンクするなら Wayback（2012-10-24 のスナップショット）を使います。
- [Reflecting on our ten year App Engine journey — Google Cloud](https://cloud.google.com/blog/products/gcp/reflecting-on-our-ten-year-app-engine-journey)（2018）
  > a fully managed serverless platform before businesses really understood the concept of serverless

2008 年の App Engine の発表文には「serverless」という語がありません。Google が 2018 年に振り返って「serverless」と呼んでいます。「この言葉を誰が最初に使ったか」は確認できていないので、記事では「2012 年にはこの言葉を使った寄稿がある」までにとどめます。

### 記事に使える切り口

- 「Serverless」は、製品より先に言葉ができたのではなく、あとから過去の製品にも貼られていったラベルです。結論の「The server never disappeared.」につなげられます。

---

## 笑いどころの追加調査（2026-12-16）

PRD 5.3 の笑いどころは前半と終盤に偏っていて、08 Docker から 12 Cloud Run までは一つもありません。そこで時代ごとに追加の逸話を探しました。調査は 3 つの調査エージェントに分けて並行で行い、各エージェントがページ本文（または Wayback）を読んで確かめています。そのうち笑いの核になるもの（※印）は、自分でも原文を取り直して確認しました。

判定の記号は上の表と同じです。「言い方」の列は、言い過ぎにならない表現の目安です。

### 前史（タイムシェアリング〜Web〜CGI）

| 場面 | 逸話 | 判定 | 言い方 | 出典 |
| --- | --- | --- | --- | --- |
| 01 | CTSS の計算時間が「1学期に約4時間」しかなく、Allan Scherr はパスワードファイルを印刷させて他人の時間を使った（1962年ごろ） | ✅ 本人の証言 | 「記録に残る最古のパスワード窃盗」。「最初の」とは言わない | [CTSS 50周年冊子 pp.36–37](https://history.computer.org/pubs/2011-06-ctss.pdf)（Scherr の寄稿）/ Wired 2012（[Gizmodo 転載](https://gizmodo.com/the-world-s-first-computer-password-it-was-useless-too-5879856)） |
| 01 | Scherr が渡したパスワード一覧で、ARPA の Licklider が Fano 教授のアカウントにからかいのメッセージを残した | ✅ 本人の証言 | Scherr 本人の回想として話す | 同上の冊子 |
| 01 | 1966年、パスワードファイルと「今日のメッセージ」が入れ替わり、ログインした全員にパスワード一覧が表示された。金曜の17時だった ※ | ✅ 当事者2人 | 復旧の経緯と時間は2人の証言で食い違うので、細部は言わない | [Van Vleck（multicians.org）](https://multicians.org/thvv/7094.html) / Corbató のチューリング賞講演（CACM 1991） |
| 02 | Kleinrock は後から「lo」を「lo and behold」と意味づけた | ✅ 本人 | 当時誰かが叫んだのではなく、後年の解釈 | [Kleinrock（UCLA）](https://www.lk.cs.ucla.edu/internet_first_words.html) / [ICANN Blog 2019](https://www.icann.org/en/blogs/details/the-first-message-transmission-29-10-2019-en) |
| 03 | 世界初の Web サイト info.cern.ch は今も見られる。ただし https は証明書切れで、http なら開く | ✅ 調査エージェントの実測 | 公開されているのは 1992 年のコピー | [CERN](https://first-website.web.cern.ch/archived/first-website/node/16.html) |
| 03 | Web の最初期の写真は、CERN のパロディバンド Les Horribles Cernettes だった | ⚠️ 二次のみ | 撮った本人も「どれが最初か誰も知らない」と言っている。「最初期の一枚」にとどめる | [Guinness](https://www.guinnessworldrecords.com/world-records/450779-first-photo-posted-to-the-world-wide-web) / [Gizmodo 2015](https://gizmodo.com/the-story-of-the-first-photo-on-the-web-1686067248) |
| 03〜04 | ケンブリッジ大学のコーヒーポット・カメラ。1993年に Web から見られるようになり、2001年に停止、ポットは eBay で £3,350 で売れた | ✅ 大学の公式記録 | 「世界初の Web カメラ」は Guinness の言い方 | [Cambridge CL 年表](https://www.cl.cam.ac.uk/coffee/qsf/timeline.html) |
| 04 | CGI は HTTP ヘッダを `HTTP_*` 環境変数で渡すと RFC で決まっている。そこに 1989 年から潜んでいた bash のバグが 2014 年に Shellshock として見つかった | ✅ RFC / NVD / 発見者 | 影響は bash で書いた CGI か、bash を呼ぶ CGI に限られる。「約25年」は発見者 Chazelas の調べとして話す | [RFC 3875 §4.1.18, §7.2](https://www.rfc-editor.org/rfc/rfc3875) / [NVD CVE-2014-6271](https://nvd.nist.gov/vuln/detail/CVE-2014-6271) / [Chazelas（oss-security）](https://seclists.org/oss-sec/2014/q4/102) |

### クラウド・PaaS・BaaS（2004〜2017）

| 場面 | 逸話 | 判定 | 言い方 | 出典 |
| --- | --- | --- | --- | --- |
| 05 | S3 より先に、SQS が 2004-11-03 にひっそりベータで出ていた | ✅ AWS 公式 | 「AWS の最初のサービスは SQS」と断定しない | [AWS What's New 2004](https://aws.amazon.com/about-aws/whats-new/2004/11/03/introducing-the-amazon-simple-queue-service) / [Jeff Barr 2021](https://aws.amazon.com/blogs/aws/amazon-sqs-15-years-and-still-queueing/) |
| 05 | EC2 を作ったのはケープタウンのチーム | ✅ 当事者 | 構想は 2003 年にシアトルで書かれた。「全員南アフリカ人」とは言わない | [Pinkham インタビュー 2011](https://techcentral.co.za/chris-pinkham-veteran-of-the-virtual/25403/) / [Benjamin Black 2009](http://blog.b3k.us/2009/01/25/ec2-origins.html) |
| 05〜06 | Zimki は Lambda より前に関数単位の課金をしていたが、2007-12-24 に終了した | ✅ 当事者 | 「Lambda の元祖」とは言わない。2005 年に libapi として作られた | [Wardley 2016](https://blog.gardeviance.org/2016/11/why-fuss-about-serverless.html) / [終了通知の転載 2007](https://ascher.ca/computing/web/2007/09/25/i-feel-really-bad-for-the-fotango-team.html) |
| 06 | App Engine のプレビューは Python のみで先着 1 万人。数時間で埋まり、4 日後にさらに 1 万人を招待した ※ | ✅ 公式 | 「数分で」とは言わない | [App Engine Blog 2008-04-07](https://googleappengine.blogspot.com/2008/04/introducing-google-app-engine-our-new.html) / [同 2008-04-11](https://googleappengine.blogspot.com/2008/04/) |
| 06 | 初期の Heroku は、ブラウザ上の IDE で Rails を書く製品だった | ✅ Rails 公式ブログ | — | [rubyonrails.org 2008-02-07](https://rubyonrails.org/2008/2/7/write-rails-apps-in-your-browser) |
| 06 | Heroku の名前は hero + haiku | ⚠️ 二次のみ | インタビュアーの地の文。「と言われている」 | [gihyo.jp 2011](https://gihyo.jp/dev/serial/01/software_designers/0032) |
| 06 | 2009年4月1日、App Engine が「FORTRAN 77 対応、デプロイはパンチカードを郵送」と発表した。6日後に本物の Java 対応を「Seriously this time」と発表した | ✅ 公式 | エイプリルフールだと明示する | [App Engine Blog 2009-04](https://googleappengine.blogspot.com/2009/04/) |
| 06 | 2011年の App Engine 料金改定で、1日 $2.63 が $34.38 になると試算した開発者がいた | ✅ 報道 + Google の応答 | 個人の例として話す。「2800% 値上げ」などの掲示板の数字は使わない | [InfoQ 2011](https://www.infoq.com/news/2011/09/app-engine-price-hike/) / [Google の応答 2011-09-09](https://googleappengine.blogspot.com/2011/09/few-adjustments-to-app-engines-upcoming.html) |
| 07 | Facebook は 2013 年の Parse 買収時に「We don't intend to change this.」と書いたが、3 年後に終了を発表し、2017年1月に停止した ※ | ✅ 公式 | 停止の予告日は 1/28、実際の停止開始は 1/30 | [Facebook 2013-04-25](https://developers.facebook.com/blog/post/2013/04/25/welcoming-parse-to-facebook/) / [Parse「Moving On」2016](https://web.archive.org/web/20161231234728id_/http://blog.parse.com/announcements/moving-on/) / [InfoQ 2017](https://www.infoq.com/news/2017/01/parse-shutdown-final-notice) |
| 07 | Firebase は 2014 年に Google に加わった | ✅ 公式 | 公式の言い方は「joined Google」 | [Firebase Blog 2014-10-21](https://firebase.blog/posts/2014/10/firebase-is-joining-google) |
| 10 | S3 障害中、AWS は X で「ダッシュボードの色が変わらないのは S3 の問題のせい」と投稿した | ✅ 公式 X | — | [@awscloud 2017-02-28](https://twitter.com/awscloud/status/836656664635846656) |
| 10 | 赤いアイコンの画像も S3 に置かれていた | ⚠️ 二次のみ | The Register の「apparently」付きの記述。「と報じられた」を付ける | [The Register 2017-03-01](https://www.theregister.com/2017/03/01/aws_s3_outage/) |

### コンテナ・FaaS・エッジ・Hono（2013〜）

| 場面 | 逸話 | 判定 | 言い方 | 出典 |
| --- | --- | --- | --- | --- |
| 08 | Docker は PaaS 企業 dotCloud から生まれた。会社は 2013 年に Docker, Inc. へ改名し、本業の PaaS は 2014 年に cloudControl へ売却された。その PaaS は 2016 年に親会社の破産で終了した | ✅ 公式 + 報道 | 「社内ツールが出自」の部分は二次のみ | [Docker Blog 2013（Wayback）](https://web.archive.org/web/2013/http://blog.docker.io/2013/10/dotcloud-is-becoming-docker-inc/) / [dotCloud Blog 2014（Wayback）](https://web.archive.org/web/2014/https://blog.dotcloud.com/dotcloud-paas-joins-cloudcontrol) / [Data Center Knowledge 2016](https://www.datacenterknowledge.com/cloud/dotcloud-paas-firm-that-birthed-docker-shutting-down) |
| 08 | Docker のお披露目は PyCon 2013 のライトニングトークだった | ⚠️ 二次のみ | 枠は約5分44秒。「5分ちょっとの LT」。LT 登壇で話すとそのまま自分の発表に重なる | [PyVideo](https://pyvideo.org/pycon-us-2013/the-future-of-linux-containers.html) |
| 09 | Lambda のプレビューは Node.js のみ、最大60秒、メモリ 128MB〜1GB、/tmp 512MB、100ms 単位の課金だった | ✅ 公式 | 60秒はプレビュー時の上限 | [Jeff Barr 2014-11-13](https://aws.amazon.com/blogs/aws/run-code-cloud/) |
| 09 | タイムアウトは 60秒 → 5分（2015）→ 15分（2018）→ 30分（2026、Event Functions） ※ | ✅ 公式 | 「今も15分」は誤り | [AWS Compute Blog 2026-11-19](https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/) |
| 09 | 課金単位は 2020-12-01 に 100ms から 1ms になった | ✅ 公式 | — | [AWS News Blog 2020](https://aws.amazon.com/blogs/aws/new-for-aws-lambda-1ms-billing-granularity-adds-cost-savings/) |
| 09 | /tmp は 2022-03-24 に 10GB まで拡張されるまで、7年以上 512MB だった | ✅ 公式 | — | [AWS News Blog 2022](https://aws.amazon.com/blogs/aws/aws-lambda-now-supports-up-to-10-gb-ephemeral-storage/) |
| 09 | コールドスタート対策に定期 ping で関数を温める `serverless-plugin-warmup`（説明文は「Keep your lambdas warm during winter.」）。2019 年に AWS 自身が、事前に温めておく Provisioned Concurrency を有料機能として出した | ✅ registry + 公式 | — | npm registry（調査エージェントの実測）/ [AWS News Blog 2019-12-03](https://aws.amazon.com/blogs/aws/new-provisioned-concurrency-for-lambda-functions/) |
| 11 | Workers を作った Kenton Varda は、本人いわく「コンテナベースのサンドボックス」の人だった。その本人が、関数ごとにコンテナを立てない Workers を作った | ✅ 本人 | 「コンテナを一切使わない」は言い過ぎ。ランタイム自体はコンテナの上で動く | [Varda 2017](https://blog.cloudflare.com/introducing-cloudflare-workers/) / [Workers ドキュメント](https://developers.cloudflare.com/workers/reference/how-workers-works/) |
| 11 | Varda は Protocol Buffers v2 の主な作者 | ✅ 本人 | — | [Cap'n Proto](https://capnproto.org/) |
| 11 | ブラウザの Service Workers API をそのままサーバー側で使った | ✅ 公式 | — | Varda 2017（同上） |
| 11〜12 | Cloudflare も 2025 年に Containers のパブリックベータを始めた | ✅ 公式 | — | [Cloudflare Blog 2025-06-24](https://blog.cloudflare.com/containers-are-available-in-public-beta-for-simple-global-and-programmable/) |
| 13 | Hono は「炎」で、flare に近い語として名付けられた。yak shaving で生まれたものが D1、KV、Queues、Workers Logs の中で動いている | ✅ 本人 | — | [Wada 2024](https://blog.cloudflare.com/the-story-of-web-framework-hono-from-the-creator-of-hono/) / [Hono docs](https://hono.dev/docs/) |
| 14 | Fromm（2012）は「serverless はサーバーが無いという意味ではない」と書いていた | ✅ 本人 | 「最初に言い出したのは Fromm」とは言わない | Fromm 2012（上の 23–24） |
| 14 | SQLite は 2007 年から「Serverless」を名乗っていて、2018 年に「最近は別の意味で使われている」と Classic Serverless / Neo-Serverless の節を足した ※ | ✅ 公式 | 意味が違う用例として話す | [SQLite Is Serverless](https://www.sqlite.org/serverless.html) |
| 14 | Prime Video の監視ツールはサーバーレス構成で想定負荷の約5%で頭打ちになり、モノリスにしたらインフラ費が90%以上下がった | ✅ 当事者（Wayback） | 対象は監視ツール1つだけ。「Prime Video がサーバーレスをやめた」は誤り | [Prime Video Tech 2023（Wayback）](https://web.archive.org/web/2023/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90) |

### 場面ごとの案

PRD のストーリーボードに足すなら、一場面に一つまでにします。時間が足りないので、残りは記事に回します。

| 場面 | 今の笑いどころ | 足す案 |
| --- | --- | --- |
| 01 タイムシェアリング | なし | 「本日のお知らせ：全員のパスワードです」（1966年、金曜17時） |
| 04 CGI | なし | ヘッダが環境変数になる設計と、25年ものの bash のバグ |
| 05 S3 / EC2 | 海岸からの告知 | そのまま。予備に「EC2 はケープタウン生まれ」 |
| 06 Heroku / App Engine | なし | 「Python 限定、先着1万人、数時間で満席」 |
| 07 Firebase | チャットよりデータ同期 | 予備に Parse の「We don't intend to change this.」 |
| 08 Docker | なし | 「本業の PaaS は売られ、おまけの Docker が社名になった。しかもお披露目は LT」 |
| 09 Lambda | なし | 「60秒、Node.js だけ、/tmp 512MB。冬は温めておきましょう」 |
| 10 S3 障害 | 障害を知らせる係も障害中 | 公式 X の「色が変わらないのは S3 のせい」を画面に出す |
| 11 Workers | なし | 「コンテナの人が、コンテナを立てない基盤を作った」 |
| 14 結末 | まず IAM を書きましょう | SQLite の「Serverless の意味が変わった」、または Prime Video のモノリス回帰 |

---

## 計測（自分で取った一次ソース）

### Hono の開始日

```sh
# 最初の commit（ページ数は Link ヘッダの rel="last" から）
gh api "repos/honojs/hono/commits?per_page=1&page=3063" \
  --jq '.[0] | "\(.commit.author.date) \(.commit.message|split("\n")[0])"'

# リポジトリ作成日
gh api repos/honojs/hono --jq '.created_at'

# npm の初版
curl -s https://registry.npmjs.org/hono | python3 -c "
import json,sys; d=json.load(sys.stdin); t=d['time']
vs=sorted(d['versions'], key=lambda v: t[v]); print(vs[0], t[vs[0]])
print(d['dist-tags'])"
```

| | 日時（UTC） |
| --- | --- |
| 最初の commit「Initial commit」 | 2021-12-14 19:26:22 |
| リポジトリ作成 | 2021-12-14 20:05:30 |
| `hono@0.0.1` を npm に公開 | 2021-12-14 20:08:48 |

本人の「December 2021」と一致します。2026-12-16 時点の dist-tags は `latest: 5.0.3`、`latest-4: 4.13.27` です。

### ソースの取得

```sh
# urls.txt に「ID URL」を1行ずつ書いて並列取得
while read id u; do
  curl -sL -A "Mozilla/5.0" -m 30 -o "$id.html" -w "$id %{http_code}\n" "$u" &
done < urls.txt; wait
```

S01〜S24 はすべて HTTP 200 でした。CERN の 2 本は PRD の URL のまま取れています。

### 環境

- macOS（Darwin 25.5.0）/ curl / gh CLI
- 計測日 2026-12-16

---

## PRD.md・design.md に反映する修正

| 場所 | 現在 | 修正案 |
| --- | --- | --- |
| PRD 4.1 年表・S07 ナレーション | 2012-04 Firebase 公開 | 2012-04-12 Firebase 発表・ベータ開始 |
| PRD 4.1 年表 | 1950年代後半〜 McCarthy の構想 | 本人の回想では1955年ごろ。投影は「1960年代初頭 / CTSS」のまま |
| PRD 4.1 年表 | 2008 Google App Engine 発表 | 2008-04-07 プレビュー公開 |
| PRD S06 ナレーション | Rails 向けのホスティング環境 Heroku | Rails 向けの開発・ホスティング環境 Heroku |
| PRD S13 ナレーション（Hono） | エンジニアあるあるですね。 | 本人が後に「意味があった」と振り返っている点まで添える |
| design.md 6. Storyboard 03 | 2006・Amazon EC2 | 2006年3月 S3 / 8月 EC2 ベータ |
| design.md 6. Storyboard 07 | 2017・Cloudflare Workers 発表 | 2017年発表 / 2018年一般提供 |

---

## 未確認・積み残し

- [x] Lambda GA の日付 → 2015-04-09（[AWS News Blog](https://aws.amazon.com/blogs/aws/aws-lambda-update-production-status-and-a-focus-on-mobile-apps/)「Lambda is now ready for production workloads.」）
- [x] Google Cloud Functions の 2016 年アルファ → 公式 LP の Wayback（2016-07）に「Sign Up For Alpha」がある。開始時期は The Register 2016-02-10 の報道のみ
- [x] Google Cloud Functions GA の日付 → リリースノート上は 2018-07-24。ブログの 2018-08-13 は後追いの記事
- [x] Lambda の課金単位 → 2020-12-01 に 100ms から 1ms へ
- [ ] 「serverless」を FaaS の意味で使った 2012 年より前の用例（SQLite の用例は意味が違う）
- [ ] Docker の PyCon 2013 の LT が「初公開」だったことの一次ソース（PyCon 公式の記録が見つからない）
- [ ] Heroku の名前の由来を創業者本人が語ったもの
- [ ] Lambda のタイムアウトが 5 分になった正確な日付（2015 年までは確認）

## 探したが取れなかったもの

- `aws.amazon.com/about-aws/whats-new/2015/04/aws-lambda-now-generally-available/` は 404 でした。Wayback にも記録がありません。正しい URL は別にあると思われます。
- readwrite.com の Fromm の寄稿は、現在はカジノのアフィリエイトサイトの中に置かれています。本文は残っていますが、引用元としては Wayback を使います。
- CERN Document Server の Cernettes の記録は bot 対策で表示できませんでした。Guinness と Gizmodo で代わりに確認しています。
- Wired 2012 の Scherr の記事は取得がブロックされました。Gizmodo の転載と、Scherr 本人の寄稿（CTSS 50周年冊子）で確認しています。
- Parse 自身の最終告知ブログは Wayback でも取れませんでした。停止日は InfoQ の報道で確認しています。
