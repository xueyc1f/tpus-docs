# 创作与素材

## 从知识库取材

1. 用 `list_knowledge_bases` 按名称定位知识库，将选中条目的 `items[].id` 用作 `knowledge_base_id`。知道标题或关键词时，用 `list_knowledge_articles` 传该 ID 和 `search` 查目录。按主题查找时，用 `search_knowledge` 传该 ID 和 `query` 发起检索，再用 `get_job` 查询返回的 `job_id`。
2. 用 `get_knowledge_article` 读取选中文章的解析正文。传入同一 `knowledge_base_id`，并用目录的 `items[].id` 或检索任务结果的 `matches[].article_id` 作为 `article_id`。用响应的 `next_offset` 作为下一次的 `offset` 续读所需上下文，读到末段时该字段省略。
3. 按用户要求写 Markdown，注明实际使用的资料标题。优先采用工具返回的 `source_url`。该字段为空时，用知识库名、文章标题和文章 ID 标明出处。

语义检索依赖向量模型和索引。索引未就绪时，可查目录并阅读已解析的正文。`result_expired=true` 时仍需检索的，可重新查询主题。用户明确要求把文本存入知识库时，用 `import_knowledge_article` 提交 `knowledge_base_id`、`title` 和纯文本 `content`，再用 `get_job` 核对保存结果。

## 准备图片和视频

用 `upload_media` 将已选图片传入 Tpus。提交 `name` 和不带 data URI 前缀的 `base64`，解码后的上限为 8 MiB。使用 `get_job` 获取任务结果中的 `media.id`。可用 `get_media` 核对图片和正文引用地址。

视频先在 Tpus 导入，再使用返回的媒体 ID。图文需要至少一张图片，视频内容需要恰好一个视频文件。附件 `files` 和封面 `thumbs` 使用托管媒体 ID。

## 保存或更新内容

用 `create_content` 提交标题及适用字段。类型为文章 `article`、图文 `graphText` 或视频 `video`，正文使用 `body`，简介使用 `desc`。用户要保存草稿时传 `state="draft"`，省略状态时默认为 `saved`。保存后以返回的 `id` 作为 `content_id` 调用 `get_content`，核对标题、正文和状态。用户为草稿指定的平台和预设可随结果列出，供后续构建发布目标时使用。

修改已有内容时，先用 `list_contents` 或已知 ID 定位，再用 `get_content` 读取记录。修改正文前，如有 `body_truncated=true`，增大 `max_body_chars` 取得原文，并保留仍需使用的内联图片引用。用 `update_content` 提交 `content_id`、读到的 `updated_at` 作为 `expected_updated_at`，以及用户要改的字段。遇到 `content_conflict` 时重新读取，再基于当前版本合并变更。
