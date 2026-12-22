# Changelog

## [Unreleased]

## [0.13.2] - 2026-12-22

### Changed
- 依存関係を更新（tauri 2.13.1、russh 0.66.1、bollard 0.22.0、同梱の SQLite 3.55.0 ほか）

## [0.13.1] - 2026-12-12

### Changed
- 依存関係を更新（tauri 2.13.0、redis 1.8.3 ほか）

### Security
- serde_json 1.0.157：細工された JSON を読み込むと、スタックオーバーフローでアプリが落ちうる問題などを修正（RUSTSEC-2026-0649、0650、0659。#193）
- p521 0.14.1：P-521 の鍵で長いハッシュ値に直接署名すると、秘密鍵が漏れうる問題を修正（RUSTSEC-2026-0662。#193）。muSQL の SSH 認証はこの署名方法を使わないので、鍵を交換する必要はない

## [0.13.0] - 2026-12-05

### Changed
- SQL タブの「この行を実行」を「このSQLを実行」に改め、実行する文をエディタ上で背景色を付けて示すようにした（#178）。エディタに文が 1 つしかないときは、カーソルが末尾の `;` より後ろにあってもその文を実行する

### Fixed
- SQL タブで、カーソルのある文を示す左端の線が、前の文の最後の行まで掛かっていた問題を修正（#178）
- MySQL（MariaDB）の SQL タブで、UPDATE などの影響行数が常に 0 と表示されていた問題を修正（#179）

## [0.12.0] - 2026-12-04

### Added
- Data タブでセルの値を書き換えられるようにした（#171）。主キーのあるテーブルで、セルをダブルクリックして編集し、右クリックで NULL や空文字にできる。行詳細の「編集」からは、行の全カラムをまとめて編集できる。変更したセルは背景色が変わり、「変更を保存」で UPDATE 文を確認してから、1 つのトランザクションで実行する

### Changed
- 依存関係を更新（tauri-plugin-updater 2.14.1、tauri-plugin-notification 2.8.1、redis 1.8.2、rusqlite 0.43.0 ほか。#161）

### Security
- curve25519-dalek 5.1.0：AVX-512 の実装でスカラー倍算の結果が誤る問題を修正（RUSTSEC-2026-0620）。SSH の鍵の処理で使う
- cookie 0.18.3：fork したプロセスで、非公開の cookie の nonce が重複しうる問題を修正（RUSTSEC-2026-0594）
- url 2.5.9：入れ子の `blob:` URL を処理するとスタックオーバーフローする問題を修正（RUSTSEC-2026-0592）
- libz-sys 1.1.33：ヒープバッファオーバーフローを修正（RUSTSEC-2026-0544）

## [0.11.1] - 2026-11-02

### Changed
- `.msi` でインストールした場合も、アップデートを `.exe` インストーラで行うようにした（#147）。これまでは更新のたびに UAC の確認が出て、デスクトップにショートカットが作られていた。次のアップデートでユーザー単位のインストールへ移り、そのときの 1 回だけ UAC の確認とショートカットの作成がある
- 依存関係を更新（tauri 2.12.5、tokio 1.54.1、redis 1.8.0、rusqlite 0.41.0 ほか）

### Fixed
- SQL タブの実行結果を CSV / TSV でエクスポートしようとしても、ダイアログが出なかったのを直した（#148）

### Security
- SSH の依存を更新（russh 0.65.0、pageant 0.2.5）。SSH の接続先から細工したパケットを送られると、メモリを使い果たす、または通信が止まる問題を修正（GHSA-4p9f-7p9m-5vfg、GHSA-fw5c-8223-6h42 ほか）
- libz-sys 1.1.31：ビルド時に環境変数がビルドディレクトリへ書き出される問題を修正（RUSTSEC-2026-0418）

## [0.11.0] - 2026-10-31

