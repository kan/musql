# テスト方針

## 何をどこで担保するか
- **Rust のユニットテスト**（`just test`）が自動テストの本体。`src-tauri/src/main.rs` 末尾の `mod tests`、`onepassword.rs` の `mod tests`、`docker/discovery.rs` の `mod tests`、`app_log.rs` の `mod tests`、`redis_client.rs` の `mod tests`、`sqlite_client.rs` の `mod tests`、`postgres_client.rs` の `mod tests`、`tableplus.rs` の `mod tests`、`toast.rs` の `mod tests`、`vdesk.rs` の `mod tests`、`sync_folder.rs` の `mod tests` に置く。純関数（プロファイルのサニタイズ、同期の merge、AI プロンプト組み立て、op の出力パース、Docker ラベルの正規化、ログの間引きと整形）を対象にする。SQLite はサーバーが要らないので、`sqlite_client.rs` のテストは実際に SQLite を動かす（メモリ上の DB と、一時ディレクトリに作って消すファイル）。CI でも回る。
- **ドキュメントと実装の乖離**は `src-tauri/src/docs_consistency.rs` が見る（#115。`just check-docs` で単独実行、`just test` にも含まれる）。`main.rs` から `#[cfg(test)]` で取り込むユニットテストにしてある。`tests/` ディレクトリを作って統合テストにしないこと（cargo が本体の `musql.exe` までビルドし、`just dev` の起動中はその exe がロックされていて失敗する）。「実在する」は git に聞く（追跡中、または未追跡で ignore されていないファイル）。ディスクを見ると、生成物や ignore 済みのファイルのせいで手元だけ通って CI で落ちる。開発ノートが挙げるパスとシンボルの実在、ヘルプボタンのアンカー、マニュアルの画像とリンクを照合する。見出しの slug は `ui/manual.js` の `makeSlugger` と同じ規則を持つので、あちらを変えたらテストの `heading_slugs` も合わせる（テストが自動で知らせるのは slug の文字クラスを変えたときだけ。見出しやコードフェンスの判定、`stripInline`、重複時の連番を変えたときは手で合わせる）。
- **依存のライセンス一覧**（`ui/credits.json`、#119）は `scripts/credits.mjs` が作る（`just credits`）。**作り直すのはリリース PR**（#149。CLAUDE.md の「リリース PR（tagpr）」）。依存を更新する PR では作り直さない。対象は、リリースするターゲット（`x86_64-pc-windows-msvc`）と既定の feature で musql から通常の依存でたどれるクレートと、手で並べた vendor の分（`scripts/vendored.json`）。
  - 依存との照合は `just check-credits`（`scripts/credits.mjs --check`）。`just test` と CI には入れない（dependabot の PR がクレートを足すと落ち、直すには dependabot のブランチへ push するしかなくなるため）。**クレートについて比べるのは名前とライセンス名だけで、版は比べない**。vendor の分は版も比べる（dependabot が触らないため）
  - `src-tauri/src/credits.rs` の `vendored_list_covers_what_is_vendored` は `just test` で回る。`ui/lib/` 直下のディレクトリすべてに `scripts/vendored.json` の項目とライセンスファイルがあること、CodeMirror の版が vendor のファイルの先頭と合っていること、`ui/credits.json` の vendor の項目が一覧どおりであることを見る
  - **リリースするターゲットを増やす、または `default` に入らない feature を足すときは、`scripts/credits.mjs` の `TARGET` と依存のたどり方を合わせる**（合わせないと、その分の依存が一覧から漏れ、照合も同じたどり方なので落ちない）
  - `scripts/credits.mjs` は musql も依存もビルドしない（`cargo metadata` と SPDX の標準文の取得だけ）。リリース PR の一覧は `tagpr.yml` の `credits` ジョブ（読み取りの権限だけ）が作り、書き込みの権限を持つ tagpr のジョブへ artifact で渡す（kan/tagpr-scripts#6）。ビルドやテストを呼ぶ形に戻さないこと
- **GUI の挙動は自動テストで担保しない**。接続・タブ操作・メニューは実際に `just dev` で触って確認する。コミット前にユーザーの動作確認 OK を取るのはこのため（CLAUDE.md「Git workflow」参照）。
- **UI の静的検査**は Biome（`just lint-ui`）のみ。JS のユニットテストは持たない（Node.js を要求しない方針のため）。

