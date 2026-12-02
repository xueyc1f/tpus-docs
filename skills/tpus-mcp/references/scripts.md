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

## 录制、保存、测试并启用

例如，用户要求「在某平台录制一份文章发布脚本，用《春季种植备忘》测试，成功后启用」。录制时的演示提交和测试时的回放都可能发布真实作品。分别确定两次操作使用的内容与账号，用户明确要求对同一篇文章执行两次时，可沿用该内容。

### 开始录制并操作页面

1. 用 `get_status` 核对 `capabilities.agent_recording.available`。任务含测试时也核对 `capabilities.test_script.available`。从 `list_platforms.items[].id` 取得平台 ID。用 `list_accounts` 传该 `platform_id`、`login_state="logged_in"` 和 `content_type="article"`，将所选账号的 `items[].id` 用作 `account_id`。若选定账号需登录，按 [平台与账号](platforms-accounts.md) 处理。用 `list_contents` 传标题关键词 `search` 和 `type="article"`，将选中的 `items[].id` 用作演示内容和测试文章各自的 `content_id`。用 `get_content` 核对正文、附件和封面。账号或标题匹配多条时，请用户明确选择。
2. 调用 `start_publish_recording`，传 `platform_id`、`account_id`、演示内容的 `content_id` 和本次录制的 `idempotency_key`。可传 `script_name`。重录时先用 `get_script` 读取原稿，分别将 `script.id` 和 `script.version` 传为 `replaces_script_id` 和 `replaces_version`。
3. 从响应取得 `recording_id`，用 `observe_publish_recording` 等待 `state="ready"`。检查 `page` 是否已打开该内容类型的作品发布页面，确认编辑器可以填写或上传。把后台菜单等导航留在准备阶段，可以减少回放步骤和导航失败的风险。按 `expires_at` 限制等待时间，会话提前结束时读取并报告结果。
   - 如果仍在账号后台，且 `capabilities.human_handoff.available=true`，请用户在本次受管浏览器打开作品发布页面。用户到达后重新观察，确认编辑器已就绪。`act_publish_recording` 要在开始采集后调用。
   - 如果环境无法人工操作且浏览器未打开发布页面，报告当前入口和能力限制。要从发布页面开始，可在支持交互的环境中录制。
4. 在填写作品或上传素材前，用 `control_publish_recording` 传同一 `recording_id`、`action="start"`、`handoff=false` 和本次控制动作的 `idempotency_key`，再重新观察页面。
5. 每次用 `act_publish_recording` 提交一个动作，以 `action.kind="bind_content"` 写入冻结的演示内容。用 `observe_publish_recording` 查看与本次 `action_id` 对应的 `action.id`。动作仍为 `running` 时继续查，`succeeded` 后按最新页面继续，`failed` 时按错误处理，`needs_verification` 时先核实原动作。收到 `stale_snapshot` 时重新观察并定位控件。

   **录制文章发布脚本时，请先设置封面，再填写正文。** 部分平台会自动将正文图片设为封面，将导致发布流程重放失败。需要独立上传封面时，先用 `publish.thumb` 完成封面设置，再用 `publish.markdown` 或 `publish.html` 填写正文。

| 动作字段 | 从哪里取得 |
| --- | --- |
| `recording_id` | `start_publish_recording.recording_id`，用于后续观察、控制、动作和收尾 |
| `snapshot_id`、`page_ref` | 最近一次 `observe_publish_recording` 返回的 `page.snapshot_id` 和 `page.page_ref` |
| `action.element_ref` | 同一个 `page.nodes[]` 中与控件名称、角色和输入类型匹配的节点的 `element_ref` |
| `action.binding` | 标题用 `publish.title`，文章正文用 `publish.markdown` 或 `publish.html`，简介用 `publish.desc`，附件用 `publish.files`，封面用 `publish.thumb` |
| `action_id` | 客户端为每个动作分配的 8–128 字符标识。重试同一请求时保留原标识和参数。确认旧引用已失效且动作未执行后，用新引用提交新的动作 ID |

例如，找到标题输入框后，将观察结果中的实际引用填进 `act_publish_recording` 的参数。

