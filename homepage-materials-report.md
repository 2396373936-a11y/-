# 个人主页素材盘点报告

生成时间：2026-06-02

## 扫描范围

本次主要扫描了以下位置：

- `C:\Users\XueChen\Documents\个人主页`
- `C:\Users\XueChen\Documents`
- `C:\Users\XueChen\Desktop`
- `C:\Users\XueChen\Downloads`
- `C:\Users\XueChen\OneDrive`
- `C:\Users\XueChen\WeChatProjects`
- `C:\Users\XueChen\Gold`
- `C:\Users\XueChen\Videos`
- `D:\` 及其中高价值目录：`D:\实训课`、`D:\自然语言处理`、`D:\微信小程序`、`D:\数据科学作业答案`、`D:\BaiduNetdiskDownload` 等

为避免把不适合公开的信息放入主页，证件照、准考证、报名表、学籍验证报告、身份证图片等只作为“存在敏感资料”的提示，没有提取具体号码或隐私字段。

D 盘文件总量约 104 万个，包含大量软件、游戏、缓存和编译产物。本次对 D 盘采用“高价值目录优先 + 文件名/类型过滤”的方式，重点提取课程项目、代码、Notebook、论文、训练结果和可展示素材。

## 可直接用于主页的核心信息

### 基础定位

- 姓名：潘宇辰
- 英文名：Panyu Chen
- 所在地：贵州安顺 / 贵州贵阳相关资料均有出现，主页展示时建议统一为“贵州”
- 求职方向：数据分析师 / 大数据技术员；旧简历中也出现“计算机软件、图像识别、自然语言处理、深度学习”
- 学校：北京理工大学珠海学院
- 专业：数据科学与大数据技术
- 学历：本科
- 教育时间：2021.09 - 2025.06

### 联系方式

- 手机：18685384884
- 邮箱：2396373936@qq.com
- Bilibili：`https://space.bilibili.com/20182795?spm_id_from=333.1007.0.0`

建议：手机号、QQ、微信属于强个人信息，主页公开前建议确认是否真的要展示。更稳妥的方式是只展示邮箱和 B 站/作品链接。

## 教育与课程素材

来源：

- `C:\Users\XueChen\OneDrive\图片\Saved Pictures\潘宇辰的简历.pdf`
- `C:\Users\XueChen\Documents\个人主页\outputs\manual-20260521-pyc\presentations\pyc-self-intro\output\潘宇辰_自我介绍_数据分析师_大数据技术员.pptx`
- `C:\Users\XueChen\OneDrive\文档\大数据工具箱(1).docx`
- `C:\Users\XueChen\OneDrive\文档\21大数据潘宇辰开题报告模板.docx`

可写入主页的表述：

- 本科就读于北京理工大学珠海学院数据科学与大数据技术专业。
- 学习方向覆盖数据处理、编程、自然语言处理、深度学习、图像识别、数据可视化与数学基础。
- 可把“专业背景 + 入门项目 + 持续补作品集”作为主页主线，不建议包装成已经有很多商业项目经验。

## 实习与组织经历

来源：`潘宇辰的简历.pdf`

### 贵州晶炜恒环境工程有限公司

- 时间：2023.07 - 2023.08
- 部门：工程部
- 岗位：工程描图员
- 可提炼能力：遵守制度、按时完成任务、遇到问题主动请教、能接受工作建议、在时间紧迫时推进交付。

### 学生会经历

旧简历中提到“两年学生会经历”。可用于主页的表达：

- 具备沟通、组织与协调经验。
- 熟悉任务分工、进度同步与突发问题处理。

## 项目与作品素材

### AI 电话客服 / 面包店下单 MVP

路径：`C:\Users\XueChen\Documents\AI客服实现`

文件结构显示这是一个可运行的 Python MVP：

- `app/server.py`：本地 HTTP 服务与 API 路由
- `app/agent.py`：Agent 接单状态机
- `app/orders.py`：订单、菜单、库存相关逻辑
- `app/database.py`：SQLite 数据持久化
- `app/static`：Web 后台页面
- `tests/test_agent.py`：Agent 测试

可写入主页的项目描述：

> 使用 Python 标准库搭建本地 AI 电话客服 MVP，以面包店下单为场景，实现菜单查询、库存过滤、订单草稿、确认下单、人工兜底、通话记录保存和 Web 后台模拟来电流程。项目重点在于把自然语言接单拆成可维护的状态机与订单 API。

适合展示的技能标签：

- Python
- HTTP API
- SQLite
- 状态机
- Agent 流程设计
- Web 后台
- 单元测试

### 信用卡欺诈识别 / 孤立森林 Notebook

路径：`C:\Users\XueChen\Gold`

发现的 Notebook：

- `01信用卡欺诈识别简介--代码.ipynb`
- `02.信用卡欺诈识别--Sklearn中的IsolationForest.ipynb`
- `第三周金融作业.ipynb`

内容线索：

