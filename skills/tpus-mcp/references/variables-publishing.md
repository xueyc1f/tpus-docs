# 变量、预设与发布结果

## 维护变量与预设

- 用 `get_script_requirements` 按 `platform_id` 和 `script_id` 确认脚本需要的变量。用 `list_variables` 查内置和自定义变量，确认变量键、类型和是否有默认值。
- 用 `create_variable` 创建自定义变量，提供 `settings.` 开头的 `key`、`name`、`kind` 和对应默认值。`text` 用 `default_text`，`files` 用托管媒体 ID 列表 `default_files`，`array` 用有序文本列表 `default_array`。
- 用 `update_variable` 按 `variable_id` 修改名称、说明或默认值，省略字段会保留，变量键和类型固定。用户要求删除时用 `delete_variable`，遇到 `in_use` 时先定位引用，再按用户意图处理。删除成功返回 `deleted=true`。
- 用 `list_variable_presets` 传 `platform_id` 查预设，再传 `workflow_id` 可查该脚本专用和平台通用的预设。创建时用 `create_variable_preset` 提交 `name`、`platform_id`、`values`，用 `workflow_id` 限定到该平台的某个脚本。覆盖值位于 `values.text`、`values.files` 和 `values.arrays`，分别以已定义的自定义变量键映射到相应类型的值。
- 用 `update_variable_preset` 按 `preset_id` 修改，`workflow_id=0` 改为平台通用预设。传 `values` 会替换整组覆盖值，传 `{}` 清空，省略则保留。用户要求删除时用 `delete_variable_preset`，核对 `deleted=true`。

查询和保存返回摘要，要核对具体默认值或覆盖值时在 Tpus 打开「变量与预设」。创建变量或预设的响应中断时，先查目录核对记录。

## 从知识库创作到发布

例如，用户要求「从『园艺笔记』写一篇阳台育苗文章，发布到『园艺运营』分类下的账号」。按下列流程确定目标、保存正文，再提交发布。

1. 按分类指定目标时，用 `search` 传 `source="category"` 和分类名作为 `query`。当前 MCP 可查询分类摘要和账号数量。分类成员请用户在 Tpus「账号管理」按分类筛选，提供本次要用的账号名和平台，或账号 ID。直接指定账号时从第 2 步开始。
2. 用 `list_accounts` 的 `platform_id` 和 `search` 查账号。按返回的 ID 或确切名称和平台核对目标，检查 `login_state`。遇到待检查或登录失效，按 [平台与账号](platforms-accounts.md) 处理。只对用户选定的目标准备发布。
3. 按 [创作与素材](content.md) 用 `list_knowledge_bases` 定位知识库。用 `list_knowledge_articles` 查目录，或用 `search_knowledge` 和 `get_job` 找匹配文章。用 `get_knowledge_article` 读正文，写出注明来源的 Markdown。用 `create_content` 提交 `title`、`body`、`type="article"` 和 `state="saved"`，再用 `get_content` 回读。已有文章时从 `list_contents` 和 `get_content` 开始。
4. 为每个账号用 `list_scripts` 查询它所属平台、内容类型相符且 `enabled=true` 的脚本。确定脚本版本后，用 `get_script_requirements` 读取必需变量。缺少变量值时，先核对默认值和适用预设。仍缺值时，请用户提供本次值。素材值使用 Tpus 托管媒体 ID。
5. 调用 `validate_publish`，按 `target_results` 的零基 `index` 定位错误。`account_login` 先处理账号登录，`script_disabled` 按用户选择更换或启用脚本，`script_conflict` 重新读取版本。预检返回 `valid=true` 且用户已授权真实发布后，用原参数加 `idempotency_key` 调用 `start_publish`。
6. 用返回的 `id` 作为 `task_id` 调用 `get_publish_task`，逐账号核对结果和作品证据。接纳响应中断且无任务 ID 时，以原键和原参数找回接纳结果。遇到 `idempotency_conflict` 时核对参数和原任务，避免换键重复提交。

