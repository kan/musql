(function () {
  var STORAGE_KEY = "musql:lang";

  var LANG = {
    en: {
      // ── Main window ──
      connections: "Connections",
      new_group: "New group",
      new_profile: "New",
      filter_placeholder: "Search connections...",
      host_not_set: "host not set",
      file_not_set: "file not set",
      ctx_open: "Open",
      ctx_settings: "Settings",
      ctx_duplicate: "Duplicate",
      ctx_delete: "Delete",
      ctx_add_setting: "Add profile",
      ctx_rename: "Rename",
      confirm_delete_profile: "Delete this profile?",
      prompt_group_name: "Enter group name:",
      prompt_rename_group: "New group name:",
      confirm_delete_group: "Delete this group?\n(Profiles inside will be moved to root)",
      empty_state_msg: "No connections yet",
      empty_state_btn: "New Connection",

      // ── Settings window ──
      settings_heading: "Settings",
      connection_profile: "Connection profile",
      general: "General",
      profile_name: "Profile name",
      color: "Color",
      color_none: "None",
      tags: "Tags",
      add_tag_placeholder: "Add tag...",
      mysql: "DB Settings",
      db_engine: "DB Engine",
      host: "Host",
      port: "Port",
      database: "Database",
      redis_db_number: "DB Number",
      redis_default_user: "Empty: the default user",
      redis_db_placeholder: "0 (default)",
      sqlite_file: "Database file",
      user: "User",
      password: "Password",
      ssl_mode: "SSL Mode",
      ssl_mode_unknown: "{name} (unknown: choose another)",
      redis_server_label: "Redis {version} · DB {db}",
      redis_refresh: "Refresh",
      redis_pattern_placeholder: "Part of a key name, or a pattern (user:*)",
      redis_load_more: "Load more",
      redis_no_keys: "No keys",
      redis_cli: "CLI",
      redis_cli_placeholder: "Enter a command (Up / Down for history)",
      redis_type: "Type",
      redis_no_expiry: "no expiry",
      redis_ttl_value: "{n} s (until {at})",
      redis_length: "Length",
      redis_copy_head: "Copy the first 1 MiB",
      redis_switch_db: "Switch database",
      redis_db_item: "DB {db} ({keys} keys)",
      redis_help_hint: "Main commands (click to start a line). Tab completes a command name; Up / Down pick a suggestion.",
      redis_memory: "Memory",
      redis_bytes: "{n} bytes",
      redis_size: "Size",
      redis_truncated: "Showing the first {shown} of {total}.",
      redis_string_truncated: "Showing the first 1 MiB.",
      redis_binary_value: "The value is binary. Bytes that are not text are shown as \\xHH, as redis-cli shows them.",
      redis_key_gone: "This key no longer exists.",
      redis_unsupported_type: "Values of the type {kind} cannot be shown here. Use the CLI tab.",
      redis_confirm_danger: "{command} acts on the whole server (or blocks it while it runs). Run it?",
      redis_cancelled: "(not run)",
      redis_connecting: "Connecting...",
      redis_not_connected: "Not connected.",
      db_engine_unknown: "{name} (not supported by this version)",
      ca_certificate: "CA Certificate",
      ssh_via: "SSH",
      ssh_bastion: "SSH Bastion",
      enable: "Enable",
      config_host: "Config Host",
      config_host_manual: "(manual)",
      ssh_config_load: "Load from ssh config",
      ssh_config_ref: "Referencing ssh config ({name})",
      ssh_config_clear: "Clear",
      ssh_config_select: "Select SSH Config Host",
      identity_file: "Private Key",
      ssh_passphrase: "Passphrase",
      ssh_passphrase_saved_placeholder: "(saved - leave blank to keep)",
      browse: "Browse...",
      test_connection: "Test",
      connect: "Connect",
      save: "Save",
      cancel: "Cancel",
      ok: "OK",
      delete: "Delete",
      connecting: "connecting...",
      profile_name_required: "profile name is required",
      password_saved_placeholder: "(saved - leave blank to keep)",
      clear_password: "Clear saved password",
      clear_ssh_passphrase: "Clear saved passphrase",
      password_cleared: "(will be cleared on save)",
      ssh_passphrase_cleared: "(will be cleared on save)",
      ssh_auth_method: "Auth Method",
      ssh_auth_key: "Public Key",
      ssh_auth_password: "Password",
      ssh_password_label: "Password",
      ssh_password_saved_placeholder: "(saved - leave blank to keep)",
      clear_ssh_password: "Clear saved SSH password",
      ssh_password_cleared: "(will be cleared on save)",
      save_to_keyring: "Save to keyring",
      op_ref_placeholder: "op://vault/item/field",
      op_fetch: "Fetch from 1Password",
      op_fetching: "Fetching from 1Password…",
      op_fetched: "Fetched from 1Password. Save to store it in the keyring.",
      op_browse: "Browse 1Password…",
      op_pick_item: "Select 1Password item",
      op_pick_field: "Select field",
      op_filter_items: "Search items…",
      op_filter_fields: "Filter fields…",
      op_back_to_items: "Back",
      op_refresh: "Reload",
      op_loading: "Loading from 1Password…",
      op_loading_items: "Loading items from 1Password… (the first load takes ~10s; 1Password may ask for approval)",
      op_no_items: "No matching items",
      op_no_fields: "No referenceable fields",
      op_more_items: "Showing the first {n}. Narrow the search.",
      enter_credentials: "Enter Credentials",
      select_ca_cert: "Select CA Certificate",
      select_identity_file: "Select Identity File",
      select_sqlite_file: "Select SQLite Database File",
      profile_name_placeholder: "e.g. prod/analytics",
      optional: "optional",

      // ── Query window ──
      select_database: "Select Database",
      db_switch_title: "Switch DB",
      add_sql_tab_title: "Add SQL tab",
      tab_close: "Close",
      tab_close_others: "Close Others",
      tab_close_right: "Close to the Right",
      tab_close_all: "Close All",
      quickopen_placeholder: "Search tables…  (@ tabs, > history, ? help)",
      quickopen_no_results: "No results",
      quickopen_help_tables: "Open a table",
      quickopen_help_tabs: "Switch open tab",
      quickopen_help_history: "Insert from SQL history",
      loading: "Loading...",
      reload: "Reload",
      running: "Running...",
      query_cancelled: "Query cancelled.",
      zero_rows: "0 rows",
      rows_range: "Rows {from}\u2013{to} of {total}",
      n_columns: "{n} columns",
      n_rows: "{n} rows",
      affected_rows: "Affected rows: {n}",
      notify_query_rows: "Query finished · {n} rows",
      notify_query_ok: "Query finished",
      notify_query_failed: "Query failed",
      row_detail: "Row Detail",
      edit_cell: "Edit value",
      edit_set_null: "Set to NULL",
      edit_set_empty: "Set to empty string",
      edit_revert: "Revert this change",
      edit_save: "Save changes ({n})",
      edit_discard: "Discard",
      edit_discard_confirm: "Discard the changes you have not saved?",
      edit_review_title: "Save changes",
      edit_review_note: "These statements run in one transaction. If any of them fails, nothing is saved.",
      edit_review_no_transactions: "This table's storage engine has no transactions: if a statement fails, the ones run before it stay saved.",
      edit_run: "Run",
      edit_saved: "{n} rows saved.",
      edit_saved_missing: "{n} rows saved. {missing} rows did not change: the row was gone, or already held the value.",
      edit_not_editable: "Only tables with a primary key can be edited.",
      edit_row: "Edit",
      edit_row_apply: "Apply",
      image_show_text: "Show as text",
      image_show_image: "Show image",
      image_too_large: "This image ({size}) is too large to preview.",
      image_truncated: "This image is not previewed: the value is cut off.",
      prev: "Prev",
      next: "Next",
      truncate: "Truncate",
      truncate_title: "Truncate BLOB/TEXT columns",
      schema: "Structure",
      schema_suffix: "(schema)",
      data: "Data",
      indexes: "Indexes",
      export: "Export",
      history: "History",
      no_history: "(no history)",
      history_open: "Open in new tab",
      format: "Format",
      run_this_line: "Run this line",
      run_all: "Run all",
      place_cursor_hint: "Place the cursor on the statement you want to execute.",
      csv_current: "CSV (current)",
      tsv_current: "TSV (current)",
      csv_all: "CSV (all rows)",
      tsv_all: "TSV (all rows)",
      sql_all: "SQL (all rows)",
      markdown_schema: "Markdown",

      // ── Export options (#40) ──
      export_options_title: "Export",
      export_charset: "Encoding",
      export_newline: "Line ending",
      export_save_file: "Save",
      export_copy_clipboard: "Copy",
      export_copied: "Copied to clipboard",
      export_failed: "Export failed: {msg}",

      // ── Import/Export ──
      export_profiles_title: "Export profiles",
      import_profiles_title: "Import profiles",
      sync_settings: "Sync Connections",
      sync_desc: "Mirror connection profiles to a JSON file in a synced folder (Dropbox / OneDrive, etc.) to share them across machines. Leave empty to disable. Passwords stay local (keyring) and are never written.",
      sync_folders_label: "Synced folders on this PC",
      sync_folders_none: "No OneDrive or Dropbox folder was found. Enter the path of the sync file below.",
      sync_folders_hint: "Pick the same folder on every PC to share one sync file.",
      sync_service_onedrive: "OneDrive",
      sync_service_onedrive_business: "OneDrive (work or school)",
      sync_service_dropbox: "Dropbox",
      sync_service_dropbox_business: "Dropbox (team)",
      sync_recommended: " (recommended)",
      sync_file_exists: "Sync file found (set up on another PC)",
      sync_path_label: "Sync file path",
      sync_browse: "Browse…",
      sync_import_now: "Import now",
      sync_export_now: "Export now",
      sync_imported: "Imported from sync file.",
      sync_exported: "Exported to sync file.",
      sync_disabled: "Sync is disabled (no path set).",
      sync_blocked_newer: "The sync file was written by a newer version of muSQL. Skipped writing to avoid overwriting its newer settings. Update this machine, then try again.",
      confirm_include_passwords: "Include passwords in the export file?",
      import_success: "{n} profile(s) imported.",
      import_conflicts: "Found {groups} duplicate group(s) and {profiles} duplicate profile(s).\nOverwrite existing? (Cancel = add as new)",
      import_skipped: "Not imported (a kind muSQL does not connect to):\n{names}",
      import_tableplus_passwords: "Passwords are not imported from TablePlus. You will be asked for them when connecting.",

      // ── Update ──
      update_available: "Update v{version} available",
      update_install: "Update & Restart",
      update_installing: "Installing...",
      check_update: "Check for Updates...",
      no_update_available: "You are using the latest version.",

      // ── Manual viewer ──
      manual_back: "Back",
      manual_toc: "Contents",
      manual_reload: "Reload",
      manual_open_github: "Open on GitHub",
      manual_loading: "Loading...",
      manual_load_error: "Failed to load the manual. Check your network connection.",
      help_open_manual: "Open manual",

      // ── About ──
      about_licenses: "Open source licenses",
      about_licenses_note: "muSQL is built with the following open source software. Select an entry to read its license.",
      about_filter: "Filter by name or license",
      about_count: "{shown} of {total}",
      about_standard_text: "Standard license text; the package does not ship its own.",
      about_contributors: "the {name} contributors",
      about_authors: "Authors: {authors}",
      about_load_error: "Could not load the license list.",

      // ── AI ──
      ai_settings: "AI Settings",
      ai_provider: "Provider",
      ai_model: "Model",
      ai_api_key: "API Key",
      ai_requesting: "Requesting...",
      ai_not_configured: "AI is not configured. Please set up the provider and API key.",
      ai_assist: "AI Assist",
      ai_assist_placeholder: "Ask AI to write SQL...",
      ai_assist_send: "Send",
      copy: "Copy",
      ai_assist_insert: "Insert",
      redis_ai_placeholder: "Ask AI to write Redis commands...",
      redis_ai_insert: "Put in CLI",
      redis_ai_empty: "Ask AI to write redis-cli commands. It is told the key names and types, not the values. A command goes into the CLI input and runs only when you press Enter.",
      ai_assist_clear: "Clear chat",
      ai_assist_empty: "Ask AI to generate SQL queries based on your database schema. Describe what you need in natural language.",

      // ── Docker ──
      docker_btn_title: "Docker containers",
      docker_modal_heading: "Docker Containers",
      docker_no_containers: "No MySQL containers found.",
      docker_creating_tunnel: "Creating tunnel...",
      docker_connect_credentials: "Connect to Container",
      docker_close: "Close",

      // ── Common ──
      toggle_dark_mode: "Toggle dark mode",
      toggle_language: "Switch language",
    },
    ja: {
      // ── メイン画面 ──
      connections: "接続一覧",
      new_group: "新規グループ",
      new_profile: "新規",
      filter_placeholder: "接続先を検索...",
      host_not_set: "ホスト未設定",
      file_not_set: "ファイル未設定",
      ctx_open: "開く",
      ctx_settings: "設定",
      ctx_duplicate: "複製",
      ctx_delete: "削除",
      ctx_add_setting: "設定を追加",
      ctx_rename: "リネーム",
      confirm_delete_profile: "このプロファイルを削除しますか？",
      prompt_group_name: "グループ名を入力してください:",
      prompt_rename_group: "新しいグループ名:",
      confirm_delete_group: "このグループを削除しますか？\n（中のプロファイルはルートに移動します）",
      empty_state_msg: "接続先がありません",
      empty_state_btn: "新規接続",

      // ── 設定画面 ──
      settings_heading: "設定",
      connection_profile: "接続プロファイル",
      general: "全般",
      profile_name: "プロファイル名",
      color: "色",
      color_none: "なし",
      tags: "タグ",
      add_tag_placeholder: "タグを追加...",
      mysql: "DB設定",
      db_engine: "DBエンジン",
      host: "ホスト",
      port: "ポート",
      database: "データベース名",
      redis_db_number: "DB 番号",
      redis_default_user: "空なら既定のユーザー（default）",
      redis_db_placeholder: "0（既定）",
      sqlite_file: "データベースファイル",
      user: "ユーザー",
      password: "パスワード",
      ssl_mode: "SSL モード",
      ssl_mode_unknown: "{name}（不明な値。別のモードを選んでください）",
      redis_server_label: "Redis {version} · DB {db}",
      redis_refresh: "再読み込み",
      redis_pattern_placeholder: "キー名の一部、またはパターン（user:*）",
      redis_load_more: "さらに読み込む",
      redis_no_keys: "キーがありません",
      redis_cli: "CLI",
      redis_cli_placeholder: "コマンドを入力（↑↓ で履歴）",
      redis_type: "型",
      redis_no_expiry: "期限なし",
      redis_ttl_value: "{n} 秒（{at} まで）",
      redis_length: "長さ",
      redis_copy_head: "先頭 1 MiB をコピー",
      redis_switch_db: "データベースを切り替える",
      redis_db_item: "DB {db}（{keys} キー）",
      redis_help_hint: "主なコマンド（クリックで入力欄に入ります）。Tab でコマンド名を補完し、↑↓ で候補を選びます。",
      redis_memory: "メモリ",
      redis_bytes: "{n} バイト",
      redis_size: "件数",
      redis_truncated: "全 {total} 件のうち、先頭の {shown} 件を表示しています。",
      redis_string_truncated: "先頭の 1 MiB を表示しています。",
      redis_binary_value: "バイナリの値です。文字として読めないバイトは、redis-cli と同じく \\xHH で表示しています。",
      redis_key_gone: "このキーはもうありません。",
      redis_unsupported_type: "{kind} 型の値はここでは表示できません。CLI タブを使ってください。",
      redis_confirm_danger: "{command} はサーバー全体に作用します（または実行中にサーバーを止めます）。実行しますか？",
      redis_cancelled: "（実行しませんでした）",
      redis_connecting: "接続しています…",
      redis_not_connected: "接続していません。",
      db_engine_unknown: "{name}（この版では使えません）",
      ca_certificate: "CA 証明書",
      ssh_via: "SSH経由",
      ssh_bastion: "SSH 踏み台",
      enable: "有効",
      config_host: "Config Host",
      config_host_manual: "（手動）",
      ssh_config_load: "ssh configから情報を読み込む",
      ssh_config_ref: "ssh config ({name}) を参照",
      ssh_config_clear: "解除",
      ssh_config_select: "SSH Config Host を選択",
      identity_file: "秘密鍵",
      ssh_passphrase: "パスフレーズ",
      ssh_passphrase_saved_placeholder: "（保存済み - 変更しない場合は空欄）",
      browse: "Browse...",
      test_connection: "接続テスト",
      connect: "接続",
      save: "保存",
      cancel: "キャンセル",
      ok: "OK",
      delete: "削除",
      connecting: "接続中...",
      profile_name_required: "プロファイル名は必須です",
      password_saved_placeholder: "（保存済み - 変更しない場合は空欄）",
      clear_password: "保存済みパスワードを削除",
      clear_ssh_passphrase: "保存済みパスフレーズを削除",
      password_cleared: "（保存時に削除されます）",
      ssh_passphrase_cleared: "（保存時に削除されます）",
      ssh_auth_method: "認証方式",
      ssh_auth_key: "公開鍵",
      ssh_auth_password: "パスワード",
      ssh_password_label: "パスワード",
      ssh_password_saved_placeholder: "（保存済み - 変更しない場合は空欄）",
      clear_ssh_password: "保存済みSSHパスワードを削除",
      ssh_password_cleared: "（保存時に削除されます）",
      save_to_keyring: "キーリングに保存",
      op_ref_placeholder: "op://vault/item/field",
      op_fetch: "1Password から取得",
      op_fetching: "1Password から取得しています…",
      op_fetched: "1Password から取得しました。保存するとキーリングに格納されます。",
      op_browse: "1Password から選ぶ…",
      op_pick_item: "1Password のアイテムを選択",
      op_pick_field: "フィールドを選択",
      op_filter_items: "アイテムを検索…",
      op_filter_fields: "フィールドを絞り込み…",
      op_back_to_items: "戻る",
      op_refresh: "再読み込み",
      op_loading: "1Password から読み込んでいます…",
      op_loading_items: "1Password のアイテム一覧を読み込んでいます…（初回は10秒ほどかかります。1Password の承認を求められることがあります）",
      op_no_items: "一致するアイテムがありません",
      op_no_fields: "参照できるフィールドがありません",
      op_more_items: "先頭 {n} 件を表示しています。検索して絞り込んでください。",
      enter_credentials: "認証情報を入力",
      select_ca_cert: "CA 証明書を選択",
      select_identity_file: "Identity ファイルを選択",
      select_sqlite_file: "SQLite のデータベースファイルを選択",
      profile_name_placeholder: "例: prod/analytics",
      optional: "任意",

      // ── クエリ画面 ──
      select_database: "データベースを選択",
      db_switch_title: "DB 切替",
      add_sql_tab_title: "SQL タブ追加",
      tab_close: "閉じる",
      tab_close_others: "他を閉じる",
      tab_close_right: "右側を閉じる",
      tab_close_all: "すべて閉じる",
      quickopen_placeholder: "テーブル検索…  (@ タブ, > 履歴, ? ヘルプ)",
      quickopen_no_results: "該当なし",
      quickopen_help_tables: "テーブルを開く",
      quickopen_help_tabs: "開いているタブを切替",
      quickopen_help_history: "SQL 履歴から挿入",
      loading: "読み込み中...",
      reload: "再読み込み",
      running: "実行中...",
      query_cancelled: "クエリがキャンセルされました。",
      zero_rows: "0 件",
      rows_range: "{from}\u2013{to} 件 / {total} 件中",
      n_columns: "{n} カラム",
      n_rows: "{n} 件",
      affected_rows: "影響行数: {n}",
      notify_query_rows: "クエリ完了 · {n} 件",
      notify_query_ok: "クエリ完了",
      notify_query_failed: "クエリが失敗しました",
      row_detail: "行の詳細",
      edit_cell: "値を編集",
      edit_set_null: "NULL にする",
      edit_set_empty: "空文字にする",
      edit_revert: "この変更を取り消す",
      edit_save: "変更を保存（{n}）",
      edit_discard: "破棄",
      edit_discard_confirm: "保存していない変更を破棄しますか？",
      edit_review_title: "変更を保存",
      edit_review_note: "次の SQL を 1 つのトランザクションで実行します。1 つでも失敗したら、何も保存しません。",
      edit_review_no_transactions: "このテーブルのストレージエンジンはトランザクションに対応していません。途中の文が失敗しても、それより前に実行した文の変更は残ります。",
      edit_run: "実行",
      edit_saved: "{n} 行を保存しました。",
      edit_saved_missing: "{n} 行を保存しました。{missing} 行は変わっていません（行が無くなっていたか、すでにその値でした）。",
      edit_not_editable: "編集できるのは主キーのあるテーブルだけです。",
      edit_row: "編集",
      edit_row_apply: "反映",
      image_show_text: "テキストで表示",
      image_show_image: "画像で表示",
      image_too_large: "画像が大きすぎるため（{size}）、プレビューしません。",
      image_truncated: "値が途中までしか読み込まれていないため、画像はプレビューしません。",
      prev: "前へ",
      next: "次へ",
      truncate: "短縮表示",
      truncate_title: "BLOB/TEXT カラムの短縮表示",
      schema: "構造",
      schema_suffix: "（構造）",
      data: "データ",
      indexes: "インデックス",
      export: "ファイル出力",
      history: "履歴",
      no_history: "（履歴なし）",
      history_open: "新しいタブで開く",
      format: "整形",
      run_this_line: "この行を実行",
      run_all: "全て実行",
      place_cursor_hint: "実行するSQLにカーソルを置いてください。",
      csv_current: "CSV（現在の表示）",
      tsv_current: "TSV（現在の表示）",
      csv_all: "CSV（全行）",
      tsv_all: "TSV（全行）",
      sql_all: "SQL（全行）",
      markdown_schema: "Markdown",

      // ── エクスポートオプション (#40) ──
      export_options_title: "エクスポート",
      export_charset: "文字コード",
      export_newline: "改行コード",
      export_save_file: "保存",
      export_copy_clipboard: "コピー",
      export_copied: "クリップボードにコピーしました",
      export_failed: "エクスポートに失敗しました: {msg}",

      // ── インポート/エクスポート ──
      export_profiles_title: "プロファイルをエクスポート",
      import_profiles_title: "プロファイルをインポート",
      sync_settings: "接続の同期",
      sync_desc: "接続プロファイルを同期フォルダ（Dropbox / OneDrive 等）内の JSON ファイルにミラーし、複数マシンで共有します。空欄で無効。パスワードはローカル（keyring）に残り、書き出されません。",
      sync_folders_label: "この PC の同期フォルダ",
      sync_folders_none: "OneDrive と Dropbox のフォルダが見つかりませんでした。下に同期ファイルのパスを入力してください。",
      sync_folders_hint: "どの PC でも同じフォルダを選ぶと、1 つの同期ファイルを共有します。",
      sync_service_onedrive: "OneDrive",
      sync_service_onedrive_business: "OneDrive（職場または学校）",
      sync_service_dropbox: "Dropbox",
      sync_service_dropbox_business: "Dropbox（チーム）",
      sync_recommended: "（おすすめ）",
      sync_file_exists: "同期ファイルあり（ほかの PC で設定済み）",
      sync_path_label: "同期ファイルのパス",
      sync_browse: "参照…",
      sync_import_now: "今すぐ読み込む",
      sync_export_now: "今すぐ書き出す",
      sync_imported: "同期ファイルから読み込みました。",
      sync_exported: "同期ファイルへ書き出しました。",
      sync_disabled: "同期は無効です（パス未設定）。",
      sync_blocked_newer: "同期ファイルはより新しいバージョンの muSQL で書き込まれています。新しい設定を上書きしないよう、書き出しを中止しました。このマシンを更新してから再度お試しください。",
      confirm_include_passwords: "エクスポートファイルにパスワードを含めますか？",
      import_success: "{n} 件のプロファイルをインポートしました。",
      import_conflicts: "重複するグループが {groups} 件、プロファイルが {profiles} 件あります。\n既存の設定を上書きしますか？（キャンセル = 新規として追加）",
      import_skipped: "次の接続は muSQL が対応していない種類のため、取り込みませんでした。\n{names}",
      import_tableplus_passwords: "パスワードは TablePlus から取り込みません。接続するときに入力を求めます。",

      // ── アップデート ──
      update_available: "v{version} へのアップデートがあります",
      update_install: "更新して再起動",
      update_installing: "インストール中...",
      check_update: "アップデートを確認...",
      no_update_available: "最新バージョンです。",

      // ── Manual viewer ──
      manual_back: "戻る",
      manual_toc: "目次",
      manual_reload: "更新",
      manual_open_github: "GitHub で開く",
      manual_loading: "読み込み中...",
      manual_load_error: "マニュアルを読み込めませんでした。ネットワーク接続を確認してください。",
      help_open_manual: "マニュアルを開く",

      // ── About ──
      about_licenses: "オープンソースライセンス",
      about_licenses_note: "muSQL は次のオープンソースソフトウェアを利用しています。項目を選ぶとライセンスの本文を表示します。",
      about_filter: "名前またはライセンスで絞り込み",
      about_count: "{total} 件中 {shown} 件",
      about_standard_text: "ライセンスの標準文です（このパッケージは本文を同梱していません）。",
      about_contributors: "{name} の開発者",
      about_authors: "著作者: {authors}",
      about_load_error: "ライセンスの一覧を読み込めませんでした。",

      // ── AI ──
      ai_settings: "AI 設定",
      ai_provider: "プロバイダ",
      ai_model: "モデル",
      ai_api_key: "API キー",
      ai_requesting: "リクエスト中...",
      ai_not_configured: "AI が設定されていません。プロバイダと API キーを設定してください。",
      ai_assist: "AI アシスト",
      ai_assist_placeholder: "AIにSQLを書いてもらう...",
      ai_assist_send: "送信",
      copy: "コピー",
      ai_assist_insert: "挿入",
      redis_ai_placeholder: "AI に Redis のコマンドを書いてもらう...",
      redis_ai_insert: "CLI に入れる",
      redis_ai_empty: "やりたいことを書くと、AI が redis-cli のコマンドを作ります。AI に伝えるのはキー名と型だけで、値は送りません。コマンドは CLI の入力欄に入り、Enter を押すまで実行しません。",
      ai_assist_clear: "チャットをクリア",
      ai_assist_empty: "データベースのスキーマに基づいて、AIがSQLクエリを生成します。必要なことを自然言語で記述してください。",

      // ── Docker ──
      docker_btn_title: "Docker コンテナ",
      docker_modal_heading: "Docker コンテナ",
      docker_no_containers: "MySQL コンテナが見つかりません。",
      docker_creating_tunnel: "トンネルを作成中...",
      docker_connect_credentials: "コンテナに接続",
      docker_close: "閉じる",

      // ── 共通 ──
      toggle_dark_mode: "ダークモード切替",
      toggle_language: "言語を切替",
    },
  };

  function detectLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ja") return saved;
    var nav = (navigator.language || "").toLowerCase();
    var detected = nav.startsWith("ja") ? "ja" : "en";
    // Persist detected language so it doesn't re-detect
    localStorage.setItem(STORAGE_KEY, detected);
    return detected;
  }

  var currentLang = detectLang();

  function t(key, params) {
    var dict = LANG[currentLang] || LANG.en;
    var str = dict[key];
    if (str === undefined) {
      // Fallback to English
      str = LANG.en[key];
    }
    if (str === undefined) return key;
    if (params) {
      Object.keys(params).forEach(function (k) {
        // A function, so that "$&" and the like in a value are not expanded.
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), function () { return String(params[k]); });
      });
    }
    return str;
  }

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "ja") return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyI18n();
    window.dispatchEvent(new CustomEvent("musql:langchange"));
  }

  function applyI18n() {
    document.documentElement.lang = currentLang;

    // data-i18n → textContent
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    // data-i18n-placeholder → placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
    // data-i18n-title → title
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.title = t(el.getAttribute("data-i18n-title"));
    });
    // data-i18n-html → innerHTML (for elements that mix icon + text)
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      var iconName = el.getAttribute("data-i18n-icon");
      var iconSize = el.getAttribute("data-i18n-icon-size");
      if (iconName && typeof icon === "function") {
        // Only the icon is markup. The label goes in as a text node: t() returns the key
        // itself when a translation is missing, and that must never be parsed as HTML.
        el.innerHTML = icon(iconName, iconSize ? Number(iconSize) : undefined);
        el.appendChild(document.createTextNode(" " + t(key)));
      } else {
        el.textContent = t(key);
      }
    });
  }

  // Apply immediately
  document.documentElement.lang = currentLang;

  // Apply after DOM ready
  document.addEventListener("DOMContentLoaded", function () {
    applyI18n();
    // Language toggle is now menu-only; no floating button.
  });

  // Sync across windows via storage event
  window.addEventListener("storage", function (e) {
    if (e.key === STORAGE_KEY) {
      var newLang = e.newValue;
      if (newLang === "en" || newLang === "ja") {
        currentLang = newLang;
        applyI18n();
        window.dispatchEvent(new CustomEvent("musql:langchange"));
      }
    }
  });

  // Expose globals
  window.t = t;
  window.getLang = getLang;
  window.setLang = setLang;
  window.applyI18n = applyI18n;
})();
