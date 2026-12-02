# 变量、预设与发布结果

## 维护变量与预设

- 用 `get_script_requirements` 按 `platform_id` 和 `script_id` 确认脚本需要的变量。用 `list_variables` 查内置和自定义变量，确认变量键、类型和是否有默认值。
- 用 `create_variable` 创建自定义变量，提供 `settings.` 开头的 `key`、`name`、`kind` 和对应默认值。`text` 用 `default_text`，`files` 用托管媒体 ID 列表 `default_files`，`array` 用有序文本列表 `default_array`。
- 用 `update_variable` 按 `variable_id` 修改名称、说明或默认值，省略字段会保留，变量键和类型固定。用户要求删除时用 `delete_variable`，遇到 `in_use` 时先定位引用，再按用户意图处理。删除成功返回 `deleted=true`。
- 用 `list_variable_presets` 传 `platform_id` 查预设，再传 `workflow_id` 可查该脚本专用和平台通用的预设。创建时用 `create_variable_preset` 提交 `name`、`platform_id`、`values`，用 `workflow_id` 限定到该平台的某个脚本。覆盖值位于 `values.text`、`values.files` 和 `values.arrays`，分别以已定义的自定义变量键映射到相应类型的值。
- 用 `update_variable_preset` 按 `preset_id` 修改，`workflow_id=0` 改为平台通用预设。传 `values` 会替换整组覆盖值，传 `{}` 清空，省略则保留。用户要求删除时用 `delete_variable_preset`，核对 `deleted=true`。

查询和保存返回摘要，要核对具体默认值或覆盖值时在 Tpus 打开「变量与预设」。创建变量或预设的响应中断时，先查目录核对记录。

## 普通发布

1. 取得内容 ID、每个目标的账号 ID 和启用脚本的 ID 与版本。需要时为各目标选择适用的 `preset_id`，将单次变量值放到 `variables.text`、`variables.files` 或 `variables.arrays`。
2. 用 `validate_publish` 提交 `content_id` 和 `targets`。每个目标传 `account_id`、`workflow_id`，用 `workflow_version` 固定已选版本。按 `target_results` 的零基 `index` 逐项处理错误。`account_login` 先处理账号登录，`script_disabled` 按用户选择更换或启用脚本。所有目标通过后再提交原定范围。
3. 用户授权真实发布后，用同一组参数和 `idempotency_key` 调用 `start_publish`。有任务 ID 就查询该任务。接纳响应中断且无任务 ID 时，以原键和原参数找回接纳结果。遇到 `idempotency_conflict` 时核对参数和原任务，避免换键重复提交。

## 查看历史和任务结果

用 `list_publish_tasks` 按平台、账号、内容类型、任务状态或时间查历史，再用 `get_publish_task` 按 `task_id` 查详情。时间范围用带时区的 RFC 3339，`created_after` 包含起点，`created_before` 排除终点。查询普通发布时从返回任务中选 `test=false`。查指定账号或平台时，再按相同条件筛选详情里的 `items`。某个目标可能在 `partial_success` 的任务中成功，应用目标自身的状态判断。脚本摘要显示 `last_test.history_deleted=true` 时，可报告保留的测试结论。

逐目标报告平台、账号、脚本版本、进度和状态。必要时结合 `current_step`、`completed_steps` 和 `total_steps`。查询到 `succeeded` 且有匹配的 `evidence` 才报告成功，并附作品链接（如有）。`needs_verification` 要保留待核实状态，请用户核对平台并保留任务 ID。用户要求停止后续执行时，调用 `cancel_publish_task`，随后核对各个目标的最终结果。此前已提交的作品仍保留。