| 字段 | 从哪里取得 | 传给谁 |
| --- | --- | --- |
| `content_id` | `create_content.id` 或 `list_contents.items[].id` | `get_content`、`validate_publish` 和 `start_publish` |
| `platform_id` | `list_accounts.items[].platform_id`。已知平台名时也可用 `list_platforms.items[].id` 查找 | `list_scripts`、`get_script_requirements`、`list_variable_presets` |
| `account_id` | `list_accounts.items[].id` | 两个发布工具的 `targets[]` |
| `workflow_id`、`workflow_version` | `list_scripts.items[].id` 和 `items[].version`，或 `get_script` 返回的 `script.id` 和 `script.version` | 两个发布工具的 `targets[]`。同一个脚本 ID 在 `get_script_requirements` 的入参名为 `script_id` |
| `preset_id`、`variables` | 适用预设的 `id` 来自 `get_script_requirements.presets.items[]` 或 `list_variable_presets.items[]`。按 `variables[]` 返回的键和类型组织用户给出的本次值 | 两个发布工具的 `targets[]`。自定义 `settings.*` 的值放在 `variables.text`、`variables.files` 或 `variables.arrays`。系统变量由 Tpus 从内容填充 |

## 查看历史和任务结果

用 `list_publish_tasks` 按平台、账号、内容类型、任务状态或时间查历史，再用 `get_publish_task` 按字符串 `task_id` 查详情。用户提供数字发布记录编号时，改传正整数 `record_id`；两个查询字段必须二选一。返回的 `id` 是任务 ID，`record_id` 是发布记录编号。时间范围用带时区的 RFC 3339，`created_after` 包含起点，`created_before` 排除终点。查询普通发布时从返回任务中选 `test=false`。查指定账号或平台时，再按相同条件筛选详情里的 `items`。某个目标可能在 `partial_success` 的任务中成功，应用目标自身的状态判断。脚本摘要显示 `last_test.history_deleted=true` 时，可报告保留的测试结论。

逐目标报告平台、账号、脚本版本、进度和状态。必要时结合 `current_step`、`completed_steps` 和 `total_steps`。查询到 `succeeded` 且有匹配的 `evidence` 才报告成功，并附作品链接（如有）。`needs_verification` 要保留待核实状态，请用户核对平台并保留任务 ID。用户要求停止后续执行时，调用 `cancel_publish_task`，随后核对各个目标的最终结果。此前已提交的作品仍保留。

## 按原发布记录重新发布

1. 用 `get_publish_task` 按用户给出的 `record_id` 或 `task_id` 读取原任务，核对内容标题、全部账号目标、脚本版本、`test`、`finished_at` 和 `can_retry`。`can_retry=false` 时按状态说明原因；快照过期或录制任务需重新创建，活动任务需等待结束。该字段不代表当前账号、配额和队列已通过检查。
2. 确认用户授权覆盖原任务的全部目标。已成功和待核实的目标也会重新提交；待核实或提交结果未知时先核对平台作品，不自行重发。用户已明确要求对这条记录按原快照重新发布且范围可核对时，沿用该授权。只重发部分账号、使用新内容或最新脚本的需求，按普通发布流程准备新任务。
3. 在 `publish` 权限下调用 `retry_publish_task`，传入原任务返回的 `id` 作为 `task_id`，原样传递确认过的 `finished_at`（保留时区和小数秒），并提供本次新意图的 8-128 字符 `idempotency_key`。服务使用原内容、脚本、变量和发布选项快照，保留 `test` 用途；不要调用 `validate_publish` 预检当前内容来替代原快照校验。
4. 保存返回的新任务 `id`、`record_id` 和 `items[].record_info_id`，用新 `id` 调用 `get_publish_task`，按上一节逐目标核实结果。接纳不等于发布成功，原记录及作品证据保留。响应丢失时复用同一幂等键及原参数找回结果，不能另换新键补发。

`publish_retry_conflict` 时重新读取原任务并核对结果变化；`publish_retry_unavailable` 时说明来源不可重发。`idempotency_conflict` 时核对原参数和已有任务，不换键绕过。账号登录、配额或队列错误按返回原因处理，不修改原脚本快照或缩减账号来绕过校验。