### Added
- PostgreSQL への接続を足した（#96）。接続プロファイルの DB エンジンで `PostgreSQL` を選ぶと、MySQL と同じクエリ画面で、テーブルの閲覧、SQL の実行、エクスポート、AI アシストが使える
  - テーブル一覧はスキーマごとのツリーで表示する
  - SQL タブはタブごとに接続を持ち続けるので、`BEGIN` から `COMMIT` までのトランザクションや `SET` の設定が次の文に引き継がれる
  - Docker 連携で、5432 番を公開しているコンテナを PostgreSQL として検出する
- TablePlus（Windows 版）の接続設定を取り込めるようにした（#99）。メイン画面のメニューの「TablePlus から取り込む」から、MySQL、MariaDB、PostgreSQL、Redis、SQLite の接続を、グループ、色、タグごと取り込む。パスワードは取り込まないので、取り込んだプロファイルは接続のたびに入力する
- SSL モードに `PREFERRED` を足した。サーバーが TLS に対応していれば証明書を検証せずに TLS を使い、対応していなければ暗号化せずに接続する（MySQL、Redis、PostgreSQL）。Docker で見つけた MySQL の既定もこれにした
- 接続の同期で、OneDrive と Dropbox のフォルダを自動で見つけて選べるようにした（#143）。選ぶと `muSQL\profiles-sync.json` を同期ファイルにするので、どのマシンでも同じフォルダを選べば同じファイルを共有する

### Changed
- 仮想デスクトップの記憶を、View メニューの「仮想デスクトップを記憶」で切り替えられるようにし、既定を OFF にした（#144）
- 接続の同期の書き出しを安全にした（#143）
  - 書きかけのファイルが同期されないよう、一時ファイルに書いてから置き換える
  - 書き出す前に同期ファイルを読み直し、ほかのマシンが変えたプロファイルを先に取り込む
  - OneDrive や Dropbox が作る競合コピーを取り込み、同期ファイルへ書き出せたら削除する
- マニュアルのスクリーンショットを最新の画面に撮り直した

## [0.10.1] - 2026-10-26

### Changed
- 依存関係を更新（mysql 28.0.4、tokio 1.53.3、tauri-plugin-notification 2.7.0 ほか）

### Security
- TLS の証明書検証と暗号処理の依存を更新（RUSTSEC-2026-0382、0383、0385、0387）
  - rustls-webpki 0.103.16：失効した中間証明書を受け入れうる問題を修正
  - webpki-root-certs 1.0.11：失効した emSign の中間証明書を信頼しないようにした
  - crypto-bigint 0.7.8、ctutils 0.4.5：定数時間でない演算を修正

## [0.10.0] - 2026-10-20

### Added
- SQLite のファイルを開けるようにした（#97）。接続プロファイルの DB エンジンで `SQLite` を選び、データベースファイルを指定する。MySQL と同じクエリ画面で、テーブルの閲覧、SQL の実行、エクスポート、AI アシストが使える
  - データベースの選択は出さず、テーブル一覧から始まる
  - SQL タブはタブごとに接続を持ち続けるので、`BEGIN` から `COMMIT` までのトランザクションや `PRAGMA` の設定が次の文に引き継がれる
  - 存在しないファイルは開かない（新しいファイルは作らない）
  - ファイルのパスはマシンごとの設定として扱い、接続の同期には含めない
- 値が画像のとき、行の詳細で画像として表示する（#137）。PNG、JPEG、GIF、WebP のバイナリ（BLOB）と、それを Base64 にした文字列が対象。Redis のキーのタブでも同じように表示する。「テキストで表示」で元の値に切り替えられる

### Changed
- 依存関係を更新（tauri 2.12.2、tauri-plugin-notification 2.6.0 ほか）

### Security
- 更新プラグインから zip の展開機能を外した（RUSTSEC-2026-0367〜0369）。配布する更新は `.exe` と `.msi` で、zip の展開は使っていなかった

## [0.9.0] - 2026-10-15