## マニュアルのスクリーンショット
- **撮影は `src-tauri/src/screenshots.rs` が行う**（`just screenshots-build` → `just screenshots`、CI は `screenshots.yml` をリリース PR のブランチで手で起動する）。Cargo の `screenshots` feature を付けたビルドで、環境変数 `MUSQL_SCREENSHOTS_OUT` があるときだけ動く。`SHOTS` の順に各ウィンドウのページへ JS を流して画面を整え（`WebviewWindow::eval`。ページは `screenshots:done` のイベントで終わりを返す）、WebView2 の `CapturePreview` でページを PNG にする。撮り終えたらアプリが終了し、失敗すれば終了コードが 1 になる。**WebdriverIO（pike の方式）にしないこと**（Node.js の依存が要り、複数のウィンドウを扱うのも手間が増えるため）。
- **配布するビルドに入れないこと**（feature は既定で外してある。撮影用のビルドは identifier が `.screenshots`、更新機能も外す。更新のバナーが写らないように）。撮影の前処理（`PRELUDE`）は、撮影 1 回につき 1 回だけ localStorage の `musql:` のキーを消し、日本語とダークテーマにする。プロファイルは撮影がフィクスチャを書き込む（`Step::Profiles`）。撮るマシンで変わるもの（Docker のコンテナ、同期フォルダ、1Password や AI のキーの有無）は、ページの `safeInvoke` を差し替えて決まった値を返す（`__shot.mock`）。**撮影のための分岐を本番のコマンドに足さないこと**（差し替えは `screenshots.rs` の中で済ませる）。
- 表示倍率は 1.5（Windows の 150%）にそろえる。撮影用の設定 `tauri.screenshots.conf.json` が WebView2 に `--force-device-scale-factor=1.5` を渡し、撮影はウィンドウの大きさを `tauri.conf.json` の値の 1.5 倍（物理ピクセル）に合わせる。`devicePixelRatio` と画像の寸法が合わなければ失敗させる（違う絵を黙って撮らないため）。**`tauri.conf.json` のウィンドウを変えたら `tauri.screenshots.conf.json` も合わせる**（設定の結合は配列を丸ごと置き換える。テスト `screenshot_config_repeats_the_windows` が照合する）。
- 撮れるのはページの中だけで、ウィンドウの枠（タイトルバー）は写らない。データは `docs/manual/fixtures/` のプロファイルと MySQL を使う。撮った画像は `artifacts/screenshots/` に出る。`docs/manual/img/` へは `just screenshots-sync` が同じ名前のファイルへ写す（マニュアルにある画像が 1 枚でも撮れていなければ、何も写さずに落ちる）。CI の `commit: true` は、写した結果をリリース PR のブランチへコミットする（#149。中身はリリース PR の画面で確かめる）。

## 外部プロセス・ネットワークに触るテスト
- 実 `op` CLI を叩くテストは `#[ignore]` を付ける。実行は `just test-ignored`。CI では回さない（1Password の認証が要るため）。
- MySQL / Redis / SSH / Docker に実接続するテストは、**CI で回るテストとしては書かない**（手元の環境差で落ちるため）。
- 実接続を確かめたいときは `src-tauri/src/verify.rs` の検証テストを使う（#117）。`just verify-ssh` / `just verify-mysql` / `just verify-docker` / `just verify-redis`（Redis は試験用のキーを書き込んで最後に消すので、試験用のサーバーに向ける） / `just verify-postgres`（#96。一時テーブルしか作らない）。`#[ignore]` 付きで、接続先と資格情報は環境変数（`MUSQL_VERIFY_*`。一覧はファイル内のコメント）で渡す。**環境変数が無ければ「skipped」と出して成功する**ので、`just test-ignored` でまとめて回しても落ちない。russh / mysql / postgres / bollard / redis を更新したら、GUI を起動する前にこれで確かめる。
  - 検証バイナリ（`src/bin/verify_*.rs`）にしないこと。musql は実行ファイルだけのクレートなので、別の実行ファイルからは `main.rs` の接続処理を呼べない（先にライブラリへの分割が要る）。テストなら `start_ssh_tunnel` や `run_connection_test` をそのまま呼べる。
  - 接続先やパスワードをリポジトリに書かない。出力にもパスワードを出さない。

## 消してはいけないテスト
- `parse_fields_drops_secret_values`（`onepassword.rs`）。`op item get` の応答に含まれる秘密値が WebView に渡らないことを、serde が未知フィールドを捨てる挙動として固定している。`OpField` / `RawField` に `value` を足すと壊れる。
- `sanitized_store_json_*` / `scrub_incoming_profile_*`（`main.rs`）。同期ファイルにシークレットとマシン固有パスを書き出さない保証。
- `sync_guard_*`。古いバージョンのアプリが新しい設定を上書きしないためのガード（#81）。

## CI（`ci.yml`）
- `check` ジョブ（windows-latest）が `just fmt` / `just clippy` / `just test`、`lint-ui` ジョブ（ubuntu-latest）が `just lint-ui`。ローカルの `just check` と同じ内容。
- `verify-lockfile.yml` が PR と main への push で `gh actions-lock --verify` を回す（#152。CLAUDE.md の「action の固定」）。
- `audit` ジョブは `cargo audit` を push / PR と週次 cron で回す。起票はしない（warning まで大量に issue 化されるため）。抑止する RUSTSEC は `ignore:` に理由コメント付きで並べる。