- 使用 `pandas` 读取信用卡交易数据。
- 使用 `sklearn.ensemble.IsolationForest` 进行异常检测。
- 包含数据集分析、字段类型查看、异常值数量统计。
- 有 `pyecharts` 可视化导入痕迹。

可写入主页的项目描述：

> 基于信用卡交易数据进行异常检测练习，使用 Pandas 完成数据读取与字段分析，并尝试使用 Scikit-learn 的 IsolationForest 识别异常交易，理解无监督异常检测在金融风控中的基本思路。

适合展示的技能标签：

- Pandas
- Scikit-learn
- IsolationForest
- 异常检测
- 金融数据分析
- 数据探索

### 微信小程序练习

路径：`C:\Users\XueChen\WeChatProjects\miniprogram-1`

内容线索：

- 登录页：`pages/login/login.js`
- 资料页：`pages/profile/profile.js`
- 用户资料流程包含 MBTI、目标、兴趣标签、自我介绍等选择逻辑。

可写入主页的项目描述：

> 练习微信小程序页面开发，完成登录跳转与多步骤资料填写页面，包含 MBTI 选择、目标选择、兴趣标签切换等交互逻辑。

适合展示的技能标签：

- 微信小程序
- JavaScript
- 前端交互
- 表单流程

### YOLOv8 垃圾分类系统

路径：`D:\实训课`

关键文件：

- `D:\实训课\YOLO训练.py`
- `D:\实训课\YOLO模型的使用.py`
- `D:\实训课\结课论文\37_211205103155_潘宇辰.tex`
- `D:\实训课\结课论文\37_211205103155_潘宇辰.pdf`
- `D:\实训课\runs\classify\exp\results.csv`
- `D:\实训课\runs\classify\exp\confusion_matrix.png`
- `D:\实训课\runs\classify\exp\weights\best.pt`

内容线索：

- 论文题目：基于 YOLOv8 的垃圾分类系统。
- 任务目标：识别并分类四类垃圾，包括厨余垃圾、可回收垃圾、其他垃圾、有害垃圾。
- 训练方式：使用 Ultralytics YOLO，基于 `yolov8n-cls.pt` 进行图像分类训练。
- 实验材料：包含训练脚本、预测脚本、训练结果、混淆矩阵、模型权重和结课论文。
- 结果：论文摘要写系统分类准确率达到 86.2%；训练结果 `results.csv` 最后一轮 `metrics/accuracy_top1` 约为 0.87947，Top-5 为 1。

可写入主页的项目描述：

> 基于 YOLOv8 搭建垃圾图像分类系统，围绕厨余垃圾、可回收垃圾、其他垃圾和有害垃圾四类任务进行训练与验证，输出训练曲线、混淆矩阵和模型权重，并在课程论文中分析模型准确率、误分类情况和后续优化方向。

适合展示的技能标签：

- YOLOv8
- Ultralytics
- PyTorch
- 图像分类
- 深度学习
- 混淆矩阵
- 模型训练与验证

### OpenCV 边缘检测 Notebook

路径：`D:\042边缘检测.ipynb`

内容线索：

- Notebook 共 111 个单元，其中 Markdown 60 个，代码 51 个。
- 主题为边缘检测与高通滤波。
- 覆盖导数与图像边界、Prewitt 梯度卷积核、Sobel 卷积核、Sobel 二阶导数、Laplacian 卷积核等内容。
- 使用 NumPy、Matplotlib 等工具进行函数、导数和图像处理相关演示。

可写入主页的项目描述：

> 系统整理图像边缘检测的基础原理，从一阶/二阶导数理解图像边界，并通过 Prewitt、Sobel、Laplacian 等卷积核理解高频信息提取和边缘响应。

适合展示的技能标签：

- OpenCV
- NumPy
- Matplotlib
- 图像处理
- 边缘检测
- Sobel / Laplacian

### NLP 文本向量化方法比较

路径：`D:\自然语言处理\模版`

关键文件：

- `D:\自然语言处理\模版\38_211205103155_潘宇辰.tex`
- `D:\自然语言处理\模版\38_211205103155_潘宇辰.pdf`
- `D:\自然语言处理\模版\对比用程序.py`

内容线索：

- 论文题目：多种文本向量化方法及比较。
- 比较方法：词袋模型、Word2Vec、BERT。
- 示例代码包含：
  - `CountVectorizer + MultinomialNB`
  - `Word2Vec + LogisticRegression`
  - `BertTokenizer + BertForSequenceClassification + Trainer`
- 任务示例：英文情感分类。

可写入主页的项目描述：

> 在自然语言处理课程中整理并比较词袋模型、Word2Vec 与 BERT 三类文本向量化方法，使用 Python 示例代码演示从传统词频特征到词向量、预训练 Transformer 模型的文本分类流程。

适合展示的技能标签：

- NLP
- 文本向量化
- Bag of Words
- Word2Vec
- BERT
- Scikit-learn
- Transformers

### 自我介绍 PPT

路径：`C:\Users\XueChen\Documents\个人主页\outputs\manual-20260521-pyc\presentations\pyc-self-intro\output\潘宇辰_自我介绍_数据分析师_大数据技术员.pptx`