### Added
- Redis への接続（#98）。接続プロファイルの DB エンジンで `Redis` を選ぶと、Redis 用の画面で開く。SSH 踏み台、SSL モード、パスワードの保存方針は MySQL と同じ
  - キーの一覧：`SCAN` で読み、型ごとにまとめて名前の順に並べる。入力に合わせて絞り込み、左上から DB を切り替えられる
  - キーのタブ：型ごとに値を表示し、TTL とメモリ使用量も出す。表で出る型は CSV / TSV で保存できる
  - CLI タブ：redis-cli と同じ書き方でコマンドを実行する。補完とヘルプがあり、`FLUSHALL` などの危険なコマンドは実行前に確認する
  - AI アシスト：やりたいことから redis-cli のコマンドを作る。AI に送るのはキー名と型だけで、値は送らない。作ったコマンドは CLI の入力欄に入り、Enter を押すまで実行しない
  - 文字として読めない値やキー名は、redis-cli と同じ `\xHH` の表記で表示する
- Docker 連携で Redis のコンテナも検出する（#98）。コンテナのラベル `musql.engine` で種類を指定できる
- 接続プロファイルに DB エンジン（MySQL / MariaDB / Redis）を選ぶ欄を足した（#132）
- GitHub Releases で配るファイルに Artifact attestations（来歴の証明）を付けた（#130）。ダウンロードしたファイルが、このリポジトリのリリース用ワークフローで作られたものかを `gh attestation verify` で確かめられる（`SECURITY.md` を参照）

### Changed
- この版の知らない SSL モードや DB エンジンが設定に入っていても、値を保ったまま読み込み、接続だけを断る（#131、#132）。同期ファイル経由で、新しい版の設定を書き換えないため
- 依存関係を更新（tauri-winrt-notification 0.8.1 ほか）

### Fixed
- SSH 踏み台を経由すると、SSL モード `VERIFY_IDENTITY` が証明書のホスト名を `127.0.0.1` と照合していた問題（#133）。Redis は証明書を接続先のホスト名と正しく照合する。MySQL は照合できないため、`VERIFY_CA` を案内するエラーで断る

### Security
- rustls を 0.23.46 に更新（RUSTSEC-2026-0346〜0349）

## [0.8.0] - 2026-10-08

### Added
- ログファイル（#110）。接続の失敗や内部エラーを、インストール版でもファイルに記録する。ヘルプメニューの「ログフォルダを開く」で保存先を開ける。Microsoft Store 版でも実際の保存先を開く（#124）。パスワード、API キー、SQL の本文、クエリの結果、クエリの実行エラーは記録しない
- クエリ完了通知のクリックで、クエリ画面と該当のタブへ戻れるようにした（#113）。GitHub Releases 版のみ。通知センターへ移った後のクリックは対象外
- 「muSQL について」（#119）。ヘルプメニューから、バージョンと、muSQL が利用しているオープンソースソフトウェアのライセンス一覧を確認できる
- メイン画面を、最後に閉じたときの仮想デスクトップに開く（#126）。すでに muSQL を起動している状態で起動した 2 つ目以降は、表示中のデスクトップに開く
- Docker 連携で、コンテナのラベル `musql.ssl-mode` から SSL モードの初期値を指定できる

### Changed
- アップデートの確認を、起動直後だけでなく 1 時間ごとにも行う（#114）。開いたままにしていても、新しい版が出るとメイン画面に知らせが出る
- SQL エディタのカーソル行と選択範囲のハイライトを、ライトとダークの両方で見分けやすくした（#121）。実行対象の文は、背景の塗りではなく左端の線で示す
- Docker 接続の SSL モードの既定を `REQUIRED` に変更した。`require_secure_transport=ON` の MySQL へそのまま接続できる
- INSERT 文のエクスポートで、文字列中の `'` を `\'` ではなく `''` で出力する（#123）
- 開発版のウィンドウタイトルに `[DEBUG]` を付ける（#120）
- 依存関係を更新（russh 0.64 ほか）。ビルドに必要な Rust のバージョンを 1.90 に引き上げた

