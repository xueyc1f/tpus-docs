# 创作与素材

## 从知识库取材

1. 用 `list_knowledge_bases` 按名称定位知识库，将选中条目的 `items[].id` 用作 `knowledge_base_id`。知道标题或关键词时，用 `list_knowledge_articles` 传该 ID 和 `search` 查目录。按主题查找时，用 `search_knowledge` 传该 ID 和 `query` 发起检索，再用 `get_job` 查询返回的 `job_id`。
2. 用 `get_knowledge_article` 读取选中文章的解析正文。传入同一 `knowledge_base_id`，并用目录的 `items[].id` 或检索任务结果的 `matches[].article_id` 作为 `article_id`。用响应的 `next_offset` 作为下一次的 `offset` 续读所需上下文，读到末段时该字段省略。
3. 按用户要求写 Markdown，注明实际使用的资料标题。优先采用工具返回的 `source_url`。该字段为空时，用知识库名、文章标题和文章 ID 标明出处。

语义检索依赖向量模型和索引。索引未就绪时，可查目录并阅读已解析的正文。`result_expired=true` 时仍需检索的，可重新查询主题。用户明确要求把文本存入知识库时，用 `import_knowledge_article` 提交 `knowledge_base_id`、`title` 和纯文本 `content`，再用 `get_job` 核对保存结果。

## 准备图片和视频

图片和视频统一先上传，再用受管媒体 ID 创建内容。客户端需要能读取用户选定的文件；工具不接受本机路径，不能把路径或外部 URL 填进 `files`、`thumbs`。

1. 用 `begin_media_upload` 提交不含目录的文件名 `name`、`kind=video` 或 `image`、原始字节数 `size`。读取返回的 `transfer_id`、`chunk_bytes` 和 `expires_at`。视频上限为 1 GiB，图片为 32 MiB。
2. 从 `offset=0` 开始按顺序调用 `write_media_chunk`，提交 `transfer_id`、`offset` 和本块原始 `base64`，不带 data URI 前缀。每块解码后为 1 字节至 `chunk_bytes`（2 MiB），按响应的 `received` 继续。不要并发写同一文件。
3. 收齐字节后调用 `complete_media_upload`，用 `get_media_transfer` 等待终态。只有 `state=completed` 且存在 `media.id` 才能使用素材。重复完成返回已有状态；接纳分块或返回 `processing` 不能当作成功。
4. 视频用 `create_content` 传 `type=video`、标题和 `files=[视频媒体 ID]`。封面按 `kind=image` 单独上传，将媒体 ID 放入 `thumbs`。图文用 `type=graphText`，`files` 至少包含一张图片。创建后用 `get_content` 核对附件和封面。

响应丢失或出现偏移冲突时，先用 `get_media_transfer` 取得持久化 `received` 再续传。HTTP `429` 按 `Retry-After` 等待；全部 MCP 请求共用每分钟 120 次限额，正常写入不必额外逐块查询。一次上传从接纳起最多 15 分钟，最多 16 个活动传输。应用重启后未完成传输需要重新上传。

不再需要上传时调用 `cancel_media_transfer` 并查询终态；`failed`、`cancelled` 或 `interrupted` 时查看 `error`，不要拿未完成结果创建内容。关闭 MCP、轮换令牌、降权或退出产品登录会取消原授权下的未完成传输，已提交完成的素材保留。

小图可继续用 `upload_media`，提交 `name` 和不带 data URI 前缀的 `base64`，解码后上限为 8 MiB。用 `get_job` 获取任务结果中的 `media.id`。用 `get_media` 可核对素材和正文引用地址。

## 保存或更新内容

用 `create_content` 提交标题及适用字段。类型为文章 `article`、图文 `graphText` 或视频 `video`，正文使用 `body`，简介使用 `desc`。用户要保存草稿时传 `state="draft"`，省略状态时默认为 `saved`。保存后以返回的 `id` 作为 `content_id` 调用 `get_content`，核对标题、正文和状态。用户为草稿指定的平台和预设可随结果列出，供后续构建发布目标时使用。

修改已有内容时，先用 `list_contents` 或已知 ID 定位，再用 `get_content` 读取记录。修改正文前，如有 `body_truncated=true`，增大 `max_body_chars` 取得原文，并保留仍需使用的内联图片引用。用 `update_content` 提交 `content_id`、读到的 `updated_at` 作为 `expected_updated_at`，以及用户要改的字段。遇到 `content_conflict` 时重新读取，再基于当前版本合并变更。
