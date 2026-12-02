# 发布脚本

## 查询、添加和修改

- 用 `list_scripts` 按平台和内容类型查脚本，核对 `id`、`version`、`enabled` 和最近测试。用 `get_script` 传 `platform_id`、`script_id`，读取 `issues[]` 中的检查代码、`blocking` 和主步骤位置。用 `get_script_requirements` 查看变量和适用预设。
- 新建时调用 `create_script`，提交 `platform_id`、`name`、`content_type` 和站内 `editor_path`（如 `/editor`）。可用 `fields` 按顺序声明 `action`、控件的无障碍名称 `target_name` 和作品字段 `source`。例如将 `fill` 绑定到 `publish.title`，将 `injectArticle` 绑定到 `publish.html`。返回停用草稿。如需完整提交步骤和结果证据，可复制现有脚本或录制真实流程。
- 用 `copy_script` 复制官方或用户脚本，取得独立、停用的用户副本。
- 修改用户脚本时，用 `update_script` 提交平台和脚本 ID、`expected_version`，以及 `name`、`step_changes` 或 `append_fields` 中要改的部分。位置 `position` 从 1 开始。`append_fields` 用于尚无提交步骤的草稿。复杂步骤、子脚本、结果证据规则和变量绑定在 Tpus 脚本工作台编辑。保存后核对返回版本和静态检查，冲突时重读脚本。

## 预检、测试和启停

1. 选定一个与脚本类型匹配的内容和一个已确认登录的账号。用 `validate_script_test` 传 `content_id`、`account_id`、`workflow_id` 和明确的 `workflow_version`，按需加 `preset_id` 和 `variables`。预检允许停用草稿，也适合用户只想看检查结果的情况。
2. 用户授权真实测试且预检通过后，在 `publish` 权限下以同样参数加 `idempotency_key` 调用 `start_script_test`。测试会回放脚本，可能在所选账号下真实提交作品。
3. 按任务 ID 调用 `get_publish_task`，核对 `test=true`、目标状态、`submission`、`replay_verified` 和作品证据。再用 `get_script` 核对该脚本的 `script.last_test` 是否对应本次任务和当前版本。结果待核实或提交状态未知时，保留原任务并核对平台作品。
4. 用户要求启用或停用时，用 `set_script_enabled` 提交 `platform_id`、`script_id`、`expected_version` 和布尔值 `enabled`。从指定的成功测试启用时，传 `test_task_id` 绑定本次结果。独立用户脚本启用时须通过静态检查，关联原稿的重录候选还须有当前版本的成功测试。遇到 `replacement_required` 时，按下文替换原稿。核对返回的启用状态。

## 导入和导出

- 导入标准 Base64 编码的分享 JSON 时，先用 `preview_script_import` 提交 `file_base64`。目标须为已启用且类型相符的本地平台，自定义分享文件须明确指定已启用的自定义平台。用 `variable_map` 将原变量键映射到接收方同类型且默认值可用的变量键。核对预览的站点、固定字段位置、变量依赖和检查结果。
- 预览显示 `can_import=true` 且已核对目标后，用 `import_script` 提交同一份 `file_base64`、`target_platform_id` 作为 `platform_id`、同一映射、`preview_digest`、名称 `name` 和 `idempotency_key`。遇到 `script_import_changed` 时重新预览和核对。用返回的 `script_id` 查看独立的停用副本，处理静态检查的阻塞项后再按用户授权测试。
- 导出时先用 `export_script` 提交 `platform_id`、`script_id`、`version`，核对站点和固定字段摘要。用户授权传输完整文件后，用原参数加 `reviewed_sha256`（首次返回的 `sha256`）取得 `file_base64`。解码后按 `file_name` 保存 JSON，并校验 SHA-256。遇到 `script_export_changed` 时重新获取和核对预览。

MCP 允许的原始分享 JSON 上限为 8 MiB。超限或遇到 `script_share_sensitive` 时，在 Tpus 脚本库处理。

## 受管录制和替换

1. 用户授权录制真实发布后，用 `start_publish_recording` 提交 `platform_id`、已登录的 `account_id`、`content_id` 和 `idempotency_key`。重录时用 `get_script` 核对原稿，并同时传 `replaces_script_id` 和 `replaces_version`。
2. 用 `observe_publish_recording` 等待 `ready`，再用 `control_publish_recording` 传 `recording_id`、`action="start"` 和控制意图的 `idempotency_key` 开始采集。开始后重新观察页面。需要用户接手时按会话返回的人工作业提示交接，在用户归还操作权后重新观察再继续。
3. 用 `act_publish_recording` 在最近观察到的 `snapshot_id` 和 `page_ref` 上发送一个有类型的动作，用稳定的 `action_id` 跟踪这次动作。`bind_content` 绑定本次冻结的作品字段。录制有独立封面的文章时先设置封面，再填写正文。动作结果未知时先观察原会话。实际提交只在已确认的录制范围内执行。
4. 用 `finish_publish_recording` 取证和保存停用候选，再用 `observe_publish_recording` 查询完成结果。从 `publish`、`script` 和 `replay_validation` 报告发布、保存与回放验证的各自状态。`script.state="saved"` 时用返回的脚本 ID 定位候选，`replay_validation.state="not_run"` 表示回放尚未执行。如需中止，调用 `cancel_publish_recording` 并查询终态。
5. 重录候选取得当前版本的成功测试后，按用户要求调用 `activate_script_replacement`。先用 `get_script` 核对候选的 `replaces_id` 指向原稿、双方当前版本和候选的静态检查。提交 `platform_id`、`original_id`、`candidate_id`、`original_version` 和 `candidate_version`。基于指定测试启用时传 `test_task_id`。完成后确认原稿停用、候选启用。
