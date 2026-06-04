-- OMNIAPATH Logs v2 — seed 2 个 demo 学生(证明多账号 + 数据隔离)
--
-- 前置:已在 Supabase → Authentication → Users 建好两个用户(勾选 Auto Confirm,设密码):
--   lin@demo.omniapath.com
--   chen@demo.omniapath.com
-- 触发器已自动建 profile(id + name);本文件按邮箱 join,直接写入 name/age/program + 项目 + 记录。
-- (因此建用户时不需要填 User Metadata。)本文件可重复运行(先删后插)。

-- ── 清旧数据(便于重复运行)────────────────────────────────
delete from public.log_entries e using auth.users u
  where e.student_id = u.id
    and u.email in ('lin@demo.omniapath.com', 'chen@demo.omniapath.com');
delete from public.projects pr using auth.users u
  where pr.student_id = u.id
    and u.email in ('lin@demo.omniapath.com', 'chen@demo.omniapath.com');

-- ── 学生 1 · 林子睿(完整)────────────────────────────────
update public.profiles p
  set name = '林子睿', age = 15, program = 'Flagship Camp'
  from auth.users u
  where u.id = p.id and u.email = 'lin@demo.omniapath.com';

insert into public.projects
  (student_id, name, tagline, problem, validation, solution, mvp, business_model, outcomes, learnings)
select u.id, '翻篇',
  '校园二手教材流转 · 让旧教材流动起来,而不是被扔掉。',
  '每学期末大量教材被丢弃;新书价格高;学生之间缺少可信的转手渠道。',
  '12 次同学访谈,8/12 表示愿意购买二手——前提是能看到书况。',
  '基于微信的轻量挂单机制:卖家提供书况照片与分档价格,买家在群里直接对接。',
  '微信群 + 在线表格,零开发成本上线。',
  '早期不抽成,先做交易量;后续对高价值教材收取小额撮合费。',
  '["8 笔成交","¥320 GMV","6 名复购用户","首位付费用户已达成"]'::jsonb,
  '先验证需求再做产品;用户会教你你想不到的约束(书况);一次拒绝是一次定价数据。'
from auth.users u where u.email = 'lin@demo.omniapath.com';

insert into public.log_entries (student_id, type, text, metrics, day, created_at)
select u.id, v.type, v.text, v.metrics::jsonb, v.day, now() - v.ago
from auth.users u,
(values
  ('review',    '7 天,8 笔成交,总流水 ¥320,6 个人重复用过。最大的收获不是钱,是我发现“先问再做”真的有用——如果第一天就去写小程序,我现在还在改 bug。下一步想试试在另一栋宿舍楼复制。', '["8 笔成交","¥320 GMV","6 名复购"]', 'Day 7', interval '1 hour'),
  ('milestone', '第一笔成交了。一本九成新的数学必修,¥45。买卖双方都在群里确认了。这是「翻篇」的第一个付费用户。', '["首笔付费交易 ¥45","首位付费用户"]', 'Day 5', interval '2 days'),
  ('iterate',   '第一个想买的人最后没买,说和网上新书比没便宜多少。挺打击的。复盘了一下:我之前定价是卖家随便填,没有参考。我改成按书况分三档定价(九成新 / 七成新 / 五成新),给卖家一个参考区间。', '[]', 'Day 3', interval '4 days'),
  ('progress',  '先不写小程序了,太重。今天用一个微信群 + 在线表格做了最小版本:卖书的人填书名、价格、拍三张照片,买书的人在群里接。第一条挂单已经发出去了。', '["MVP 上线","首条挂单"]', 'Day 3', interval '4 days 2 hours'),
  ('progress',  '今天访谈了 12 个同学。10 个人说期末会扔书,8 个人说如果便宜会买二手。但有人提醒我:书的新旧程度差别很大,得能看到实物。这点我没想到。', '[]', 'Day 2', interval '5 days'),
  ('idea',      '开营第一天。我注意到每学期末,宿舍楼下都堆着被扔掉的教材,很多还很新。我想做一个让同学之间转手教材的方式,不用全买新的。问题先记下来:浪费 + 新书太贵。', '[]', 'Day 1', interval '6 days')
) as v(type, text, metrics, day, ago)
where u.email = 'lin@demo.omniapath.com';

-- ── 学生 2 · 陈一帆(精简,证明第二账号数据独立)──────────
update public.profiles p
  set name = '陈一帆', age = 14, program = 'Flagship Camp'
  from auth.users u
  where u.id = p.id and u.email = 'chen@demo.omniapath.com';

insert into public.projects
  (student_id, name, tagline, problem, validation, solution, mvp, business_model, outcomes, learnings)
select u.id, '跑腿铃',
  '帮没空下楼的同学取快递、买早饭。',
  '考试周 / 恶劣天气时取快递不便,菜鸟驿站排队久。',
  '宿舍群里当天就有 3 个人下单。',
  '在线接单表 + 宿舍群,按单收固定跑腿费。',
  '在线接单表 + 微信群。',
  '每单固定跑腿费 ¥2。',
  '["首日 3 单","¥6 收入"]'::jsonb,
  '需求在特定时间点(考试周 / 下雨)最强,可能要按场景做。'
from auth.users u where u.email = 'chen@demo.omniapath.com';

insert into public.log_entries (student_id, type, text, metrics, day, created_at)
select u.id, v.type, v.text, v.metrics::jsonb, v.day, now() - v.ago
from auth.users u,
(values
  ('progress', '在宿舍群发了个接单表,今天接了 3 单代取,每单 ¥2。第一笔收入 ¥6。', '["首日 3 单","¥6 收入"]', 'Day 2', interval '1 hour'),
  ('idea',     '考试周大家都没空下楼,菜鸟驿站排长队。我想做一个校园代取快递的小服务。', '[]', 'Day 1', interval '1 day')
) as v(type, text, metrics, day, ago)
where u.email = 'chen@demo.omniapath.com';

-- 注:陈一帆的成长报告 / 家长周报在本版为静态占位,仅 demo 学生「林子睿」有内容,
-- 因此陈一帆登录后这两个 tab 显示空状态(顺便验证空状态)。
