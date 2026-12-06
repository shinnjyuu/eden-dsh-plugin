window.__ModuleLoader__.load({
  id: '@local/zentao-panel',
  factory(require) {
    const React = require('react');
    const primitives = require('@deepseek-ai/dsh-client-ui-primitives/client');
    const { Button, ImageLightbox, Modal, Switch } = primitives;
    // @eden-panel-ui
    const h = React.createElement;

    const NS = 'zentao.panel';
    const PANEL_ID = 'zentao';
    const API_URL = '/zentao-api';
    const FILE_PREFIX = '/zentao-api/file/';
    const PAGE_BUG_LIMIT = 200;
    /** Kinds of records browsable in this panel. */
    const ENTITIES = ['bugs', 'stories'];

    /**
     * In-page focus channel shared by the chat tool cards and this panel.
     * A chat card asks the panel to reveal one record; the request survives
     * until the panel mounts, so a card clicked while the panel is closed
     * still lands on the right record.
     */
    const focusChannel = (() => {
      let pending = null;
      const listeners = new Set();
      return {
        request(target) {
          pending = target;
          for (const listener of listeners) {
            try { listener(target); } catch { /* one bad listener must not break others */ }
          }
        },
        peek() { return pending; },
        clear() { pending = null; },
        subscribe(listener) {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
      };
    })();

    /**
     * In-page channel for story drafts pushed from chat tool cards. A draft
     * survives until the panel mounts, so clicking a card while the panel is
     * closed still lands on a prefilled form.
     */
    const draftChannel = (() => {
      let pending = null;
      const listeners = new Set();
      return {
        request(draft) {
          pending = draft;
          for (const listener of listeners) {
            try { listener(draft); } catch { /* one bad listener must not break others */ }
          }
        },
        peek() { return pending; },
        clear() { pending = null; },
        subscribe(listener) {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
      };
    })();

    const zh = {
      ...panel.words.zh,
      'panel.label': '禅道',
      'title': '禅道',
      'subtitle': '浏览禅道产品、Bug 与研发需求',
      'product.label': '产品',
      'product.all': '全部产品',
      'entity.label': '类型',
      'entity.bugs': 'Bug',
      'entity.stories': '研发需求',
      'statusFilter.label': '范围',
      'statusFilter.unresolved': '未关闭',
      'statusFilter.all': '全部',
      'search.placeholder': '搜索编号或标题…',
      'search.label': '搜索记录',
      'filter.mine.on': '仅我的（{count}）',
      'filter.mine.off': '仅我的（{count}）',
      'card.bug': 'Bug',
      'card.story': '需求',
      'card.draft': '需求草稿',
      'help.open': '使用说明',
      'help.title': '禅道面板使用说明',
      'help.close': '关闭',
      'help.connect.title': '连接禅道',
      'help.connect.body': '右上角「连接」填写服务器地址、账号、密码。\n要提需求或操作工单，请在连接设置中勾选「允许写操作」。',
      'help.browse.title': '浏览与筛选',
      'help.browse.body': '「类型」切换 Bug / 研发需求；「产品」可选单个产品或全部产品。\n范围（未关闭/全部）、「仅我的」、搜索编号或标题可组合过滤。\n点击列表行查看详情：状态字段、描述、验收标准、附件与历史记录。',
      'help.create.title': '提需求（三种方式）',
      'help.create.body': '① 面板：需求列表头点「提需求」，手动填写后保存（可存草稿）。\n② 对话草稿：在对话里描述需求，Agent 生成草稿卡，点「在面板中预填」检查后保存。\n③ 对话创建：让 Agent 直接创建，审批卡确认后写入禅道。\n评审人默认为产品配置的评审人，勾选「不需要评审」可跳过；附件请在创建后到禅道网页端补充（详情页有「在禅道中打开」）。',
      'help.actions.title': '工单操作',
      'help.actions.body': '详情底部操作栏：指派、解决（仅 Bug）、关闭、激活、备注。\n所有写操作需开启「允许写操作」；每次操作后自动回读确认。',
      'help.chat.title': '与对话联动',
      'help.chat.body': '详情页「发送到对话」复制 /zentao 命令到输入框。\n对话中的工单卡片点「在面板中打开」可跳回面板定位记录。',
      'help.commands.title': '斜杠命令',
      'help.commands.body': '/zentao <编号>：查看 Bug 或需求\n/zentao bug <编号> 或 /zentao story <编号>：指定类型查看\n/zentao-mine：汇总我名下未完成的 Bug 与需求\n/zentao-help：显示本说明',
      'help.tips.title': '小提示',
      'help.tips.body': '描述与验收标准按纯文本段落保存。\n优先级、类别等留空使用默认值（优先级 3、类别功能）。\n创建后详情会自动回读校验，未生效会明确报错。',
      'card.total': '共 {total} 条',
      'card.openInPanel': '在面板中打开',
      'card.openFailed': '面板打开失败，请从侧栏打开禅道后重试。',
      'command.mine': '与我相关的未完成事项',
      'command.record': '工单详情',
      'command.scope': '指派给我或由我创建',
      'command.emptyGroup': '暂无未完成事项',
      'command.unavailable': '结果不完整，完整数量未知',
      'command.expand': '展开其余 {count} 条',
      'command.savedCount': '此消息保存了 {shown}/{total} 条，重新运行命令可获取较新结果（每类最多保存 50 条）。',
      'command.legacy': '历史文本摘要：未保存优先级等字段；展开仅显示当时已保存的记录。',
      'command.legacyDetail': '此卡片根据历史文本还原，反映当时的工单摘要。',
      'command.fallback': '无法解析此历史结果，已保留原文。',
      'command.failed': '禅道查询失败，请重试。',
      'card.assignee': '指派',
      'card.product': '产品',
      'card.files': '{count} 个附件',
      'card.empty': '没有可展示的结构化结果',
      'refresh': '刷新',
      'refreshing': '刷新中…',
      'list.label': '列表',
      'list.count': '共 {total} 条，显示前 {shown} 条',
      'list.truncated': '记录较多，仅显示最新 {shown} 条；用产品、范围或搜索缩小范围可查看其余记录。',
      'list.incomplete': '部分产品读取失败，当前仅显示已读取的 {shown} 条，完整数量未知。',
      'list.focusHint': '已从对话定位：#{id}（加载列表后高亮显示）',
      'list.loading': '正在加载…',
      'list.empty': '该产品暂无符合条件的记录',
      'list.retry': '重试',
      'detail.empty.title': '选择一条记录查看详情',
      'detail.empty.body': '从左侧列表中选择，或刷新加载最新数据。',
      'detail.loading': '正在加载详情…',
      'detail.error': '加载失败：{message}',
      // connection settings
      'settings.title': '连接禅道',
      'settings.close': '关闭',
      'settings.baseURL': '服务器地址',
      'settings.baseURL.hint': '例如 https://zentao.example.com/zentao',
      'settings.account': '账号',
      'settings.password': '密码',
      'settings.keepPassword': '留空保持现有密码',
      'settings.allowWrites': '允许写操作（指派/解决/关闭/激活/备注/提需求）',
      'settings.save': '保存并登录',
      'settings.saving': '正在验证…',
      'settings.saved': '连接成功',
      'settings.cancel': '取消',
      'settings.writesOn': '写操作已开启',
      'settings.writesOff': '写操作已关闭',
      // write operations
      'actions.label': '操作',
      'actions.assign': '指派',
      'actions.resolve': '解决',
      'actions.close': '关闭',
      'actions.activate': '激活',
      'actions.comment': '备注',
      'actions.commentPlaceholder': '备注内容（可选）',
      'actions.commentRequired': '备注内容（必填，会记录到工单）',
      'actions.assignedTo': '指派给',
      'actions.resolution': '解决方案',
      'actions.resolution.fixed': '已解决',
      'actions.resolution.wontfix': '不予解决',
      'actions.resolution.duplicate': '重复 Bug',
      'actions.resolution.postponed': '延期处理',
      'actions.resolution.willnotfix': '暂不解决',
      'actions.resolution.notrepro': '无法重现',
      'actions.resolution.bydesign': '设计如此',
      'actions.closedReason': '关闭原因',
      'actions.duplicateBug': '重复 Bug 编号',
      'actions.closedReason.done': '已完成',
      'actions.closedReason.duplicate': '重复',
      'actions.closedReason.postponed': '延期',
      'actions.closedReason.willnotdo': '不做',
      'actions.closedReason.cancel': '已取消',
      'actions.closedReason.bydesign': '设计如此',
      'actions.execute': '确认执行',
      'actions.cancel': '取消',
      'actions.executing': '正在执行…',
      'actions.success': '操作成功，工单已更新',
      'actions.successComment': '备注已提交',
      'actions.writesDisabled': '写操作未开启，请在「连接」设置中开启',
      'actions.failed': '操作失败：{message}',
      'history.title': '历史记录',
      'history.jump': '查看历史',
      'history.empty': '暂无历史记录。',
      'history.unavailable': '当前禅道接口未返回历史记录。',
      'history.more': '查看后续记录（{count}）',
      'history.changes': '字段变更',
      'history.unknownActor': '未知用户',
      'history.action.opened': '创建',
      'history.action.assigned': '指派',
      'history.action.assignedTo': '指派给 {name}',
      'history.action.confirmed': '确认',
      'history.action.resolved': '解决',
      'history.action.closed': '关闭',
      'history.action.activated': '激活',
      'history.action.edited': '编辑',
      'history.action.commented': '添加备注',
      'history.action.changed': '变更',
      'history.action.reviewed': '评审',
      'history.action.unknown': '更新工单',
      'field.title': '标题',
      'field.status': '状态',
      'field.stage': '阶段',
      'field.severity': '严重程度',
      'field.pri': '优先级',
      'field.type': '类型',
      'field.estimate': '预计工时',
      'field.assignedTo': '当前指派',
      'field.openedBy': '由谁创建',
      'field.openedDate': '创建时间',
      'field.assignedDate': '指派时间',
      'field.deadline': '截止日期',
      'field.resolution': '解决方案',
      'field.closedReason': '关闭原因',
      'field.steps': '描述与复现步骤',
      'field.spec': '需求描述',
      'field.verify': '验收标准',
      'attachments.label': '图片与附件',
      'attachments.empty': '详情中未发现内嵌图片或附件',
      'attachments.count': '{count} 个文件',
      'attachment.open': '打开附件 #{id}',
      'image.alt': '正文图片',
      'image.open': '预览图片：{name}',
      'image.preview': '图片预览',
      'image.close': '关闭图片预览',
      'image.failed': '图片加载失败',
      'error.title': '无法加载禅道数据',
      'error.notConfigured': '尚未配置禅道连接，请点击右上角「连接」填写地址和账号',
      'meta.status.active': '激活',
      'meta.status.resolved': '已解决',
      'meta.status.closed': '已关闭',
      'meta.status.unclosed': '未关闭',
      'meta.status.draft': '草稿',
      'meta.status.opened': '已创建',
      'meta.status.changing': '变更中',
      'meta.status.reviewing': '评审中',
      'meta.stage.wait': '未开始',
      'meta.stage.planned': '已计划',
      'meta.stage.projected': '已立项',
      'meta.stage.developing': '研发中',
      'meta.stage.developed': '研发完毕',
      'meta.stage.testing': '测试中',
      'meta.stage.tested': '测试完毕',
      'meta.stage.verified': '已验收',
      'meta.stage.released': '已发布',
      'meta.stage.closed': '已关闭',
      // create story
      'create.button': '提需求',
      'create.title': '提研发需求',
      'create.product': '所属产品',
      'create.product.required': '请选择产品',
      'create.branch': '所属分支',
      'create.module': '所属模块',
      'create.plan': '所属计划',
      'create.reviewer': '评审人',
      'create.needNotReview': '不需要评审',
      'create.assignedTo': '指派给',
      'create.category': '类别',
      'create.category.feature': '功能',
      'create.category.interface': '接口',
      'create.category.performance': '性能',
      'create.category.safe': '安全',
      'create.category.experience': '体验',
      'create.category.improve': '改进',
      'create.category.other': '其他',
      'create.name': '研发需求名称',
      'create.pri': '优先级',
      'create.estimate': '预计工时',
      'create.spec': '描述',
      'create.verify': '验收标准',
      'create.source': '来源',
      'create.sourceNote': '来源备注',
      'create.source.customer': '客户',
      'create.source.user': '用户',
      'create.source.po': '产品经理',
      'create.source.market': '市场',
      'create.source.service': '客服',
      'create.source.operation': '运营',
      'create.source.support': '技术支持',
      'create.source.competitor': '竞争对手',
      'create.source.partner': '合作伙伴',
      'create.source.dev': '开发人员',
      'create.source.tester': '测试人员',
      'create.source.bug': 'Bug',
      'create.source.forum': '论坛',
      'create.source.other': '其他',
      'create.mailto': '抄送给',
      'create.keywords': '关键词',
      'create.save': '保存',
      'create.saveDraft': '保存草稿',
      'create.saving': '正在提交…',
      'create.cancel': '取消',
      'create.hint': '描述与验收标准按纯文本段落保存；暂不支持上传附件和图片，可在创建后到禅道网页端补充。',
      'create.writesDisabled': '写操作未开启，请在「连接」设置中开启后提需求',
      'create.prefill': '在面板中预填',
      'detail.openInZenTao': '在禅道中打开',
    };

    const en = {
      ...panel.words.en,
      'panel.label': 'ZenTao',
      'title': 'ZenTao',
      'subtitle': 'Browse ZenTao products, bugs, and stories',
      'product.label': 'Product',
      'product.all': 'All products',
      'entity.label': 'Type',
      'entity.bugs': 'Bugs',
      'entity.stories': 'Stories',
      'statusFilter.label': 'Scope',
      'statusFilter.unresolved': 'Unresolved',
      'statusFilter.all': 'All',
      'search.placeholder': 'Search id or title…',
      'search.label': 'Search records',
      'filter.mine.on': 'Mine only ({count})',
      'filter.mine.off': 'Mine only ({count})',
      'card.bug': 'Bug',
      'card.story': 'Story',
      'card.draft': 'Story draft',
      'help.open': 'Help',
      'help.title': 'ZenTao panel guide',
      'help.close': 'Close',
      'help.connect.title': 'Connect to ZenTao',
      'help.connect.body': 'Click "Connect" (top right) and fill in the server URL, account, and password.\nTick "Allow write actions" in the connect dialog to create stories or update records.',
      'help.browse.title': 'Browse & filter',
      'help.browse.body': 'Switch between Bugs and Stories with "Type"; pick one product or all products.\nCombine scope (unclosed/all), "mine only", and id/title search.\nClick a row for details: fields, description, acceptance criteria, attachments, and history.',
      'help.create.title': 'Create a story (three ways)',
      'help.create.body': '1. Panel: click "New story" above the story list, fill the form, and save (drafts supported).\n2. Chat draft: describe the story in chat; the agent returns a draft card — click "Prefill in panel", review, and save.\n3. Chat creation: ask the agent to create it directly; confirm on the approval card.\nReviewers default to the configured product reviewers; tick "No review needed" to skip. Attachments: add them in the ZenTao web UI afterwards (see "Open in ZenTao" on the detail pane).',
      'help.actions.title': 'Record actions',
      'help.actions.body': 'Action bar at the bottom of the detail pane: assign, resolve (bugs), close, activate, comment.\nAll writes require "Allow write actions"; every action is verified by reading back.',
      'help.chat.title': 'Chat integration',
      'help.chat.body': '"Send to chat" on the detail pane copies a /zentao command into the composer.\nClick "Open in panel" on any chat card to jump back to the record.',
      'help.commands.title': 'Slash commands',
      'help.commands.body': '/zentao <id>: look up a bug or story\n/zentao bug <id> or /zentao story <id>: specific type\n/zentao-mine: my unfinished bugs and stories\n/zentao-help: show this guide',
      'help.tips.title': 'Tips',
      'help.tips.body': 'Description and acceptance criteria are saved as plain-text paragraphs.\nEmpty fields use defaults (priority 3, category feature).\nEvery creation is verified by reading back; failures are reported explicitly.',
      'card.total': '{total} records',
      'card.openInPanel': 'Open in panel',
      'card.openFailed': 'Could not open the panel. Open ZenTao in the sidebar and retry.',
      'command.mine': 'My related unfinished work',
      'command.record': 'Record detail',
      'command.scope': 'Assigned to me or created by me',
      'command.emptyGroup': 'No unfinished records',
      'command.unavailable': 'Incomplete result; full count unknown',
      'command.expand': 'Show {count} more saved records',
      'command.savedCount': 'This message saved {shown}/{total} records. Run the command again for a newer result (up to 50 per category).',
      'command.legacy': 'Historical text summary: priority and other metadata were not saved; expansion shows saved records only.',
      'command.legacyDetail': 'Restored from the historical text snapshot; this is not a live record.',
      'command.fallback': 'Could not parse this historical result. Original text is preserved.',
      'command.failed': 'ZenTao query failed. Please retry.',
      'card.assignee': 'Assignee',
      'card.product': 'Product',
      'card.files': '{count} files',
      'card.empty': 'No structured result to show',
      'refresh': 'Refresh',
      'refreshing': 'Refreshing…',
      'list.label': 'List',
      'list.count': '{total} total, showing first {shown}',
      'list.truncated': 'Large result: showing the newest {shown} records only. Narrow by product, scope, or search to see the rest.',
      'list.incomplete': 'Some products failed to load; showing {shown} loaded records, full count unknown.',
      'list.focusHint': 'Focused from chat: #{id} (highlighted once the list loads)',
      'list.loading': 'Loading…',
      'list.empty': 'No records match in this product',
      'list.retry': 'Retry',
      'detail.empty.title': 'Select a record to see details',
      'detail.empty.body': 'Pick one from the list, or refresh to load the latest data.',
      'detail.loading': 'Loading detail…',
      'detail.error': 'Failed to load: {message}',
      'settings.title': 'Connect to ZenTao',
      'settings.close': 'Close',
      'settings.baseURL': 'Server URL',
      'settings.baseURL.hint': 'e.g. https://zentao.example.com/zentao',
      'settings.account': 'Account',
      'settings.password': 'Password',
      'settings.keepPassword': 'Leave blank to keep the saved password',
      'settings.allowWrites': 'Allow write actions (assign/resolve/close/activate/comment/create story)',
      'settings.save': 'Save & sign in',
      'settings.saving': 'Verifying…',
      'settings.saved': 'Connected',
      'settings.cancel': 'Cancel',
      'settings.writesOn': 'Writes enabled',
      'settings.writesOff': 'Writes disabled',
      'actions.label': 'Actions',
      'actions.assign': 'Assign',
      'actions.resolve': 'Resolve',
      'actions.close': 'Close',
      'actions.activate': 'Activate',
      'actions.comment': 'Comment',
      'actions.commentPlaceholder': 'Comment (optional)',
      'actions.commentRequired': 'Comment (required, recorded on the record)',
      'actions.assignedTo': 'Assign to',
      'actions.resolution': 'Resolution',
      'actions.resolution.fixed': 'Fixed',
      'actions.resolution.wontfix': "Won't fix",
      'actions.resolution.duplicate': 'Duplicate',
      'actions.resolution.postponed': 'Postponed',
      'actions.resolution.willnotfix': 'Will not fix',
      'actions.resolution.notrepro': 'Not reproducible',
      'actions.resolution.bydesign': 'By design',
      'actions.closedReason': 'Close reason',
      'actions.duplicateBug': 'Duplicate bug id',
      'actions.closedReason.done': 'Done',
      'actions.closedReason.duplicate': 'Duplicate',
      'actions.closedReason.postponed': 'Postponed',
      'actions.closedReason.willnotdo': 'Will not do',
      'actions.closedReason.cancel': 'Cancelled',
      'actions.closedReason.bydesign': 'By design',
      'actions.execute': 'Confirm',
      'actions.cancel': 'Cancel',
      'actions.executing': 'Executing…',
      'actions.success': 'Done, the record is updated',
      'actions.successComment': 'Comment submitted',
      'actions.writesDisabled': 'Writes are disabled — enable them in the Connect dialog',
      'actions.failed': 'Failed: {message}',
      'history.title': 'History',
      'history.jump': 'View history',
      'history.empty': 'No history yet.',
      'history.unavailable': 'This ZenTao API did not return history.',
      'history.more': 'Show later entries ({count})',
      'history.changes': 'Field changes',
      'history.unknownActor': 'Unknown user',
      'history.action.opened': 'Created',
      'history.action.assigned': 'Assigned',
      'history.action.assignedTo': 'Assigned to {name}',
      'history.action.confirmed': 'Confirmed',
      'history.action.resolved': 'Resolved',
      'history.action.closed': 'Closed',
      'history.action.activated': 'Reactivated',
      'history.action.edited': 'Edited',
      'history.action.commented': 'Added a comment',
      'history.action.changed': 'Changed',
      'history.action.reviewed': 'Reviewed',
      'history.action.unknown': 'Updated the record',
      'field.title': 'Title',
      'field.status': 'Status',
      'field.stage': 'Stage',
      'field.severity': 'Severity',
      'field.pri': 'Priority',
      'field.type': 'Type',
      'field.estimate': 'Estimate',
      'field.assignedTo': 'Assigned to',
      'field.openedBy': 'Opened by',
      'field.openedDate': 'Opened',
      'field.assignedDate': 'Assigned',
      'field.deadline': 'Deadline',
      'field.resolution': 'Resolution',
      'field.closedReason': 'Closed reason',
      'field.steps': 'Description & repro steps',
      'field.spec': 'Description',
      'field.verify': 'Acceptance criteria',
      'attachments.label': 'Images & attachments',
      'attachments.empty': 'No embedded images or attachments found',
      'attachments.count': '{count} files',
      'attachment.open': 'Open attachment #{id}',
      'image.alt': 'Inline image',
      'image.open': 'Preview image: {name}',
      'image.preview': 'Image preview',
      'image.close': 'Close image preview',
      'image.failed': 'Could not load image',
      'error.title': 'Cannot load ZenTao data',
      'error.notConfigured': 'No ZenTao connection configured — click "Connect" to fill in the server URL and account',
      'meta.status.active': 'Active',
      'meta.status.resolved': 'Resolved',
      'meta.status.closed': 'Closed',
      'meta.status.unclosed': 'Unclosed',
      'meta.status.draft': 'Draft',
      'meta.status.opened': 'Opened',
      'meta.status.changing': 'Changing',
      'meta.status.reviewing': 'Reviewing',
      'meta.stage.wait': 'Wait',
      'meta.stage.planned': 'Planned',
      'meta.stage.projected': 'Projected',
      'meta.stage.developing': 'Developing',
      'meta.stage.developed': 'Developed',
      'meta.stage.testing': 'Testing',
      'meta.stage.tested': 'Tested',
      'meta.stage.verified': 'Verified',
      'meta.stage.released': 'Released',
      'meta.stage.closed': 'Closed',
      // create story
      'create.button': 'New story',
      'create.title': 'Create story',
      'create.product': 'Product',
      'create.product.required': 'Select a product',
      'create.branch': 'Branch',
      'create.module': 'Module',
      'create.plan': 'Plan',
      'create.reviewer': 'Reviewers',
      'create.needNotReview': 'No review needed',
      'create.assignedTo': 'Assign to',
      'create.category': 'Category',
      'create.category.feature': 'Feature',
      'create.category.interface': 'Interface',
      'create.category.performance': 'Performance',
      'create.category.safe': 'Security',
      'create.category.experience': 'Experience',
      'create.category.improve': 'Improvement',
      'create.category.other': 'Other',
      'create.name': 'Story title',
      'create.pri': 'Priority',
      'create.estimate': 'Estimate (hours)',
      'create.spec': 'Description',
      'create.verify': 'Acceptance criteria',
      'create.source': 'Source',
      'create.sourceNote': 'Source note',
      'create.source.customer': 'Customer',
      'create.source.user': 'User',
      'create.source.po': 'Product owner',
      'create.source.market': 'Market',
      'create.source.service': 'Service',
      'create.source.operation': 'Operation',
      'create.source.support': 'Support',
      'create.source.competitor': 'Competitor',
      'create.source.partner': 'Partner',
      'create.source.dev': 'Developer',
      'create.source.tester': 'Tester',
      'create.source.bug': 'Bug',
      'create.source.forum': 'Forum',
      'create.source.other': 'Other',
      'create.mailto': 'CC',
      'create.keywords': 'Keywords',
      'create.save': 'Save',
      'create.saveDraft': 'Save as draft',
      'create.saving': 'Submitting…',
      'create.cancel': 'Cancel',
      'create.hint': 'Description and acceptance criteria are saved as plain-text paragraphs. Attachments are not supported here; add them in the ZenTao web UI after creating.',
      'create.writesDisabled': 'Writes are disabled — enable them in the Connect dialog to create stories',
      'create.prefill': 'Prefill in panel',
      'detail.openInZenTao': 'Open in ZenTao',
    };

    /** One JSON call through the Host proxy route. */
    async function api(action, args, signal) {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action, args: args ?? {} }),
        signal,
      });
      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('json')) throw new Error(`代理返回了非 JSON 响应（HTTP ${response.status}）`);
      const payload = await response.json();
      if (!payload.ok) throw new Error(payload.message ?? String(payload.code ?? '未知错误'));
      return payload;
    }

    const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp']);

    function previewFileUrl(id) {
      return `${FILE_PREFIX}${id}?preview=1`;
    }

    function resolveWebUrl(value, base) {
      if (!value?.trim()) return null;
      try {
        const url = new URL(value, base);
        if ((url.protocol === 'http:' || url.protocol === 'https:') && !url.username && !url.password) return url;
      } catch { /* Invalid relative or absolute address. */ }
      return null;
    }

    function richImageSource(src, base) {
      const url = resolveWebUrl(src, base);
      if (url && base && url.origin === base.origin && url.pathname.startsWith(base.pathname)) {
        const file = /^file-read-(\d+)(?:\.[a-z0-9]+)?$/i.exec(url.pathname.slice(base.pathname.length));
        if (file) return previewFileUrl(file[1]);
      }
      if (/^data:image\/(?:png|jpeg|gif|webp|bmp);base64,/i.test(src)) return src;
      return url?.href ?? null;
    }

    const RICH_TEXT_TAGS = new Set(
      'a b blockquote br caption code col colgroup dd del div dl dt em h1 h2 h3 h4 h5 h6 hr i li mark ol p pre s small span strong sub sup table tbody td tfoot th thead tr u ul'.split(' '),
    );
    const RICH_TEXT_OMIT = new Set(['script', 'style', 'iframe', 'object', 'embed', 'template', 'noscript', 'form']);
    const RICH_TEXT_STYLE = [
      'color', 'backgroundColor', 'fontSize', 'fontStyle', 'fontWeight', 'lineHeight',
      'textAlign', 'textDecoration', 'verticalAlign', 'whiteSpace', 'paddingLeft', 'width',
    ];

    /** Render formatting from an inert document fragment with explicit tags and attributes. */
    function renderRichText(nodes, t, base) {
      return Array.from(nodes, (node, key) => {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent;
        if (!(node instanceof HTMLElement) || RICH_TEXT_OMIT.has(node.localName)) return null;
        if (node.localName === 'img') {
          const src = richImageSource(node.getAttribute('src')?.trim() ?? '', base);
          const alt = node.getAttribute('alt') || t('image.alt');
          const width = node.getAttribute('width')?.trim() ?? '';
          const size = /^\d+(?:\.\d+)?%?$/.test(width) ? (width.endsWith('%') ? width : `${width}px`) : undefined;
          return h(PreviewImage, { key, t, src, alt, width: node.style.width || size });
        }

        const children = node.childNodes.length > 0 ? renderRichText(node.childNodes, t, base) : undefined;
        // A linked image has its own button, so its surrounding link becomes formatting.
        const tag = node.localName === 'a' && node.querySelector('img') ? 'span' : node.localName;
        if (!RICH_TEXT_TAGS.has(tag)) return h(React.Fragment, { key }, children);
        const style = {};
        for (const property of RICH_TEXT_STYLE) {
          if (node.style[property]) style[property] = node.style[property];
        }
        const props = { key, style, title: node.getAttribute('title') ?? undefined };
        if (tag === 'a') {
          props.href = resolveWebUrl(node.getAttribute('href'), base)?.href;
          props.target = '_blank';
          props.rel = 'noopener noreferrer';
        }
        if (tag === 'td' || tag === 'th') {
          props.colSpan = node.getAttribute('colspan') ?? undefined;
          props.rowSpan = node.getAttribute('rowspan') ?? undefined;
        }
        return h(tag, props, children);
      });
    }

    function RichText({ t, html, baseURL }) {
      const base = resolveWebUrl(baseURL ? `${baseURL.replace(/\/+$/, '')}/` : '');
      const template = document.createElement('template');
      template.innerHTML = html;
      return h('div', { className: 'zentao-steps' }, renderRichText(template.content.childNodes, t, base));
    }

    function formatDateTime(value) {
      if (!value || typeof value !== 'string') return null;
      const parsed = Date.parse(value.includes('T') ? value : value.replace(' ', 'T'));
      if (Number.isNaN(parsed)) return value;
      return new Date(parsed).toLocaleString();
    }

    /** CSS for the whole panel: theme tokens only. */
    function PanelStyles() {
      return h('style', { dangerouslySetInnerHTML: { __html: CSS } });
    }

    function Chip({ tone, children }) {
      return h('span', { className: `zentao-chip zentao-chip-${tone}` }, children);
    }

    function statusChip(t, status) {
      const key = `meta.status.${status}`;
      const known = zh[key] !== undefined;
      const label = known ? t(key) : String(status ?? '-');
      const tone = status === 'closed' ? 'idle'
        : status === 'resolved' || status === 'verified' || status === 'released' ? 'success'
        : status === 'draft' ? 'idle'
        : 'warn';
      return h(Chip, { tone }, label);
    }

    function stageChip(t, stage) {
      if (stage === null || stage === undefined || stage === '') return null;
      const key = `meta.stage.${stage}`;
      const known = zh[key] !== undefined;
      const label = known ? t(key) : String(stage);
      const tone = stage === 'closed' ? 'idle' : stage === 'developed' || stage === 'tested' || stage === 'verified' || stage === 'released' ? 'success' : 'warn';
      return h(Chip, { tone }, label);
    }

    function levelChip(t, label, value) {
      if (value === null || value === undefined || value === '') return null;
      const tone = Number(value) === 1 ? 'error' : Number(value) === 2 ? 'warn' : 'idle';
      return h(Chip, { tone }, `${label} ${value}`);
    }

    /** One record row in the list pane. */
    function RecordRow({ t, entity, record, selected, onSelect }) {
      const chips = entity === 'stories'
        ? [statusChip(t, record.status), stageChip(t, record.stage), levelChip(t, t('field.pri'), record.pri)]
        : [statusChip(t, record.status), levelChip(t, t('field.severity'), record.severity), levelChip(t, t('field.pri'), record.pri)];
      return h('button', {
        type: 'button',
        className: `zentao-row${selected ? ' zentao-row-selected' : ''}`,
        'aria-label': `#${record.id} ${record.title}`,
        'aria-pressed': selected,
        onClick: () => onSelect(record.id),
      },
        h('span', { className: 'zentao-row-id' }, `#${record.id}`),
        h('span', { className: 'zentao-row-main' },
          h('span', { className: 'zentao-row-title' }, record.title),
          h('span', { className: 'zentao-row-meta' },
            ...chips,
            record.assignedTo ? h('span', { className: 'zentao-row-assignee' }, `→ ${record.assignedTo}`) : null,
          ),
        ),
      );
    }

    /** Shared help sections; rendered in the panel dialog and the /zentao-help card. */
    const HELP_SECTIONS = ['connect', 'browse', 'create', 'actions', 'chat', 'commands', 'tips'];
    function HelpContent({ t }) {
      return h('div', { className: 'zentao-help' },
        HELP_SECTIONS.map(section => h('section', { key: section, className: 'zentao-help-section' },
          h('h3', { className: 'zentao-help-heading' }, t(`help.${section}.title`)),
          h('ul', { className: 'zentao-help-list' },
            t(`help.${section}.body`).split('\n').map((line, index) => h('li', { key: index }, line))))));
    }

    function HelpDialog({ t, onClose }) {
      return h(Modal, {
        open: true, title: t('help.title'), closeLabel: t('help.close'), onClose,
        className: 'eden-service-dialog zentao-help-dialog',
        footer: h(Button, { variant: 'outline', onClick: onClose }, t('help.close')),
      }, h(HelpContent, { t }));
    }

    /** Connection settings dialog: server URL, account, password, write switch. */
    function ConnectionDialog({ t, status, needsAuth, message, onClose, onSaved }) {
      const [baseURL, setBaseURL] = React.useState(status?.baseURL ?? '');
      const [account, setAccount] = React.useState(status?.account ?? '');
      const [password, setPassword] = React.useState('');
      const [allowWrites, setAllowWrites] = React.useState(status?.allowWrites ?? false);
      const requiresPassword = needsAuth || !status?.configured || baseURL !== status.baseURL || account !== status.account;
      return h(panel.ConnectionForm, {
        title: t('settings.title'), closeLabel: t('settings.close'), cancelLabel: t('settings.cancel'),
        saveLabel: t('settings.save'), savingLabel: t('settings.saving'), onClose, onSaved, message,
        disabled: !baseURL.trim() || !account.trim() || (requiresPassword && !password),
        onSave: signal => api('saveConnection', { baseURL, account, password: password || undefined, allowWrites }, signal),
      }, busy => h(React.Fragment, null,
        h('label', null, h('span', null, t('settings.baseURL')), h(panel.Field, {
          name: 'baseURL', required: true, disabled: busy, value: baseURL, placeholder: t('settings.baseURL.hint'),
          onChange: event => setBaseURL(event.target.value), 'data-modal-autofocus': '',
        })),
        h('label', null, h('span', null, t('settings.account')), h(panel.Field, {
          name: 'account', required: true, disabled: busy, value: account, autoComplete: 'off',
          onChange: event => setAccount(event.target.value),
        })),
        h('label', null, h('span', null, t('settings.password')), h(panel.Field, {
          name: 'password', type: 'password', required: requiresPassword, disabled: busy, value: password,
          placeholder: requiresPassword ? '' : t('settings.keepPassword'), autoComplete: 'new-password',
          onChange: event => setPassword(event.target.value),
        })),
        h('div', { className: 'eden-service-form-switch' },
          h('span', null, t('settings.allowWrites')),
          h(Switch, { label: t('settings.allowWrites'), checked: allowWrites, disabled: busy, onChange: setAllowWrites }))));
    }

    /** Option lists mirroring the ZenTao story form's lang lists. */
    const STORY_CATEGORIES = ['feature', 'interface', 'performance', 'safe', 'experience', 'improve', 'other'];
    const STORY_SOURCES = ['customer', 'user', 'po', 'market', 'service', 'operation', 'support', 'competitor', 'partner', 'dev', 'tester', 'bug', 'forum', 'other'];
    const STORY_PRIORITIES = ['1', '2', '3', '4'];

    /** "realname (account)" when the real name is known, else the account. */
    function accountLabel(users, account) {
      const user = (users ?? []).find(item => item.account === account);
      return user && user.realname && user.realname !== account ? `${user.realname} (${account})` : account;
    }

    /** Web URL of one record's ZenTao page (query form works in every URL mode). */
    function zentaoPageUrl(baseURL, module, id) {
      return baseURL ? `${String(baseURL).replace(/\/+$/, '')}/index.php?m=${module}&f=view&${module}ID=${id}` : null;
    }

    /**
     * "提需求" dialog. Fields follow the ZenTao web form's order. Product
     * pickers (modules, plans, reviewers, branches) reload when the product
     * changes and cancel on the way out; reviewers default to the product's
     * configured list.
     */
    function CreateStoryDialog({ t, products, productId, initial, onClose, onCreated }) {
      const init = initial ?? {};
      const [product, setProduct] = React.useState(
        typeof productId === 'number' ? String(productId)
          : Number(init.productId) > 0 ? String(init.productId) : '');
      const [options, setOptions] = React.useState(null);
      const [optionsError, setOptionsError] = React.useState(null);
      const [branch, setBranch] = React.useState('');
      const [module, setModule] = React.useState('');
      const [plan, setPlan] = React.useState('');
      const [reviewer, setReviewer] = React.useState([]);
      const [needNotReview, setNeedNotReview] = React.useState(false);
      const [assignedTo, setAssignedTo] = React.useState(String(init.assignedTo ?? ''));
      const [category, setCategory] = React.useState(STORY_CATEGORIES.includes(init.category) ? init.category : 'feature');
      const [title, setTitle] = React.useState(String(init.title ?? ''));
      const [pri, setPri] = React.useState(STORY_PRIORITIES.includes(String(init.pri)) ? String(init.pri) : '3');
      const [estimate, setEstimate] = React.useState(init.estimate != null && init.estimate !== '' ? String(init.estimate) : '');
      const [spec, setSpec] = React.useState(String(init.spec ?? ''));
      const [verify, setVerify] = React.useState(String(init.verify ?? ''));
      const [source, setSource] = React.useState(STORY_SOURCES.includes(init.source) ? init.source : '');
      const [sourceNote, setSourceNote] = React.useState(String(init.sourceNote ?? ''));
      const [mailto, setMailto] = React.useState(Array.isArray(init.mailto) ? init.mailto : []);
      const [keywords, setKeywords] = React.useState(String(init.keywords ?? ''));
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState(null);

      React.useEffect(() => {
        setOptions(null);
        setOptionsError(null);
        setBranch('');
        setModule('');
        setPlan('');
        setReviewer(Array.isArray(init.reviewer) ? [...init.reviewer] : []);
        setNeedNotReview(init.needNotReview === true);
        if (!product) return undefined;
        const request = new AbortController();
        api('storyFormOptions', { productId: Number(product) }, request.signal).then(payload => {
          if (request.signal.aborted) return;
          setOptions(payload);
          setReviewer(Array.isArray(init.reviewer) && init.reviewer.length > 0
            ? [...init.reviewer]
            : (payload.defaultReviewers ?? []));
          if ((payload.branches ?? []).length > 0) setBranch(String(payload.branches[0].id));
          if (init.module != null && (payload.modules ?? []).some(item => String(item.id) === String(init.module))) setModule(String(init.module));
          if (init.plan != null && (payload.plans ?? []).some(item => String(item.id) === String(init.plan))) setPlan(String(init.plan));
        }, err => {
          if (!request.signal.aborted) setOptionsError(err);
        });
        return () => request.abort();
      }, [product]);

      const users = options?.users ?? [];
      const branches = options?.branches ?? [];
      const modules = options?.modules ?? [];
      const plans = options?.plans ?? [];
      const reviewers = options?.reviewers ?? [];
      const productIdNum = Number(product);
      const canSubmit = options !== null
        && Number.isInteger(productIdNum) && productIdNum > 0
        && title.trim().length > 0
        && (needNotReview || reviewer.length > 0)
        && (branches.length === 0 || branch !== '');

      const submit = draft => {
        setBusy(true);
        setError(null);
        api('createStory', {
          productId: productIdNum,
          title: title.trim(),
          branch: branch || undefined,
          module: module || undefined,
          plan: plan || undefined,
          assignedTo: assignedTo || undefined,
          category,
          pri,
          estimate: estimate === '' ? undefined : estimate,
          source: source || undefined,
          sourceNote: source && sourceNote ? sourceNote : undefined,
          reviewer: needNotReview ? [] : reviewer,
          needNotReview,
          mailto,
          keywords: keywords.trim() || undefined,
          spec: spec.trim() || undefined,
          verify: verify.trim() || undefined,
          draft,
        }).then(payload => {
          setBusy(false);
          onCreated(payload.story);
        }, err => {
          setBusy(false);
          setError(err);
        });
      };

      const input = { disabled: busy };
      const field = (label, control, span) => h('label', { className: span ? 'zentao-create-span' : null }, h('span', null, label), control);
      const select = (value, onChange, children, extra = {}) =>
        h(panel.Field, { as: 'select', value, ...input, ...extra, onChange: event => onChange(event.target.value) }, children);
      const none = h('option', { key: 'none', value: '' }, '—');
      const multi = (value, onChange, accounts, extra = {}) =>
        h(panel.Field, {
          as: 'select', className: 'zentao-multi', multiple: true, size: 4, ...input, ...extra, value,
          onChange: event => onChange(Array.from(event.target.selectedOptions).map(option => option.value)),
        }, accounts.map(account => h('option', { key: account, value: account }, accountLabel(users, account))));

      return h(Modal, {
        open: true, title: t('create.title'), closeLabel: t('create.cancel'), onClose,
        className: 'eden-service-dialog zentao-create-dialog',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'outline', onClick: onClose, disabled: busy }, t('create.cancel')),
          h(Button, { variant: 'outline', disabled: busy || !canSubmit, onClick: () => submit(true) }, t('create.saveDraft')),
          h(Button, { disabled: busy || !canSubmit, onClick: () => submit(false) }, busy ? t('create.saving') : t('create.save'))),
      }, h('div', { className: 'zentao-create-grid' },
        typeof productId === 'number' ? null
          : field(t('create.product'), select(product, setProduct,
              [h('option', { key: '', value: '' }, t('create.product.required')),
                ...(products ?? []).map(item => h('option', { key: item.id, value: String(item.id) }, item.name))])) ,
        branches.length > 0
          ? field(t('create.branch'), select(branch, setBranch, [none, ...branches.map(item => h('option', { key: item.id, value: String(item.id) }, item.name))]))
          : null,
        field(t('create.module'), select(module, setModule, [none, ...modules.map(item => h('option', { key: item.id, value: String(item.id) }, item.name))])),
        field(t('create.plan'), select(plan, setPlan, [none, ...plans.map(item => h('option', { key: item.id, value: String(item.id) }, `#${item.id} ${item.title}`))])),
        field(t('create.reviewer'),
          multi(needNotReview ? [] : reviewer, setReviewer, reviewers, { size: 3, disabled: busy || needNotReview }), true),
        h('label', { className: 'zentao-create-check zentao-create-span' },
          h('input', { type: 'checkbox', checked: needNotReview, disabled: busy, onChange: event => setNeedNotReview(event.target.checked) }),
          h('span', null, t('create.needNotReview'))),
        field(t('create.assignedTo'), select(assignedTo, setAssignedTo, [none, ...users.map(user => h('option', { key: user.account, value: user.account }, accountLabel(users, user.account)))])),
        field(t('create.category'), select(category, setCategory, STORY_CATEGORIES.map(value => h('option', { key: value, value }, t(`create.category.${value}`))))),
        field(t('create.name'), h(panel.Field, { value: title, maxLength: 255, ...input, onChange: event => setTitle(event.target.value) }), true),
        field(t('create.pri'), select(pri, setPri, STORY_PRIORITIES.map(value => h('option', { key: value, value }, value)))),
        field(t('create.estimate'), h(panel.Field, { type: 'number', min: 0, step: '0.5', value: estimate, ...input, onChange: event => setEstimate(event.target.value) })),
        field(t('create.spec'), h(panel.Field, { as: 'textarea', rows: 5, value: spec, ...input, onChange: event => setSpec(event.target.value) }), true),
        field(t('create.verify'), h(panel.Field, { as: 'textarea', rows: 4, value: verify, ...input, onChange: event => setVerify(event.target.value) }), true),
        field(t('create.source'), select(source, setSource, [none, ...STORY_SOURCES.map(value => h('option', { key: value, value }, t(`create.source.${value}`)))])),
        field(t('create.sourceNote'), h(panel.Field, { value: sourceNote, ...input, disabled: busy || !source, onChange: event => setSourceNote(event.target.value) })),
        field(t('create.mailto'), multi(mailto, setMailto, users.map(user => user.account)), true),
        field(t('create.keywords'), h(panel.Field, { value: keywords, ...input, onChange: event => setKeywords(event.target.value) }), true),
      ),
      h('p', { className: 'zentao-create-hint' }, t('create.hint')),
      error !== null || optionsError !== null
        ? h('p', { className: 'zentao-create-error', role: 'alert' }, String((error ?? optionsError).message ?? error ?? optionsError))
        : null);
    }

    /** One write action's inline form inside the detail pane. */
    function ActionForm({ t, entity, record, op, users, onDone, onError }) {
      const [assignedTo, setAssignedTo] = React.useState('');
      const [resolution, setResolution] = React.useState('fixed');
      const [duplicateBug, setDuplicateBug] = React.useState('');
      const [closedReason, setClosedReason] = React.useState('done');
      const [comment, setComment] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const commentRequired = op === 'resolve' || op === 'close' || op === 'activate';

      const execute = () => {
        setBusy(true);
        api('write', {
          kind: entity === 'stories' ? 'story' : 'bug',
          id: record.id,
          op,
          assignedTo: assignedTo || undefined,
          resolution: op === 'resolve' ? resolution : undefined,
          duplicateBug: op === 'resolve' && resolution === 'duplicate' ? (Number(duplicateBug) || undefined) : undefined,
          closedReason: op === 'close' && entity === 'stories' ? closedReason : undefined,
          comment: comment || undefined,
        }).then((payload) => {
          setBusy(false);
          onDone(payload);
        }, (err) => {
          setBusy(false);
          onError(err);
        });
      };

      const inputProps = { disabled: busy };
      return h('div', { className: 'zentao-action-form' },
        op === 'assign' || op === 'activate'
          ? h('label', { className: 'zentao-field' },
              h('span', { className: 'zentao-field-label' }, t('actions.assignedTo')),
              h(panel.Field, { as: 'select', value: assignedTo, ...inputProps, onChange: (e) => setAssignedTo(e.target.value) },
                h('option', { value: '' }, '—'),
                (users ?? []).map((user) => h('option', { key: user.account, value: user.account }, `${user.realname} (${user.account})`))))
          : null,
        op === 'resolve' && entity !== 'stories'
          ? h('label', { className: 'zentao-field' },
              h('span', { className: 'zentao-field-label' }, t('actions.resolution')),
              h(panel.Field, { as: 'select', value: resolution, ...inputProps, onChange: (e) => setResolution(e.target.value) },
                ['fixed', 'notrepro', 'duplicate', 'bydesign', 'postponed', 'willnotfix', 'wontfix'].map((value) => h('option', { key: value, value }, t(`actions.resolution.${value}`)))))
          : null,
        op === 'resolve' && entity !== 'stories' && resolution === 'duplicate'
          ? h('label', { className: 'zentao-field' },
              h('span', { className: 'zentao-field-label' }, t('actions.duplicateBug')),
              h(panel.Field, { type: 'number', min: 1, value: duplicateBug, ...inputProps, onChange: (e) => setDuplicateBug(e.target.value) }))
          : null,
        op === 'close' && entity === 'stories'
          ? h('label', { className: 'zentao-field' },
              h('span', { className: 'zentao-field-label' }, t('actions.closedReason')),
              h(panel.Field, { as: 'select', value: closedReason, ...inputProps, onChange: (e) => setClosedReason(e.target.value) },
                ['done', 'duplicate', 'postponed', 'willnotdo', 'cancel', 'bydesign'].map((value) => h('option', { key: value, value }, t(`actions.closedReason.${value}`)))))
          : null,
        h('label', { className: 'zentao-field' },
          h('span', { className: 'zentao-field-label' }, commentRequired ? t('actions.commentRequired') : t('actions.commentPlaceholder')),
          h(panel.Field, { as: 'textarea', rows: 3, value: comment, ...inputProps, onChange: (e) => setComment(e.target.value) })),
        h('div', { className: 'zentao-action-buttons' },
          h('button', { type: 'button', className: 'zentao-button', disabled: busy, onClick: onDone }, t('actions.cancel')),
          h('button', { type: 'button', className: 'zentao-button zentao-button-primary', disabled: busy || (commentRequired && !comment.trim()), onClick: execute },
            busy ? t('actions.executing') : t('actions.execute'))),
      );
    }

    /** Write-action bar of the detail pane (op picker + inline form). */
    function ActionsBar({ t, entity, record, allowWrites, onChanged }) {
      const [openOp, setOpenOp] = React.useState(null);
      const [users, setUsers] = React.useState(null);
      const [feedback, setFeedback] = React.useState(null);

      const open = (op) => {
        setOpenOp(op);
        setFeedback(null);
        if ((op === 'assign' || op === 'activate') && users === null) {
          api('users').then((payload) => setUsers(payload.users), () => setUsers([]));
        }
      };
      const done = () => {
        setOpenOp(null);
        setFeedback({ ok: true, op });
        onChanged();
      };
      const failed = (error) => {
        setFeedback({ ok: false, message: error.message ?? String(error) });
      };

      if (!allowWrites) {
        return h('div', { className: 'zentao-actions zentao-actions-disabled' }, t('actions.writesDisabled'));
      }
      const ops = entity === 'stories'
        ? (['assign', 'close', 'activate', 'comment'])
        : (['assign', 'resolve', 'close', 'activate', 'comment']);
      return h('div', { className: 'zentao-actions' },
        h('div', { className: 'zentao-section-label' }, t('actions.label')),
        h('div', { className: 'zentao-actions-row' },
          ops.map((op) => h('button', {
            key: op, type: 'button',
            className: `zentao-button zentao-action-op${openOp === op ? ' zentao-action-op-active' : ''}`,
            onClick: () => (openOp === op ? setOpenOp(null) : open(op)),
          }, t(`actions.${op}`)))),
        openOp !== null
          ? h(ActionForm, { t, entity, record, op: openOp, users, onDone: done, onError: failed })
          : null,
        feedback !== null
          ? h('div', { className: `zentao-action-feedback${feedback.ok ? ' zentao-action-feedback-ok' : ' zentao-action-feedback-err'}`, role: 'status' },
              feedback.ok ? (feedback.op === 'comment' ? t('actions.successComment') : t('actions.success')) : t('actions.failed', { message: feedback.message }))
          : null,
      );
    }

    function PreviewImage({ t, src, alt, width, thumbnail = false }) {
      const [status, setStatus] = React.useState('loading');
      const [open, setOpen] = React.useState(false);
      const closePreview = React.useCallback(() => setOpen(false), []);
      if (!src || status === 'failed') {
        return h('span', { className: 'zentao-image-failed', role: 'status', title: alt }, t('image.failed'));
      }
      return h(React.Fragment, null,
        h('button', {
          type: 'button',
          className: `zentao-image-button ${thumbnail ? 'zentao-attachment-frame' : 'zentao-inline-image'}`,
          style: width ? { width } : undefined,
          'aria-label': t('image.open', { name: alt }),
          'aria-haspopup': 'dialog',
          disabled: status !== 'ready',
          onClick: (event) => {
            event.currentTarget.focus();
            setOpen(true);
          },
        }, h('img', {
          src, alt, loading: thumbnail ? 'lazy' : undefined, referrerPolicy: 'no-referrer',
          onLoad: () => setStatus('ready'),
          onError: () => setStatus('failed'),
        })),
        open ? h(ImageLightbox, {
          src, alt, labels: { dialog: t('image.preview'), close: t('image.close') }, onClose: closePreview,
        }) : null,
      );
    }

    /** Attachments section of the detail pane. */
    function Attachments({ t, richFiles }) {
      if (!richFiles || richFiles.length === 0) {
        return h('div', { className: 'zentao-attachments-empty' }, t('attachments.empty'));
      }
      return h('div', { className: 'zentao-attachments' },
        h('div', { className: 'zentao-section-label' }, `${t('attachments.label')} · ${t('attachments.count', { count: richFiles.length })}`),
        h('div', { className: 'zentao-attachment-grid' }, richFiles.map((file) => {
          const ext = String(file.extension ?? '').trim().replace(/^\./, '').toLowerCase();
          const isImage = IMAGE_EXTENSIONS.has(ext);
          const url = `${FILE_PREFIX}${file.id}`;
          const name = file.title || (ext ? `#${file.id} .${ext}` : `#${file.id}`);
          return h('div', { className: 'zentao-attachment', key: file.id },
            isImage
              ? h(PreviewImage, { t, src: previewFileUrl(file.id), alt: name, thumbnail: true })
              : h('a', { href: url, target: '_blank', rel: 'noreferrer', className: 'zentao-attachment-link' },
                  `${t('attachment.open', { id: file.id })}`),
            h('span', { className: 'zentao-attachment-name', title: name }, name),
          );
        })),
      );
    }

    const HISTORY_PAGE_SIZE = 8;

    function RecordHistory({ t, history, baseURL, names, headingRef }) {
      const [limit, setLimit] = React.useState(HISTORY_PAGE_SIZE);
      const title = t('history.title');
      const person = account => names?.get(account) || account;
      const valueLabel = (field, value) => {
        if (!value) return '—';
        if (field === 'assignedTo') return person(value);
        const key = field === 'status' || field === 'stage' ? `meta.${field}.${value}` : `actions.${field}.${value}`;
        return Object.hasOwn(zh, key) ? t(key) : value;
      };
      return h('section', { className: 'zentao-section zentao-history', 'aria-label': title },
        h('h3', { className: 'zentao-history-title', tabIndex: -1, ref: headingRef }, title),
        !history?.length ? h('p', { className: 'zentao-history-empty' }, t(history ? 'history.empty' : 'history.unavailable'))
          : h('ol', { className: 'zentao-history-list' }, history.slice(0, limit).map(entry => {
              const actionKey = `history.action.${entry.action}`;
              const action = entry.assignee
                ? t('history.action.assignedTo', { name: person(entry.assignee) })
                : t(Object.hasOwn(zh, actionKey) ? actionKey : 'history.action.unknown');
              return h('li', { className: 'zentao-history-item', key: entry.id },
                h('div', { className: 'zentao-history-entry' },
                  h('strong', null, person(entry.actor) || t('history.unknownActor')),
                  h('span', { className: 'zentao-history-action' }, action),
                  entry.date ? h('time', { dateTime: entry.date.replace(' ', 'T') }, formatDateTime(entry.date)) : null,
                ),
                entry.comment ? h('div', { className: 'zentao-history-comment' },
                  h(RichText, { t, html: entry.comment, baseURL })) : null,
                entry.changes.length ? h('details', { className: 'zentao-history-changes' },
                  h('summary', null, t('history.changes')),
                  h('dl', null, entry.changes.map(({ field, before, after }, index) =>
                    h('div', { key: index },
                      h('dt', null, t(`field.${field}`)),
                      h('dd', null, valueLabel(field, before), ' → ', valueLabel(field, after)),
                    ),
                  )),
                ) : null,
              );
            })),
        history?.length > limit ? h(Button, {
          variant: 'outline', size: 'sm', className: 'zentao-history-more',
          onClick: () => setLimit(value => value + HISTORY_PAGE_SIZE),
        }, t('history.more', { count: Math.min(HISTORY_PAGE_SIZE, history.length - limit) })) : null,
      );
    }

    /** Right pane: one record's detail (bug or story) with write actions. */
    function RecordDetail({ t, entity, recordId, baseURL, allowWrites, historyNames, detailRefresh, onChanged }) {
      const [state, setState] = React.useState({ status: 'loading', detail: null, error: null });
      const pending = React.useRef(null);
      const historyRef = React.useRef(null);
      const reload = React.useCallback(() => {
        pending.current?.abort();
        const request = new AbortController();
        pending.current = request;
        setState(current => ({ ...current, status: current.detail ? 'ready' : 'loading', error: null }));
        api(entity === 'stories' ? 'story' : 'bug',
          entity === 'stories' ? { storyId: recordId } : { bugId: recordId }, request.signal).then(payload => {
          if (!request.signal.aborted) setState({ status: 'ready', detail: payload, error: null });
        }, error => {
          if (!request.signal.aborted) {
            setState(current => ({ ...current, status: current.detail ? 'ready' : 'error', error }));
          }
        });
      }, [entity, recordId]);
      React.useEffect(() => {
        reload();
        return () => pending.current?.abort();
      }, [reload, detailRefresh]);

      if (state.status === 'error') {
        return h('div', { className: 'zentao-detail', role: 'status' },
          h('h2', { className: 'zentao-error-title' }, t('detail.error', { message: state.error?.message ?? 'unknown' })),
          h('button', { type: 'button', className: 'zentao-button', onClick: reload }, t('list.retry')),
        );
      }
      if (state.status !== 'ready' || !state.detail) {
        return h('div', { className: 'zentao-detail', role: 'status' }, t('detail.loading'));
      }
      const history = h(RecordHistory, { t, history: state.detail.history, baseURL, names: historyNames, headingRef: historyRef });
      const showHistory = () => {
        historyRef.current?.focus({ preventScroll: true });
        historyRef.current?.scrollIntoView({ block: 'start' });
      };
      const webUrl = zentaoPageUrl(baseURL, entity === 'stories' ? 'story' : 'bug', recordId);
      const headerActions = h('div', { className: 'zentao-detail-actions' },
        h('button', { type: 'button', className: 'eden-service-action-button', onClick: showHistory }, t('history.jump')),
        webUrl ? h('a', { className: 'eden-service-action-button', href: webUrl, target: '_blank', rel: 'noopener noreferrer' }, t('detail.openInZenTao')) : null,
        h(SendToChat, { t, entity, recordId }),
      );
      const refreshError = state.error ? h('div', { className: 'zentao-action-feedback zentao-action-feedback-err', role: 'status' },
        t('detail.error', { message: state.error.message })) : null;
      if (entity === 'stories') {
        const { story, richFiles } = state.detail;
        const rows = [
          [t('field.status'), h('span', { key: 's' }, statusChip(t, story.status))],
          [t('field.stage'), h('span', { key: 'g' }, stageChip(t, story.stage) ?? '-')],
          [t('field.type'), story.type ?? '-'],
          [t('field.pri'), story.pri ?? '-'],
          [t('field.estimate'), story.estimate ?? '-'],
          [t('field.assignedTo'), story.assignedTo ?? '-'],
          [t('field.openedBy'), story.openedBy ?? '-'],
          [t('field.openedDate'), formatDateTime(story.openedDate) ?? '-'],
          [t('field.assignedDate'), formatDateTime(story.assignedDate) ?? '-'],
          [t('field.closedReason'), story.closedReason || '-'],
        ];
        return h('div', { className: 'zentao-detail' },
          h('div', { className: 'zentao-detail-head' },
            h('h2', { className: 'zentao-detail-title' }, `#${story.id} ${story.title}`),
            headerActions,
          ),
          refreshError,
          h('div', { className: 'zentao-meta-grid' }, rows.map(([label, value]) => (
            h('div', { className: 'zentao-meta-row', key: label },
              h('span', { className: 'zentao-meta-label' }, label),
              h('span', { className: 'zentao-meta-value' }, value),
            )
          ))),
          story.spec ? h('div', { className: 'zentao-section' },
            h('div', { className: 'zentao-section-label' }, t('field.spec')),
            h(RichText, { t, html: story.spec, baseURL }),
          ) : null,
          story.verify ? h('div', { className: 'zentao-section' },
            h('div', { className: 'zentao-section-label' }, t('field.verify')),
            h(RichText, { t, html: story.verify, baseURL }),
          ) : null,
          h(ActionsBar, { t, entity, record: story, allowWrites, onChanged: () => { reload(); onChanged(); } }),
          history,
          h(Attachments, { t, richFiles }),
        );
      }
      const { bug, richFiles } = state.detail;
      const rows = [
        [t('field.status'), h('span', { key: 's' }, statusChip(t, bug.status))],
        [t('field.assignedTo'), bug.assignedTo ?? '-'],
        [t('field.openedBy'), bug.openedBy ?? '-'],
        [t('field.openedDate'), formatDateTime(bug.openedDate) ?? '-'],
        [t('field.assignedDate'), formatDateTime(bug.assignedDate) ?? '-'],
        [t('field.deadline'), bug.deadline || '-'],
        [t('field.resolution'), bug.resolution || '-'],
      ];
      return h('div', { className: 'zentao-detail' },
        h('div', { className: 'zentao-detail-head' },
          h('h2', { className: 'zentao-detail-title' }, `#${bug.id} ${bug.title}`),
          headerActions,
        ),
        refreshError,
        h('div', { className: 'zentao-meta-grid' }, rows.map(([label, value]) => (
          h('div', { className: 'zentao-meta-row', key: label },
            h('span', { className: 'zentao-meta-label' }, label),
            h('span', { className: 'zentao-meta-value' }, value),
          )
        ))),
        bug.steps ? h('div', { className: 'zentao-section' },
          h('div', { className: 'zentao-section-label' }, t('field.steps')),
          h(RichText, { t, html: bug.steps, baseURL }),
        ) : null,
        h(ActionsBar, { t, entity, record: bug, allowWrites, onChanged: () => { reload(); onChanged(); } }),
        history,
        h(Attachments, { t, richFiles }),
      );
    }

    const probeConnection = signal => api('checkConnection', {}, signal).then(payload => payload.state);

    /** The global ZenTao page: connection, entity switch, filters, list, and detail. */
    function ZenTaoPage({ t }) {
      const manager = panel.useConnection(probeConnection);
      const { state } = manager;
      const { connection, products } = state;
      const [productId, setProductId] = React.useState('all');
      const [entity, setEntity] = React.useState('bugs');
      const [browseType, setBrowseType] = React.useState('unresolved');
      const [search, setSearch] = React.useState('');
      const [mineOnly, setMineOnly] = React.useState(false);
      const [records, setRecords] = React.useState(null);
      const [total, setTotal] = React.useState(0);
      const [loading, setLoading] = React.useState(false);
      const [error, setError] = React.useState(null);
      const [selectedId, setSelectedId] = React.useState(null);
      const [detailOpen, setDetailOpen] = React.useState(false);
      const [detailRefresh, setDetailRefresh] = React.useState(0);
      const [historyDirectory, setHistoryDirectory] = React.useState(null);
      const [createOpen, setCreateOpen] = React.useState(false);
      const [createDraft, setCreateDraft] = React.useState(null);
      const [showHelp, setShowHelp] = React.useState(false);
      const recordsRequest = React.useRef(null);

      const configured = state.status === 'ready';
      const showingDetail = selectedId !== null && detailOpen;
      const directoryKey = configured ? JSON.stringify([connection?.baseURL, connection?.account]) : '';
      const historyNames = directoryKey === historyDirectory?.key ? historyDirectory.names : undefined;
      const loadHistoryNames = directoryKey !== '' && selectedId !== null && !historyNames;
      React.useEffect(() => {
        if (!loadHistoryNames) return;
        const request = new AbortController();
        function save(users) {
          if (request.signal.aborted) return;
          setHistoryDirectory({
            key: directoryKey,
            names: new Map((users ?? []).map(user => [user.account, user.realname])),
          });
        }
        api('users', {}, request.signal).then(payload => save(payload.users), () => save([]));
        return () => request.abort();
      }, [directoryKey, loadHistoryNames]);

      // Reveal a record requested by a chat card (or waiting from before mount).
      // Products load asynchronously: setting productId before the product list
      // arrives is safe (loadProducts keeps an existing selection), but the row
      // only appears once loadRecords settles, so the focus hint bridges the gap.
      const [focusHint, setFocusHint] = React.useState(null);
      const listRef = React.useRef(null);
      React.useEffect(() => {
        const reveal = (target) => {
          if (!target) return;
          setEntity(target.entity === 'story' ? 'stories' : 'bugs');
          setMineOnly(false);
          setSearch('');
          setBrowseType('all');
          setProductId(Number(target.product) > 0 ? Number(target.product) : 'all');
          setSelectedId(Number(target.id));
          setDetailOpen(true);
          setFocusHint(target.id);
        };
        const pending = focusChannel.peek();
        if (pending !== null) { reveal(pending); focusChannel.clear(); }
        return focusChannel.subscribe((target) => { reveal(target); focusChannel.clear(); });
      }, []);

      // Reveal a story draft pushed from a chat tool card: switch to stories,
      // target the draft's product, and open the create dialog prefilled.
      React.useEffect(() => {
        const openDraft = (draft) => {
          if (!draft) return;
          setEntity('stories');
          setProductId(Number(draft.productId) > 0 ? Number(draft.productId) : 'all');
          setSelectedId(null);
          setDetailOpen(false);
          setCreateDraft(draft);
          setCreateOpen(true);
        };
        const pending = draftChannel.peek();
        if (pending !== null) { openDraft(pending); draftChannel.clear(); }
        return draftChannel.subscribe(draft => { openDraft(draft); draftChannel.clear(); });
      }, []);

      // Scroll the highlighted row into view once the record list contains it;
      // drop the hint when the record is absent from the loaded window (for
      // example outside the newest-200 slice), so the notice never outlives
      // its usefulness.
      React.useEffect(() => {
        if (focusHint === null || records === null || loading) return;
        const row = listRef?.current?.querySelector(`[data-record-id="${focusHint}"]`);
        if (row) row.scrollIntoView({ block: 'nearest' });
        if (!records.some((record) => String(record.id) === String(focusHint))) setFocusHint(null);
      }, [focusHint, records, loading]);

      const loadRecords = React.useCallback(() => {
        if (!configured || !connection?.configured) return;
        recordsRequest.current?.abort();
        const request = new AbortController();
        recordsRequest.current = request;
        setLoading(true);
        setError(null);
        const action = entity === 'stories' ? 'productStories' : 'productBugs';
        const browse = entity === 'stories'
          ? (browseType === 'all' ? 'all' : 'unclosed')
          : (browseType === 'all' ? 'all' : 'unresolved');
        api(action, { productId, browseType: browse }, request.signal).then((payload) => {
          if (request.signal.aborted) return;
          setRecords(entity === 'stories' ? payload.stories : payload.bugs);
          setTotal(payload.total);
          setLoading(false);
        }, (err) => {
          if (request.signal.aborted) return;
          setError(err);
          setLoading(false);
        });
      }, [configured, connection, productId, entity, browseType]);
      React.useEffect(() => {
        loadRecords();
        return () => recordsRequest.current?.abort();
      }, [loadRecords]);

      const onConnectionSaved = payload => {
        manager.accept(payload.connection, payload.products);
        setError(null);
        if (!focusHint) {
          setProductId('all');
          setSelectedId(null);
          setDetailOpen(false);
        }
        setRecords(null);
      };

      const switchEntity = (next) => {
        if (next === entity) return;
        setEntity(next);
        setSelectedId(null);
        setRecords(null);
      };

      // A new story is selected right away; the detail pane loads it by id while
      // the list reloads around it.
      const onStoryCreated = story => {
        setCreateOpen(false);
        setCreateDraft(null);
        setSelectedId(Number(story.id));
        setDetailOpen(true);
        loadRecords();
      };

      const rows = React.useMemo(() => {
        if (!records) return [];
        const account = connection?.account ?? '';
        let list = records;
        if (mineOnly && account) {
          list = list.filter((record) => record.assignedTo === account || record.openedBy === account);
        }
        const query = search.trim().toLowerCase();
        if (!query) return list.slice(0, PAGE_BUG_LIMIT);
        return list.filter((record) => String(record.id).includes(query) || record.title.toLowerCase().includes(query)).slice(0, PAGE_BUG_LIMIT);
      }, [records, search, mineOnly, connection]);

      // The host caps list actions at PAGE_BUG_LIMIT rows before the client
      // ever sees them, so "loaded fewer than total" can mean truncation or an
      // incomplete cross-product aggregate. Both cases must be visible.
      const listNotice = React.useMemo(() => {
        if (records === null) return null;
        return listNoticeText(total, rows.length, loading, records !== null, t);
      }, [records, rows, total, loading, t]);

      /** Count of records involving the logged-in account, shown on the toggle. */
      const mineCount = React.useMemo(() => {
        if (!records) return 0;
        const account = connection?.account ?? '';
        if (!account) return 0;
        return records.filter((record) => record.assignedTo === account || record.openedBy === account).length;
      }, [records, connection]);

      /** Per-product count of records involving the logged-in account. */
      const mineCountByProduct = React.useMemo(() => {
        const map = new Map();
        if (!records) return map;
        const account = connection?.account ?? '';
        if (!account) return map;
        for (const record of records) {
          if (record.assignedTo === account || record.openedBy === account) {
            map.set(Number(record.product), (map.get(Number(record.product)) ?? 0) + 1);
          }
        }
        return map;
      }, [records, connection]);

      return h('section', { className: 'zentao-page eden-service-panel', 'aria-label': t('title') },
        h(PanelStyles),
        h(panel.PanelHeader, {
          t, title: t('title'), subtitle: t('subtitle'), state, onConnect: manager.show,
          onRefresh: () => { loadRecords(); setDetailRefresh(value => value + 1); },
          refreshLabel: loading ? t('refreshing') : t('refresh'), refreshing: loading,
          extra: h(Button, { variant: 'ghost', size: 'sm', onClick: () => setShowHelp(true) }, t('help.open')),
        }),
        showHelp ? h(HelpDialog, { t, onClose: () => setShowHelp(false) }) : null,
        manager.open
          ? h(ConnectionDialog, {
              t, status: connection, onClose: manager.close, onSaved: onConnectionSaved,
              needsAuth: state.status === 'needs-auth', message: state.status === 'needs-auth' ? state.message : undefined,
            })
          : null,
        createOpen
          ? h(CreateStoryDialog, {
              t, products, productId: typeof productId === 'number' ? productId : null, initial: createDraft,
              onClose: () => { setCreateOpen(false); setCreateDraft(null); }, onCreated: onStoryCreated,
            })
          : null,
        h(panel.ConnectionState, {
          t, state, onConnect: manager.show, retry: manager.check, connectHint: t('error.notConfigured'),
        }),
        !configured
          ? null
          : h('div', { className: 'zentao-filters' },
              h('div', { className: 'zentao-field' },
                h('span', { className: 'zentao-field-label' }, t('entity.label')),
                h('div', { className: 'zentao-seg', role: 'group', 'aria-label': t('entity.label') },
                  ENTITIES.map((value) => h('button', {
                    key: value, type: 'button', className: `zentao-seg-item${entity === value ? ' zentao-seg-active' : ''}`,
                    'aria-pressed': entity === value,
                    onClick: () => switchEntity(value),
                  }, t(`entity.${value}`))))),
              h('label', { className: 'zentao-field' },
                h('span', { className: 'zentao-field-label' }, t('product.label')),
                 products === undefined
                  ? h('span', { className: 'zentao-field-value' }, t('list.loading'))
                  : h(panel.Field, {
                      as: 'select', className: 'zentao-select', value: String(productId ?? 'all'), 'aria-label': t('product.label'),
                      onChange: (event) => {
                        const value = event.target.value;
                        setProductId(value === 'all' ? 'all' : Number(value));
                        setSelectedId(null);
                      },
                    },
                    h('option', { key: 'all', value: 'all' }, mineOnly
                      ? `${t('product.all')}（${rows.length}）`
                      : t('product.all')),
                    products.map((product) => {
                      const mine = mineCountByProduct.get(Number(product.id)) ?? 0;
                      const label = mineOnly && mine > 0
                        ? `${product.name} (#${product.id}) · ${mine}`
                        : `${product.name} (#${product.id})`;
                      return h('option', { key: product.id, value: product.id }, label);
                    }))),
              h('div', { className: 'zentao-field' },
                h('span', { className: 'zentao-field-label' }, t('statusFilter.label')),
                h('div', { className: 'zentao-seg', role: 'group', 'aria-label': t('statusFilter.label') },
                  ['unresolved', 'all'].map((value) => h('button', {
                    key: value, type: 'button', className: `zentao-seg-item${browseType === value ? ' zentao-seg-active' : ''}`,
                    'aria-pressed': browseType === value,
                    onClick: () => { setBrowseType(value); setSelectedId(null); },
                  }, t(`statusFilter.${value}`))))),
              h('button', {
                type: 'button',
                className: `zentao-mine-toggle${mineOnly ? ' zentao-mine-active' : ''}`,
                'aria-pressed': mineOnly,
                title: mineOnly ? t('filter.mine.on', { count: mineCount }) : t('filter.mine.off', { count: mineCount }),
                onClick: () => { setMineOnly(!mineOnly); setSelectedId(null); },
              }, mineOnly
                ? `◉ ${t('filter.mine.on', { count: mineCount })}`
                : `○ ${t('filter.mine.off', { count: mineCount })}`),
               h(panel.Field, {
                 type: 'search', className: 'zentao-search', placeholder: t('search.placeholder'),
                'aria-label': t('search.label'), value: search, onChange: (event) => setSearch(event.target.value),
              }),
            ),
        configured && error !== null
          ? h('div', { className: 'zentao-error', role: 'alert' },
              h('strong', null, t('error.title')),
              h('span', null, error.message ?? ''),
              h(Button, { variant: 'outline', size: 'sm', onClick: loadRecords }, t('list.retry')))
          : configured
             ? h('div', { className: 'zentao-body eden-service-split', 'data-detail-open': showingDetail },
                 h('div', { className: 'zentao-list eden-service-list', ref: listRef },
                  h('div', { className: 'zentao-list-head' },
                    h('span', { role: 'status' },
                      records === null || loading
                        ? t('list.loading')
                        : t('list.count', { total, shown: rows.length })),
                    entity === 'stories'
                      ? h(Button, {
                          variant: 'outline', size: 'sm', disabled: loading || !connection?.allowWrites,
                          title: connection?.allowWrites ? undefined : t('create.writesDisabled'),
                          onClick: () => setCreateOpen(true),
                        }, t('create.button'))
                      : null),
                  focusHint !== null && records !== null && !loading
                    ? h('div', { className: 'zentao-list-focus', role: 'status' },
                        t('list.focusHint', { id: focusHint }))
                    : null,
                  listNotice !== null
                    ? h('div', { className: 'zentao-list-notice' }, listNotice)
                    : null,
                  h('div', { className: 'zentao-list-rows', role: 'list' },
                    !loading && records !== null && rows.length === 0
                       ? h(panel.EmptyState, { title: t('list.empty') })
                      : rows.map((record) => h('div', { role: 'listitem', key: record.id, 'data-record-id': record.id },
                           h(RecordRow, {
                             t, entity, record, selected: String(selectedId) === String(record.id),
                             onSelect: id => { setSelectedId(id); setDetailOpen(true); },
                           })))),
                ),
                 h('div', { className: 'zentao-detail-pane eden-service-detail' },
                   h(panel.BackToList, { t, open: showingDetail, onBack: () => setDetailOpen(false), listRef }),
                  selectedId === null
                     ? h(panel.EmptyState, { title: t('detail.empty.title') }, t('detail.empty.body'))
                    : h(RecordDetail, {
                        key: `${directoryKey}:${entity}:${selectedId}`, t, entity, recordId: selectedId,
                        baseURL: connection?.baseURL, allowWrites: connection?.allowWrites === true,
                        historyNames, detailRefresh, onChanged: loadRecords,
                      })),
              )
            : null,
      );
    }

    /**
     * Parse one settled tool result's JSON text. The host renders tool results
     * as a single text block holding `JSON.stringify(value, null, 2)`.
     */
    function parseToolJson(block) {
      try {
        const content = Array.isArray(block?.content) ? block.content : [];
        const text = content
          .filter((part) => part && part.type === 'text' && typeof part.text === 'string')
          .map((part) => part.text)
          .join('');
        if (!text) return null;
        const parsed = JSON.parse(text);
        return parsed && typeof parsed === 'object' ? parsed : null;
      } catch {
        return null;
      }
    }

    // Command presentation model: pure parsing, no UI or network access.
    function readCommandCard(node) {
      if (!node?.outcome) return { state: 'pending' };
      const text = String(node.outcome.text ?? '');
      if (node.outcome.kind === 'error') return { state: 'error', text };
      try {
        const data = JSON.parse(text);
        const validRecord = (record) => record && Number.isSafeInteger(Number(record.id))
          && Number(record.id) > 0 && typeof record.title === 'string';
        if (data?.format === 'zentao.command' && data.version === 1) {
          if (data.view === 'help') return { state: 'ready', data };
          if (data.view === 'record' && ['bug', 'story'].includes(data.entity) && validRecord(data.record)) {
            return { state: 'ready', data };
          }
          const validTotal = (total, rows) => total === null || (Number.isSafeInteger(total) && total >= rows.length);
          if (data.view === 'mine' && typeof data.account === 'string'
            && Array.isArray(data.bugs) && data.bugs.every(validRecord)
            && Array.isArray(data.stories) && data.stories.every(validRecord)
            && validTotal(data.bugTotal, data.bugs) && validTotal(data.storyTotal, data.stories)) {
            return { state: 'ready', data };
          }
        }
      } catch { /* Older commands stored plain text. */ }

      // v1.2 commands kept readable text only; preserve its saved counts and
      // rows, without guessing metadata or re-querying today's tickets.
      const lines = text.split(/\r?\n/);
      const heading = /^(\S+) 的未完成事项：Bug (\d+) 个，需求 (\d+) 个/.exec(lines[0]);
      const empty = /^(\S+)：当前没有未完成的 Bug 或需求。$/.exec(text);
      const parseLine = (line) => {
        const match = /^#(\d+) \[(Bug|Story)\] ([\s\S]+) — ([a-z]+)(?:\/([a-z]+))?(?: @(\S+))?$/.exec(line);
        if (!match) return null;
        return {
          entity: match[2] === 'Story' ? 'story' : 'bug',
          record: { id: Number(match[1]), title: match[3], status: match[4], stage: match[5] ?? null, assignedTo: match[6] ?? null },
        };
      };
      if (heading || empty) {
        const data = { view: 'mine', legacy: true, account: (heading ?? empty)[1],
          bugTotal: heading ? Number(heading[2]) : 0, storyTotal: heading ? Number(heading[3]) : 0, bugs: [], stories: [] };
        let row = '';
        let invalid = false;
        const append = () => {
          if (!row) return;
          const parsed = parseLine(row);
          if (parsed) data[parsed.entity === 'bug' ? 'bugs' : 'stories'].push(parsed.record);
          else invalid = true;
          row = '';
        };
        for (const line of lines.slice(1)) {
          if (/^#\d+ \[(Bug|Story)\]/.test(line)) { append(); row = line; }
          else if (line.startsWith('…')) append();
          else if (row) row += ` ${line.trim()}`;
        }
        append();
        if (!invalid && data.bugTotal >= data.bugs.length && data.storyTotal >= data.stories.length) return { state: 'ready', data };
      }
      const single = parseLine(lines[0]);
      if (single && node.name === 'zentao') {
        const metadata = lines[1] ?? '';
        const product = /产品 #(\d+)/.exec(metadata);
        const priority = /优先级 (\d+)/.exec(metadata);
        const severity = /严重程度 (\d+)/.exec(metadata);
        const files = /附件与内嵌图片 (\d+) 个/.exec(text);
        return { state: 'ready', data: { view: 'record', legacy: true, ...single,
          record: { ...single.record, product: product ? Number(product[1]) : null,
            pri: priority?.[1] ?? null, severity: severity?.[1] ?? null },
          fileCount: files ? Number(files[1]) : 0,
          summary: lines.find((line) => line.startsWith('摘要：'))?.slice(3) ?? '',
        } };
      }
      return { state: 'fallback', text };
    }
    // End command presentation model.

    /**
     * The host caps list actions at PAGE_BUG_LIMIT rows before the client ever
     * sees them, so "loaded fewer than total" can mean host truncation or an
     * incomplete cross-product aggregate. Both must be visible, never silent.
     * @returns the localized notice text, or null when nothing is missing.
     */
    function listNoticeText(total, shown, loading, recordsPresent, translate) {
      if (!recordsPresent || loading) return null;
      return shown < total ? translate('list.truncated', { shown }) : null;
    }

    /** One clickable record row inside a chat card. */
    function CardRecord({ t, entity, record, openRecord }) {
      const [openError, setOpenError] = React.useState(null);
      const chips = entity === 'story'
        ? [statusChip(t, record.status), stageChip(t, record.stage), levelChip(t, t('field.pri'), record.pri)]
        : [statusChip(t, record.status), levelChip(t, t('field.severity'), record.severity), levelChip(t, t('field.pri'), record.pri)];
      return h('div', { className: 'zentao-card-row' },
        h('div', { className: 'zentao-card-row-main' },
          h('span', { className: 'zentao-card-row-title' }, `#${record.id} ${record.title}`),
          h('span', { className: 'zentao-card-row-meta' },
            ...chips,
            record.assignedTo ? h('span', { className: 'zentao-card-dim' }, `${t('card.assignee')} ${record.assignedTo}`) : null,
            record.product != null ? h('span', { className: 'zentao-card-dim' }, `${t('card.product')} #${record.product}`) : null,
          ),
        ),
        h('button', {
          type: 'button',
          className: 'zentao-card-btn',
          'aria-label': `${t('card.openInPanel')} #${record.id}`,
          onClick: () => {
            try {
              openRecord({ entity, id: Number(record.id), product: record.product ?? null });
              setOpenError(null);
            } catch {
              setOpenError(t('card.openFailed'));
            }
          },
        }, t('card.openInPanel')),
        openError ? h('span', { className: 'zentao-card-error', role: 'alert' }, openError) : null,
      );
    }

    /** Saved records in one category; expanding never re-fetches or invents rows. */
    function CommandGroup({ t, entity, records, total, openRecord }) {
      const shown = records.slice(0, 5);
      const rest = records.slice(5);
      const row = (record) => h(CardRecord, { key: `${entity}:${record.id}`, t, entity, record, openRecord });
      return h('section', { className: 'zentao-command-group' },
        h('h3', { className: 'zentao-command-group-title' },
          t(entity === 'bug' ? 'card.bug' : 'card.story'),
          h('span', { className: 'zentao-command-count' }, total === null ? '—' : total)),
        total === null ? h('p', { className: 'zentao-card-error' }, t('command.unavailable')) : null,
        total === 0 ? h('p', { className: 'zentao-card-dim' }, t('command.emptyGroup')) : null,
        shown.map(row),
        rest.length > 0 ? h('details', { className: 'zentao-command-more' },
          h('summary', null, t('command.expand', { count: rest.length })), rest.map(row)) : null,
        total > records.length ? h('p', { className: 'zentao-card-dim' },
          t('command.savedCount', { shown: records.length, total })) : null,
      );
    }

    /** The command slot receives a CommandNode directly, unlike toolview props. */
    function ZentaoCommandCard({ t, node, openRecord }) {
      const model = readCommandCard(node);
      const data = model.data;
      return h('div', { className: 'zentao-card zentao-command', 'data-zentao-command': node?.name },
        h(PanelStyles),
        h('header', { className: 'zentao-card-head' },
          h('span', { className: 'zentao-card-brand' }, t('panel.label')),
          h('strong', { className: 'zentao-command-title' }, t(node?.name === 'zentao-mine' ? 'command.mine' : node?.name === 'zentao-help' ? 'help.title' : 'command.record')),
          h('span', { className: 'zentao-card-dim' }, `/${node?.name ?? 'zentao'}`)),
        model.state === 'pending' ? h('p', { role: 'status', className: 'zentao-card-dim' }, t('list.loading')) : null,
        model.state === 'error' ? h('p', { role: 'alert', className: 'zentao-card-error' }, model.text || t('command.failed')) : null,
        model.state === 'fallback' ? h('div', null,
          h('p', { className: 'zentao-card-dim' }, t('command.fallback')),
          h('pre', { className: 'zentao-command-fallback' }, model.text)) : null,
        model.state === 'ready' && data.view === 'help' ? h(HelpContent, { t }) : null,
        model.state === 'ready' && data.view === 'mine' ? h('div', { className: 'zentao-command-body' },
          h('p', { className: 'zentao-card-dim' }, `${data.account} · ${t('command.scope')}`),
          (Array.isArray(data.warnings) ? data.warnings : []).map((message, index) =>
            h('p', { role: 'status', className: 'zentao-card-error', key: index }, message)),
          h(CommandGroup, { t, entity: 'bug', records: data.bugs, total: data.bugTotal, openRecord }),
          h(CommandGroup, { t, entity: 'story', records: data.stories, total: data.storyTotal, openRecord })) : null,
        model.state === 'ready' && data.view === 'record' ? h('div', { className: 'zentao-card-body' },
          h(CardRecord, { t, entity: data.entity, record: data.record, openRecord }),
          data.summary ? h('p', { className: 'zentao-command-summary' }, data.summary) : null,
          Number.isSafeInteger(data.fileCount) && data.fileCount > 0 ? h('span', { className: 'zentao-card-dim' }, t('card.files', { count: data.fileCount })) : null) : null,
        data?.legacy ? h('p', { className: 'zentao-card-dim' }, t(data.view === 'mine' ? 'command.legacy' : 'command.legacyDetail')) : null,
      );
    }

    /** Chat-side card for the ZenTao read tools; replaces the raw JSON row. */
    function ZentaoToolCard(props) {
      const { t, toolName, phase, block, openRecord, openDraft } = props;
      const data = phase === 'result' ? parseToolJson(block) : null;
      const kindKey = { zentao_bug: 'card.bug', zentao_bugs: 'card.bug', zentao_story: 'card.story', zentao_stories: 'card.story', zentao_draft_story: 'card.draft', zentao_create_story: 'card.story' }[toolName];
      const totals = data && Array.isArray(data.bugs) ? data.total ?? data.bugs.length
        : data && Array.isArray(data.stories) ? data.total ?? data.stories.length : null;
      const header = h('div', { className: 'zentao-card-head' },
        h(PanelStyles),
        h('span', { className: 'zentao-card-brand' }, t('panel.label')),
        kindKey ? h('span', { className: 'zentao-card-kind' }, t(kindKey)) : null,
        totals !== null ? h('span', { className: 'zentao-card-dim' }, t('card.total', { total: totals })) : null,
      );

      if (phase !== 'result') return h('div', { className: 'zentao-card' }, header);
      if (data === null || data.ok === false) {
        return h('div', { className: 'zentao-card' }, header,
          h('div', { className: 'zentao-card-error' }, data?.message ?? t('card.empty')));
      }

      if (data.bug || data.story) {
        const entity = data.story ? 'story' : 'bug';
        const record = data.story ?? data.bug;
        const files = Array.isArray(data.richFiles) ? data.richFiles.length : 0;
        return h('div', { className: 'zentao-card' }, header,
          h('div', { className: 'zentao-card-body' },
            h(CardRecord, { t, entity, record, openRecord }),
            files > 0 ? h('div', { className: 'zentao-card-dim' }, t('card.files', { count: files })) : null,
          ));
      }

      if (data.draft) {
        const draft = data.draft;
        const notes = Array.isArray(data.notes) ? data.notes : [];
        const summary = String(draft.spec ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
        return h('div', { className: 'zentao-card' }, header,
          h('div', { className: 'zentao-card-body' },
            h('div', { className: 'zentao-card-row' },
              h('div', { className: 'zentao-card-row-main' },
                h('span', { className: 'zentao-card-row-title' }, draft.title),
                h('span', { className: 'zentao-card-row-meta' },
                  draft.productName ? h('span', { className: 'zentao-card-dim' }, `${t('card.product')} ${draft.productName}`) : null,
                  h('span', { className: 'zentao-card-dim' }, `${t('create.pri')} ${draft.pri ?? '3'}`),
                  draft.category ? h('span', { className: 'zentao-card-dim' }, t(`create.category.${draft.category}`)) : null),
                summary ? h('span', { className: 'zentao-card-dim' }, summary) : null),
              h('button', {
                type: 'button', className: 'zentao-card-btn',
                'aria-label': `${t('create.prefill')} ${draft.title}`,
                onClick: () => openDraft(draft),
              }, t('create.prefill'))),
            notes.map((message, index) => h('p', { key: index, className: 'zentao-card-dim' }, message)),
          ));
      }

      const listEntity = Array.isArray(data.stories) ? 'story' : Array.isArray(data.bugs) ? 'bug' : null;
      if (listEntity !== null) {
        const list = (listEntity === 'story' ? data.stories : data.bugs).slice(0, 5);
        return h('div', { className: 'zentao-card' }, header,
          h('div', { className: 'zentao-card-body' },
            list.map((record) => h(CardRecord, { t, entity: listEntity, record, openRecord, key: record.id })),
            totals !== null && totals > list.length ? h('div', { className: 'zentao-card-dim' }, '…') : null,
          ));
      }

      return h('div', { className: 'zentao-card' }, header, h('div', { className: 'zentao-card-dim' }, t('card.empty')));
    }

    /** Copy this record's /zentao command so the user can paste it into the composer. */
    function SendToChat({ t, entity, recordId }) {
      const command = `/zentao ${entity === 'stories' ? 'story' : 'bug'} ${recordId}`;
      return h(panel.SendToChat, { key: command, t, command });
    }

    const CSS = `
.zentao-page { display: flex; flex-direction: column; height: 100%; min-height: 0; padding: 20px 24px 16px; gap: 14px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); overflow: auto; }
.zentao-page .eden-service-head { margin-bottom: 0; padding-top: var(--dsh-frame-top-clearance, 0px); }
.zentao-filters { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
.zentao-field { display: flex; flex-direction: column; gap: 4px; }
.zentao-field-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.zentao-field-value { font-size: 13px; color: var(--dsw-alias-label-secondary); }
.zentao-filters .zentao-select { width: 220px; max-width: 100%; }
.zentao-filters .zentao-search { width: 200px; max-width: 100%; }
.zentao-mine-toggle { border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); padding: 7px 14px; font-size: 13px; cursor: pointer; white-space: nowrap; }
.zentao-mine-toggle:hover { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
.zentao-mine-active { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.zentao-mine-active:hover { color: var(--dsw-alias-bg-base); }
.zentao-seg { display: inline-flex; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; overflow: hidden; }
.zentao-seg-item { border: none; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); padding: 7px 14px; font-size: 13px; cursor: pointer; }
.zentao-seg-item + .zentao-seg-item { border-left: 1px solid var(--dsw-alias-border-l1); }
.zentao-seg-active { background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.zentao-button { border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); padding: 7px 14px; font-size: 13px; cursor: pointer; }
.zentao-button:hover:not(:disabled) { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
.zentao-button:disabled { opacity: 0.55; cursor: default; }
.zentao-body { display: grid; grid-template-columns: minmax(200px, min(32%, 340px)) minmax(0, 1fr); gap: 12px; flex: 1; min-height: 0; }
.zentao-list { min-width: 0; display: flex; flex-direction: column; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); overflow: hidden; }
.zentao-list-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 8px 6px 12px; font-size: 12px; color: var(--dsw-alias-label-secondary); border-bottom: 1px solid var(--dsw-alias-border-l1); }
.zentao-list-rows { overflow: auto; flex: 1; min-height: 0; padding: 6px; display: flex; flex-direction: column; gap: 4px; }
.zentao-list-notice, .zentao-list-focus { margin: 6px 8px 0; padding: 6px 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-2); font-size: 12px; color: var(--dsw-alias-label-secondary); }
.zentao-list-focus { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.zentao-row { display: flex; gap: 8px; align-items: flex-start; text-align: left; border: 1px solid transparent; border-radius: 8px; background: transparent; color: inherit; padding: 8px 10px; cursor: pointer; font-size: 13px; }
.zentao-row:hover { background: var(--dsw-alias-bg-layer-2); }
.zentao-row-selected { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2); }
.zentao-row-id { font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-secondary); font-size: 12px; padding-top: 2px; }
.zentao-row-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.zentao-row-title { overflow-wrap: anywhere; line-height: 1.35; }
.zentao-row-meta { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.zentao-row-assignee { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.zentao-chip { display: inline-block; border-radius: 999px; padding: 1px 8px; font-size: 11px; line-height: 1.5; border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); }
.zentao-chip-warn { color: var(--dsw-alias-state-warn-primary); border-color: var(--dsw-alias-state-warn-primary); }
.zentao-chip-error { color: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); }
.zentao-chip-success { color: var(--dsw-alias-state-success-primary); border-color: var(--dsw-alias-state-success-primary); }
.zentao-detail-pane { flex: 1; min-width: 0; overflow: auto; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
.zentao-detail { padding: 18px 20px 24px; display: flex; flex-direction: column; gap: 14px; }
.zentao-detail-title { margin: 0; font-size: 16px; line-height: 1.4; font-weight: 600; overflow-wrap: anywhere; }
.zentao-detail-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.zentao-detail-head .zentao-detail-title { flex: 1; min-width: min(200px, 100%); }
.zentao-detail-actions { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 8px; min-width: 0; }
.zentao-detail-actions a.eden-service-action-button { display: inline-block; text-decoration: none; }
.zentao-create-dialog.eden-service-dialog { width: min(680px, calc(100vw - 36px)); }
.zentao-create-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px 14px; }
.zentao-create-grid label { display: grid; gap: 5px; min-width: 0; }
.zentao-create-grid label > span:first-child { color: var(--dsw-alias-label-secondary); }
.zentao-create-grid .zentao-create-check { display: flex; align-items: center; gap: 8px; }
.zentao-create-span { grid-column: 1 / -1; }
.zentao-create-grid .zentao-multi { padding: 4px; }
.zentao-create-hint { margin: 10px 0 0; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.zentao-create-error { margin: 8px 0 0; font-size: 12px; color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
.zentao-help-dialog.eden-service-dialog { width: min(560px, calc(100vw - 36px)); }
.zentao-help { display: flex; flex-direction: column; gap: 14px; }
.zentao-help-section { display: flex; flex-direction: column; gap: 6px; }
.zentao-help-heading { margin: 0; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.zentao-help-list { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.zentao-meta-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 6px 20px; }
.zentao-meta-row { display: flex; gap: 8px; font-size: 13px; }
.zentao-meta-label { color: var(--dsw-alias-label-secondary); flex: none; }
.zentao-meta-value { color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
.zentao-section { display: flex; flex-direction: column; gap: 6px; }
.zentao-section-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.zentao-history { gap: 10px; }
.zentao-history-title { align-self: flex-start; margin: 0; scroll-margin-top: 12px; font-size: 14px; font-weight: 600; }
.zentao-history-empty { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.zentao-history-list { list-style: none; margin: 0 0 0 4px; padding: 0; }
.zentao-history-item { position: relative; display: grid; gap: 6px; min-width: 0; padding: 0 0 14px 15px; border-left: 1px solid var(--dsw-alias-border-l1); }
.zentao-history-item:last-child { padding-bottom: 0; border-left-color: transparent; }
.zentao-history-item::before { content: ''; position: absolute; inset: 6px auto auto -4px; width: 7px; height: 7px; border-radius: 50%; background: var(--dsw-alias-border-l2); }
.zentao-history-entry { display: flex; flex-wrap: wrap; align-items: baseline; gap: 3px 8px; font-size: 13px; overflow-wrap: anywhere; }
.zentao-history-entry time { margin-left: auto; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.zentao-history-comment { min-width: 0; }
.zentao-history-comment .zentao-steps { white-space: pre-line; overflow-x: auto; }
.zentao-history-comment .zentao-steps > :first-child { margin-top: 0; }
.zentao-history-comment .zentao-steps > :last-child { margin-bottom: 0; }
.zentao-history-changes { color: var(--dsw-alias-label-secondary); font-size: 12px; overflow-wrap: anywhere; }
.zentao-history-changes summary { width: fit-content; cursor: pointer; }
.zentao-history-changes dl { display: grid; gap: 4px; margin: 6px 0 0; }
.zentao-history-changes dl > div { display: grid; grid-template-columns: minmax(66px, max-content) minmax(0, 1fr); gap: 8px; }
.zentao-history-changes dd { margin: 0; }
.zentao-history-more { align-self: flex-start; }
.zentao-steps { border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; padding: 10px 12px; font-size: 13px; line-height: 1.55; overflow-wrap: anywhere; background: var(--dsw-alias-bg-layer-2); }
.zentao-image-button { max-width: 100%; padding: 0; cursor: zoom-in; }
.zentao-image-button:disabled { cursor: default; }
.zentao-image-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.zentao-inline-image { vertical-align: top; border: 0; border-radius: 6px; background: transparent; }
.zentao-inline-image img { display: block; width: 100%; max-width: 100%; height: auto; border-radius: inherit; }
.zentao-image-failed { display: inline-block; color: var(--dsw-alias-label-secondary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; padding: 4px 8px; }
.zentao-attachments { display: flex; flex-direction: column; gap: 8px; }
.zentao-attachments-empty { color: var(--dsw-alias-label-secondary); font-size: 13px; }
.zentao-attachment-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; }
.zentao-attachment { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.zentao-attachment-frame { display: block; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; overflow: hidden; background: var(--dsw-alias-bg-layer-2); }
.zentao-attachment-frame img { display: block; width: 100%; height: 110px; object-fit: cover; }
.zentao-attachment-link { color: var(--dsw-alias-brand-primary); font-size: 13px; overflow-wrap: anywhere; }
.zentao-attachment-name { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.zentao-error { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px; border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 10px; color: var(--dsw-alias-label-primary); font-size: 13px; }
.zentao-error-title { margin: 0; font-size: 14px; color: var(--dsw-alias-state-error-primary); }
.zentao-detail .zentao-error { align-self: stretch; }
.zentao-button-primary { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.zentao-button-primary:hover:not(:disabled) { color: var(--dsw-alias-bg-base); filter: brightness(1.08); }
.zentao-actions { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; padding: 12px 14px; background: var(--dsw-alias-bg-layer-2); }
.zentao-actions-disabled { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.zentao-actions-row { display: flex; flex-wrap: wrap; gap: 8px; }
.zentao-action-op { padding: 5px 12px; font-size: 12px; }
.zentao-action-op-active { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
.zentao-action-form { display: flex; flex-direction: column; gap: 10px; padding-top: 4px; }
.zentao-action-buttons { display: flex; justify-content: flex-end; gap: 8px; }
.zentao-action-feedback { font-size: 12px; }
.zentao-action-feedback-ok { color: var(--dsw-alias-state-success-primary); }
.zentao-action-feedback-err { color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
.zentao-card { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); font: 13px/1.5 system-ui, sans-serif; color: var(--dsw-alias-label-primary); min-width: 0; }
.zentao-command-title { font-size: 14px; font-weight: 600; }
.zentao-command-body, .zentao-command-group { display: flex; flex-direction: column; gap: 12px; }
.zentao-command p { margin: 0; }
.zentao-command-group { border-top: 1px solid var(--dsw-alias-border-l1); padding-top: 12px; }
.zentao-command-group-title { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 13px; font-weight: 600; }
.zentao-command-count { border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; padding: 0 8px; font-variant-numeric: tabular-nums; }
.zentao-command-more > summary { cursor: pointer; color: var(--dsw-alias-brand-primary); padding: 4px 0; }
.zentao-command-more .zentao-card-row { margin-top: 12px; }
.zentao-command-summary, .zentao-command-fallback { white-space: pre-wrap; overflow-wrap: anywhere; }
.zentao-command-fallback { margin: 8px 0 0; max-height: 240px; overflow: auto; font: inherit; }
.zentao-card-btn:focus-visible, .zentao-command-more > summary:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 3px; }
.zentao-card-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.zentao-card-brand { font-size: 11px; font-weight: 600; letter-spacing: 0.04em; color: var(--dsw-alias-brand-primary); }
.zentao-card-kind { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.zentao-card-dim { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.zentao-card-error { font-size: 12px; color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
.zentao-card-body { display: flex; flex-direction: column; gap: 8px; }
.zentao-card-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.zentao-card-row-main { flex: 1 1 220px; }
.zentao-card-row + .zentao-card-row { border-top: 1px solid var(--dsw-alias-border-l1); padding-top: 12px; }
.zentao-card-row-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.zentao-card-row-title { font-weight: 500; overflow-wrap: anywhere; line-height: 1.35; }
.zentao-card-row-meta { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.zentao-card-btn { flex: none; border: 1px solid var(--dsw-alias-border-l2); border-radius: 7px; background: transparent; color: var(--dsw-alias-label-secondary); padding: 3px 10px; font-size: 12px; cursor: pointer; white-space: nowrap; }
.zentao-card-btn:hover { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
`;

    return {
      inject: ['slots', 'locale', 'layout'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'zentao-panel: dictionaries');
        const t = ctx.locale.bind(NS);
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
        }, ZenTaoPage));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 20,
          locale: NS,
          label: () => t('panel.label'),
        }, panel.Icon));

        const cardActions = {
          openRecord(target) {
            focusChannel.request(target);
            try {
              ctx.layout.selectPanel(PANEL_ID);
            } catch (error) {
              focusChannel.clear();
              throw error;
            }
          },
          openDraft(draft) {
            draftChannel.request(draft);
            try {
              ctx.layout.selectPanel(PANEL_ID);
            } catch (error) {
              draftChannel.clear();
              throw error;
            }
          },
        };

        // Slash commands and model tool calls have different dispatch seats.
        // CommandNodeView passes { node: CommandNode }, keyed by node.name.
        ctx.slots.inject('conversation.chat.commandview', function* () {
          for (const key of ['zentao', 'zentao-mine', 'zentao-help']) {
            yield ctx.slots.register({ name: 'conversation.chat.commandview', key, locale: NS, inject: () => cardActions }, ZentaoCommandCard);
          }
        });
        ctx.slots.inject('tool.call.toolview', function* () {
          for (const key of ['zentao_bug', 'zentao_bugs', 'zentao_story', 'zentao_stories', 'zentao_draft_story', 'zentao_create_story']) {
            yield ctx.slots.register({ name: 'tool.call.toolview', key, locale: NS, inject: () => cardActions }, ZentaoToolCard);
          }
        });
      },
    };
  },
});