PPT 共 8 页，内容结构完整：

- 求职自我介绍
- 个人定位
- 教育背景
- 能力结构
- 岗位匹配
- 应届生优势
- 30 / 60 / 90 天成长计划
- 联系方式

这份 PPT 的文字可直接转成主页文案，尤其适合用在 About、Skills、Growth Plan 区块。

## 技能与能力标签

可合并成主页展示的技能组：

- 数据分析：Pandas、数据清洗、字段分析、异常检测、数据可视化
- 机器学习：Scikit-learn、IsolationForest、深度学习基础、图像识别基础
- 大数据方向：SQL、Hive、大数据工具学习
- 开发能力：Python、JavaScript、HTTP API、SQLite、微信小程序
- 工具能力：Tableau、Excel、Word、PPT、AI 工具辅助学习与开发
- 沟通执行：学生会经历、任务拆解、进度同步、反馈调整

## 证书、兴趣与个人特质

来源：旧简历

- 绘画九级
- 钢琴四级
- 兴趣：绘画、电子游戏、电影
- 语言：普通话、贵州话、英语基础
- 个人特质：认真负责、乐于沟通、勤劳积极、愿意学习、能接受反馈

建议：证书和兴趣可以放在主页末尾的“更多关于我”区域，不要喧宾夺主。

## 图片与媒体素材

### 可用头像

- `C:\Users\XueChen\Documents\个人主页\assets\profile.jpg`
- 尺寸约：983 x 1224
- 适合作为主页头像或 About 区块照片。

### 其他素材

- `C:\Users\XueChen\Desktop\小程序图标.png`：可作为小程序项目缩略图。
- `C:\Users\XueChen\Documents\Bcut Drafts`：存在剪映草稿封面，说明有视频剪辑/创作痕迹。
- `C:\Users\XueChen\Videos`：大量游戏录像和高光视频，适合私人兴趣或 B 站创作方向，不建议放在求职主页主屏。

## 当前主页存在的问题

路径：`C:\Users\XueChen\Documents\个人主页`

发现文件：

- `index.html`
- `script.js`
- `styles.css`
- `assets/profile.jpg`

主要问题：

- `index.html` 和 `script.js` 中文内容出现乱码，应该是编码处理不一致造成的。
- 英文内容基本可读，可以用来反推并恢复中文文案。
- 当前主页内容偏“应届毕业生自我介绍”，还没有加入已经发现的 AI 客服项目、信用卡欺诈识别 Notebook、微信小程序练习等素材。

## 建议主页结构

### Hero

标题建议：

> 潘宇辰 / 数据分析与 AI 应用方向求职者

副标题建议：

> 数据科学与大数据技术本科背景，正在以 Python、数据分析、机器学习和 AI 工具实践，积累可展示的项目作品。

### About

重点讲清：

- 本科专业背景
- 求职方向
- 认真负责、沟通意愿强
- 从基础数据工作开始积累业务理解

### Projects

建议优先展示 3 个项目：

1. YOLOv8 垃圾分类系统
2. AI 电话客服 / 面包店下单 MVP
3. NLP 文本向量化方法比较
4. 信用卡欺诈识别 / 孤立森林异常检测
5. 微信小程序资料填写练习
6. OpenCV 边缘检测 Notebook

### Skills

按组展示：

- Data：Pandas、Excel、Tableau、数据清洗、异常检测
- ML / AI：Scikit-learn、IsolationForest、深度学习基础、NLP 基础、图像识别基础
- CV / Image：YOLOv8、PyTorch、OpenCV、Sobel、Laplacian、图像分类、边缘检测
- NLP：Bag of Words、Word2Vec、BERT、Transformers、文本分类
- Development：Python、JavaScript、SQLite、HTTP API、微信小程序、uni-app / HBuilderX
- Work Style：沟通、执行、反馈、学习能力

### Experience

放两条：

- 工程描图员实习，强调执行与学习
- 学生会经历，强调沟通组织

### Growth Plan

可以沿用 PPT 的 30 / 60 / 90 天：

- 30 天：熟悉业务数据、字段口径、工具规范
- 60 天：参与数据清洗、统计整理、报表维护
- 90 天：独立承担小型分析任务，输出结论和可复用流程

## 不建议公开展示的信息

- 身份证正反面
- 准考证
- 报名表
- 学籍验证报告
- 生日、身高、体重、民族、婚姻状态等与求职主页无关的个人隐私
- 具体住址、证件号码、考试报名编号

## 下一步可执行事项

1. 修复当前主页中文乱码。
2. 新增 Projects 区块，把 AI 客服、信用卡欺诈识别、微信小程序写进去。
3. 调整 Skills 区块，从“泛泛的能力”改成“技能组 + 项目证据”。
4. 把旧简历里的隐私信息降噪，只保留教育、技能、实习、证书和联系方式。
5. 若需要更正式求职风格，可只公开邮箱；若需要个人创作者风格，可加入 B 站链接和兴趣内容。