### Fixed
- メイン画面を × で閉じても、muSQL のプロセスが残り続ける問題
- 行詳細の WHERE 句などで、値にバックスラッシュが含まれると SQL の文字列リテラルが壊れる問題（#123）
- AI アシストで、スキーマが長く、切り詰める位置がマルチバイト文字の途中に当たるとクラッシュする問題
- スキーマの Markdown 出力に入るリポジトリのリンクが誤っていた問題（#122）

### Security
- Gemini の API キーを、URL のクエリではなくリクエストヘッダーで送るようにした
- スキーマの Markdown 出力で、カラムコメントのバックスラッシュもエスケープする
- Dependabot alert の解消（pageant 0.2.4 / GHSA-g4mp-vgx3-xrvm。muSQL は該当の経路を使っていない）

## [0.7.1] - 2026-07-21

### Fixed
- 接続の同期で、古いバージョンの muSQL が新しいバージョンの書いた同期ファイルを上書きし、新バージョンが増やした設定項目を削ってしまう問題（#81）。同期ファイルに書き込んだアプリのバージョンを記録し、自分より新しいバージョンで書かれていた場合は書き込みをスキップする（この保護が働くのは双方が本機能を含むバージョンのときなので、同期するマシンは揃えて更新することを推奨）

## [0.7.0] - 2026-07-20

### Added
- 1Password 連携（#80）。DB パスワード / SSH パスフレーズ / SSH パスワード / AI API キーを 1Password のシークレット参照（`op://vault/item/field`）から取得できる。取得した値は Windows 資格情報マネージャーに保存され、以降はそこから読まれるため 1Password CLI が呼ばれるのはマシン毎に 1 回だけ
- 1Password のアイテム / フィールドを一覧から選ぶ参照ピッカー（#80）。参照を手で貼り付ける必要がなく、フィールドを選ぶと値の取得まで自動で実行される。設定ウィンドウと AI 設定モーダルの両方から利用可能

### Changed
- 接続の同期で、SSH 秘密鍵と SSL の CA 証明書の**ファイルパスを同期対象から除外**した（#80）。マシンごとに置き場所が異なるため。同期ファイル経由で他マシンのパスがローカル設定を上書きすることはなくなる
- 依存関係を更新（tokio 1.53.0 / russh 0.62.2 / bollard 0.21.0 / reqwest 0.13.4 ほか）

### Fixed
- 接続の同期で、別マシンの SSH 秘密鍵 / CA 証明書のパスがローカルの設定を上書きしてしまう問題（#80）
- 同期ファイルを手で編集することで、保存済みパスワードの削除フラグ（`clear_*`）を注入できた問題（#80）
- `tauri-action` v1.0.0 の破壊的変更により `latest.json` がリリースに添付されず、セルフアップデータが動作しなくなる問題

### Security
- Dependabot alert の解消（serde_with 3.21.0 / GHSA-7gcf-g7xr-8hxj、cmov 0.5.4 / GHSA-3rjw-m598-pq24）

## [0.6.0] - 2026-07-03

