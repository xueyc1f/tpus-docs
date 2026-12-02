# 平台与账号

## 查询、添加和编辑平台

1. 用 `list_platforms` 查平台 ID、启用状态和支持的内容类型，省略 `enabled` 可查看全部平台。
2. 新建平台时用 `create_custom_platform` 提交 `name`、无凭据的 HTTP(S) 登录入口 `login_path`、`content_types` 和 `idempotency_key`。内容类型为 `article`、`graphText` 或 `video`。同名冲突时查询已有平台，核对用户的目标。
3. 用 `update_custom_platform` 按 `platform_id` 修改自定义平台的名称、入口或内容类型。已有账号的平台只能在同一协议、主机和有效端口内调整登录入口。官方平台的资料固定。
4. 用 `set_platform_enabled` 按 `platform_id` 为官方或自定义平台设置布尔值 `enabled`。核对返回的状态。平台启停控制平台选择偏好，账号、脚本和历史记录都保留。

平台可否发布还取决于已登录账号、匹配的脚本和预检结果。需要删除平台时，请用户在 Tpus 的平台管理界面操作。

## 添加账号或重新登录

1. 用 `list_accounts` 核对平台和已有账号。新增账号时，调用 `start_account_login`，提供 `platform_id` 和 `idempotency_key`。重新登录时再传入该平台已有的 `account_id`。
2. 保留 `login_id`，用 `get_account_login` 查询状态。若有 `human_step`，请用户在 Tpus 打开的受管浏览器中完成对应步骤。
3. 查询到 `completed` 后，从响应的 `account` 取得已保存的账号 ID 和登录状态。处理 `failed` 或 `interrupted` 时先说明工具返回的原因。需要结束会话时调用 `cancel_account_login`，随后查询到终态以确认浏览器和账号占用已释放。

查看已有登录结论可用 `list_accounts`，其中 `login_state="logged_in"` 筛出已确认登录的账号。用户要求重新检查时，用 `check_account_login` 发起浏览器检查，再用 `get_job` 查询 `login_check` 的结论、原因和时间。检查会更新 Tpus 中的登录状态。