```json
{
  "recording_id": "<本次录制 ID>",
  "action_id": "<本次动作 ID>",
  "snapshot_id": "<最近观察返回的快照 ID>",
  "page_ref": "<同一次观察返回的页面引用>",
  "action": {
    "kind": "bind_content",
    "element_ref": "<标题输入框的 element_ref>",
    "binding": "publish.title"
  }
}
```

页面暂时没有返回时，继续观察原会话。遇到 `human_step` 时，请用户按提示在当前受管浏览器处理。运行中主动交接时，先检查 `capabilities.human_handoff.available`，再用 `control_publish_recording` 传 `recording_id`、`action="pause"`、`handoff=true` 和该控制动作的 `idempotency_key`。交互环境不可用时，回报原因。用户归还操作权后，以同一 `recording_id`、新的控制意图的 `idempotency_key` 和 `handoff=false` 调用 `control_publish_recording`。暂停的会话用 `action="resume"`，仍为 `ready` 的会话用 `action="start"`。继续前重新观察页面。

### 提交并保存候选脚本

按已授权的演示范围，对已定位的发布控件执行一次 `click`。用 `observe_publish_recording` 等待动作结束，核对 `publish.state`、`publish.submission` 和 `publish.evidence`。提交结果未知时保留 `publish.task_id`，请用户核实平台作品。测试若使用同一内容和账号，核实这次提交后再继续。

调用 `finish_publish_recording`，只需传 `recording_id`。该工具结束采集并安排保存候选。用 `observe_publish_recording` 查询脚本保存和会话收尾。`script.state="saved"` 时记下 `script.script_id` 和 `script.version`，候选初始为停用。等待顶层 `state` 结束 `cleaning_up` 后再测试。分别回报录制时的发布结果、脚本保存状态和 `replay_validation.state`。

收尾遇到 `recording_busy` 时，等动作结束后对同一会话调用 `finish_publish_recording`。`script.state="failed"` 时读取 `script.error`。可以恢复保存时，用原 `recording_id` 续办同一次保存，避免再次点击发布。草稿已取消、过期、中断且无可恢复脚本，或保存错误无法恢复时，报告已有结果并结束等待。用户要求中止时用 `cancel_publish_recording` 并查询终态。

### 用指定文章测试并启用

1. 用 `get_script` 读取已保存的候选。把返回的 `script.id` 和 `script.version` 分别作为 `workflow_id` 和 `workflow_version`。检查阻塞项，并用 `get_script_requirements` 核对变量键、类型、默认值状态和适用预设。可用 `list_variable_presets` 按平台和脚本查找更多预设。测试的 `content_id` 使用选定的测试文章 ID，测试的 `account_id` 使用该平台下明确选定的已登录账号。
2. 先调用 `validate_script_test`，按需传 `preset_id` 和 `variables`。返回 `valid=true` 后，按用户给出的真实测试授权，用同样参数加本次测试的 `idempotency_key` 调用 `start_script_test`。将返回的 `id` 作为 `task_id` 调用 `get_publish_task`。核对 `test=true` 和测试的 `content_id`，再在 `items[]` 中按 `account_id`、`script_version` 核对目标的 `state="succeeded"`、`replay_verified=true` 和匹配的 `evidence`。录制时的 `publish.task_id` 用于查询演示结果，启用所需的 `test_task_id` 取自这次回放测试。
3. 重新用 `get_script` 核对候选当前版本。确认 `script.last_test.version` 等于测试版本，`state="succeeded"` 且 `task_id` 等于本次测试任务 ID。测试未通过、结果待核实或版本已变化时，保留当前状态并报告原因。
4. 用户要求测试成功后启用时，调用 `set_script_enabled`，传 `platform_id`、候选的 `script_id`、已通过测试的版本作为 `expected_version`、`enabled=true` 和 `test_task_id`。有重录原稿且原稿仍启用时，按用户的替换授权走原子切换。用 `get_script` 核对候选的 `replaces_id` 和双方当前版本，再调用 `activate_script_replacement`，传 `platform_id`、`original_id`、`candidate_id`、`original_version`、`candidate_version` 和 `test_task_id`。最后回读候选的启用状态。执行替换时也回读原稿，确认已停用。