### Added
- ユーザーマニュアル（`docs/manual/`、機能別・日本語）とアプリ内マニュアルビューア（`F1` / ヘルプメニュー / 各画面の `?` ボタンから該当ページへ直接ジャンプ）(#46)
- 接続プロファイルの外部 JSON 同期（Dropbox 等のパス指定で複数マシン共有）(#47)
- QuickOpen コマンドパレット（`Ctrl+P`: テーブル名 fuzzy / `@` タブ切替 / `>` SQL 履歴）(#44)
- 長時間クエリ（5 秒超）完了のデスクトップ通知（非フォーカス時、View メニューで ON/OFF）(#43)
- エクスポートの文字コード（UTF-8 / BOM 付き / Shift_JIS / EUC-JP）・改行コード選択とクリップボードコピー (#40)
- SQL タブのクエリ結果ページングと全行エクスポート (#41)
- query タブのコンテキストメニュー（閉じる / 他を閉じる / 右側を閉じる / すべて閉じる）(#42)
- ウィンドウ状態（サイズ・位置・最大化）の保存 / 復元（dev とインストール版は identifier で分離）(#42)
- SECURITY.md（脆弱性報告ポリシー）(#28)

### Changed
- AI アシストのモデルリストを現行モデルに更新（Claude Sonnet 5 / Haiku 4.5 / Opus 4.8、GPT-5.4 / 5.4 Mini / 5.4 Nano / 5.5、Gemini 3.5 Flash / 3.1 Flash-Lite / 3.1 Pro）(#71)
- 削除確認などのダイアログをカスタム UI 化（Enter / Escape 操作対応）(#42)
- `F5` / `Ctrl+R` による WebView リロードを抑止 (#42)
- CI: Biome による UI JavaScript の lint を導入 (#45)、cargo audit を週次実行化

### Fixed
- AI 設定モーダルが AI アシストモーダルの背後に開いてしまう問題 (#71)
- URL オープンを `cmd /c start` 経由から `tauri-plugin-opener`（ShellExecuteW）に変更（コマンドインジェクション対策）
- セキュリティ: 依存関係を更新（russh 0.61.2 / openssl 0.10.81 / tauri 2.11.5 ほか GHSA / RUSTSEC 対応）

## [0.5.5] - 2026-04-25

### Changed
- tokio 1.50.0 → 1.51.1
- russh 0.58.1 → 0.60.0（aws-lc-rs 脆弱性修正・rekey 後のチャネル EOF/CLOSE replay 修正含む）
- tauri-plugin-updater 2.10.0 → 2.10.1（updater パッケージのファイル拡張子保持）
- CI: softprops/action-gh-release 2.6.1 → 3.0.0（Node 24 対応）

### Fixed
- セキュリティ: openssl 0.10.75 → 0.10.78（`Deriver::derive` バッファオーバーフロー / `digest_final` OOB write / AES key wrap 境界チェック / PSK・cookie トランポリンの未チェックコールバック長 / PEM パスワードコールバックの OOB read）
- セキュリティ: rustls-webpki 0.103.10 → 0.103.13（不正な CRL BIT STRING での DoS panic / name constraint 検証）
- セキュリティ: rand 0.8.5 → 0.8.6、0.10.0 → 0.10.1（カスタムロガー使用時の unsoundness）
- clippy `collapsible_match` 警告を解消（Rust 1.95 で強化された lint）

## [0.5.4] - 2026-03-30

### Added
- テーブルタブにリロードボタンを追加（ページング・ソートリセット付き）
- プライバシーポリシーを追加

### Changed
- 接続一覧のホスト表示を改善（SSH config alias 対応・localhost 省略）
- Partner Center の新アカウントに合わせて MSIX Identity を更新
- CI: dtolnay/rust-toolchain を更新（Rust 1.94.1 パッチリリース対応）

## [0.5.3] - 2026-03-27

### Changed
- 接続一覧のタグ表示をプロファイル名の右に移動し、3行→2行のコンパクト表示に変更
- mysql 27 → 28（MariaDB Parsec プラグイン認証サポート追加）
- russh 0.57.1 → 0.58.1（スループット約21%改善、Windows メモリロック修正、libcrux-sha3 脆弱性修正）
- bollard 0.20.1 → 0.20.2
- CI: tauri-action 0.6.1 → 0.6.2、rust-cache 2.8.2 → 2.9.1、action-gh-release 2.5.0 → 2.6.1

## [0.5.2] - 2026-03-09

### Added
- 起動時にバックグラウンドでアップデートチェックを実行（3秒遅延、更新がある場合はバナーで通知） (#12)
- SQL エディタで `;` 区切りのステートメント単位ハイライト（カーソル位置のステートメント全行を薄青背景で表示） (#11)

### Changed
- bollard 0.18 → 0.20（Docker API クレート、`query_parameters` / `ContainerCreateBody` への移行含む）
- tauri 2.10.2 → 2.10.3
- tokio 1.49.0 → 1.50.0

## [0.5.1] - 2026-03-06

### Changed
- 設定画面の色選択をカラードットからカスタムドロップダウンに変更（色付き■スウォッチ付き、プロファイル名と横並び配置）

## [0.5.0] - 2026-03-04

### Added
- Docker MySQL コンテナ自動検出・ワンクリック接続
  - Docker 上の running MySQL コンテナを自動検出（exposed port 3306 or `musql.enable=true` ラベル）
  - ports バインドなしのコンテナに `alpine/socat` 一時コンテナで TCP トンネルを自動作成
  - Docker Desktop / WSL2 dockerd 対応（名前付きパイプ + TCP フォールバック）
  - 接続時の SSL モード選択（DISABLED / REQUIRED / VERIFY_CA / VERIFY_IDENTITY）
  - 資格情報（user / password / SSL モード）をコンテナ毎に保持
  - `musql.*` ラベルによるカスタマイズ（表示名・user・password・port）
  - アプリ起動時・終了時・切断時にトンネルコンテナを自動クリーンアップ
- Cargo feature `docker`（デフォルト有効）で Docker 関連依存を分離

## [0.4.5] - 2026-03-04

### Added
- SSH パスワード認証サポート（公開鍵認証に加え、パスワード認証を選択可能に）
- パスワード都度入力オプション（MySQL パスワード・SSH パスフレーズ・SSH パスワードそれぞれに「キーリングに保存」チェックボックスを追加）
- 接続時のクレデンシャル入力モーダル（keyring 未保存のパスワードを接続前にプロンプト）

### Changed
- SSH 設定画面に認証方式プルダウン（公開鍵 / パスワード）を追加
- ssh config 参照時は認証方式を公開鍵に固定
- ラベル変更: IdentityFile → 秘密鍵、鍵 → 公開鍵

## [0.4.1] - 2026-03-04

### Changed
- russh を 0.57.1 に更新（デッドロック修正・keepalive 修正）
- reqwest を 0.13 に更新

### Other
- README にバッジ追加（CI・Rust・Tauri・Windows）

## [0.4.0] - 2026-03-04

### Added
- AI アシスト（チャット形式モーダル）
  - 自然言語でプロンプト → AI が SQL を生成
  - チャット履歴を DB 毎に保持（最大 50 件）
  - 生成 SQL のコピー / エディタ挿入ボタン
  - Claude / ChatGPT / Gemini 対応（旧ゴーストテキスト補完を置換）
- タブのドラッグ並び替え（マウスイベントベース）
- テーブルタブ（Data/Structure）の永続化・復元
- SQL タブ番号の再利用（閉じた番号を再割当）と SQL 内容の復元
- CodeMirror アクティブ行ハイライト
- 接続ボタンでプロファイルを自動保存してから接続（新規プロファイルでも即接続可能）

### Changed
- 設定画面を 1 カード化、操作ボタンを上部に配置
- メイン画面の空状態ナビ・マージン調整
- アプリ identifier を `jp.co.communitylinks.musql` に変更

## [0.3.1] - 2026-03-02

### Added
- Windows Store ビルドバリアント（`self-updater` feature gate で分離）
- MSIX パッケージングパイプライン（Microsoft Store 提出用）

## [0.3.0] - 2026-02-28

### Added
- AI クエリ補完（Claude / ChatGPT / Gemini 対応）
  - 入力停止後にインラインでSQL候補をゴースト表示（Tab で確定、Esc で破棄）
  - スキーマ情報を自動取得しプロンプトに含めて精度向上
  - API キーは Windows Credential Manager で安全保存
  - チェックボックスで機能の ON/OFF 切替
  - AI 設定モーダル（プロバイダ・モデル・API キー）

### Fixed
- 接続一覧が多い場合にウィンドウ全体がスクロールする問題を修正（リスト内スクロールに変更）
- スクロールバーをスリムなデザインに統一

## [0.2.0] - 2026-02-26

### Changed
- アップデートチェックを起動時の自動実行からメニュー手動実行に変更
  - Help メニューに「アップデートを確認...」を追加
  - 更新がない場合は「最新バージョンです。」と表示

## [0.1.0] - 2025-06-15

### Added
- MySQL 接続（ホスト・ポート・ユーザー・パスワード・データベース選択）
- SSH 踏み台接続（russh 純 Rust 実装、SSH Agent / ~/.ssh/config 対応）
- SSH 秘密鍵パスフレーズの keyring 保存
- SSL 接続（DISABLED / REQUIRED / VERIFY_CA / VERIFY_IDENTITY）
- 接続プール（同一設定の自動再利用）
- SQL エディタ（CodeMirror 5、シンタックスハイライト、補完、エラー箇所表示）
- マルチ SQL タブ
- SQL 整形（sql-formatter）
- クエリキャンセル（KILL QUERY）
- 行詳細モーダル（JSON 自動整形）
- カラムソート（ASC / DESC / なし 3 ステート）
- BLOB/TEXT 切り詰め表示（トグル可能）
- データエクスポート（CSV / TSV / SQL）
- パスワード安全保存（Windows Credential Manager）
- プロファイル管理（グループ・色・タグ・ドラッグ＆ドロップ）
- プロファイルのインポート/エクスポート（JSON、重複検出付き）
- ダークモード（システム追従 + 手動切替）
- 日英切替（i18n）
- ネイティブメニュー（ハンバーガーメニュー + キーボードショートカット）
- アプリ内自動更新（NSIS インストーラー + Ed25519 署名）
- GitHub Actions CI/CD（cargo check + リリースビルド）

[0.13.2]: https://github.com/kan/musql/releases/tag/v0.13.2
[0.13.1]: https://github.com/kan/musql/releases/tag/v0.13.1
[0.13.0]: https://github.com/kan/musql/releases/tag/v0.13.0
[0.12.0]: https://github.com/kan/musql/releases/tag/v0.12.0
[0.11.1]: https://github.com/kan/musql/releases/tag/v0.11.1
[0.11.0]: https://github.com/kan/musql/releases/tag/v0.11.0
[0.10.1]: https://github.com/kan/musql/releases/tag/v0.10.1
[0.10.0]: https://github.com/kan/musql/releases/tag/v0.10.0
[0.9.0]: https://github.com/kan/musql/releases/tag/v0.9.0
[0.8.0]: https://github.com/kan/musql/releases/tag/v0.8.0
[0.7.1]: https://github.com/kan/musql/releases/tag/v0.7.1
[0.7.0]: https://github.com/kan/musql/releases/tag/v0.7.0
[0.6.0]: https://github.com/kan/musql/releases/tag/v0.6.0
[0.5.5]: https://github.com/kan/musql/releases/tag/v0.5.5
[0.5.4]: https://github.com/kan/musql/releases/tag/v0.5.4
[0.5.3]: https://github.com/kan/musql/releases/tag/v0.5.3
[0.5.2]: https://github.com/kan/musql/releases/tag/v0.5.2
[0.5.1]: https://github.com/kan/musql/releases/tag/v0.5.1
[0.5.0]: https://github.com/kan/musql/releases/tag/v0.5.0
[0.4.5]: https://github.com/kan/musql/releases/tag/v0.4.5
[0.4.1]: https://github.com/kan/musql/releases/tag/v0.4.1
[0.4.0]: https://github.com/kan/musql/releases/tag/v0.4.0
[0.3.1]: https://github.com/kan/musql/releases/tag/v0.3.1
[0.3.0]: https://github.com/kan/musql/releases/tag/v0.3.0
[0.2.0]: https://github.com/kan/musql/releases/tag/v0.2.0
[0.1.0]: https://github.com/kan/musql/releases/tag/v0.1.0
