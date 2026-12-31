# Eric Hart Data Hub V1.0

直接用 Chrome 打开 index.html。无需构建，演示模式只使用内存。正式登录使用 eric-hart-data-hub 的 Supabase Auth 邮箱和应用密码。刷新页面需重新登录。

## 连接与验证

- 依赖已配置的 public.projects 表和按 user_id 限制的四项 RLS 策略。登录后由数据库默认值 auth.uid() 设置所有者。
- 首次登录后新建一个测试项目，点击刷新，检查 Supabase Table Editor 的记录。编辑后再次刷新，确认修改。删除操作仅影响数据库记录。
- 切换第二个账户验证看不到其他账户记录。跨设备使用同一账户，点刷新读取更新。
- 导出 JSON 包含当前已加载的全部项目及用户 ID，请妥善保管。没有自动备份和恢复功能。
- 页面只内置前端 publishable key。不要写入 secret、service_role 或密码。登录令牌只存在页面内存，关闭页面后需重新登录。
- 本地运行 node test.cjs 检查演示数据和模拟接口。真实权限需另行用应用账号验证。
