---
title: "从 Persona 各国合规差异看 Claude 的韩国 KCB 身份验证通道"
slug: /claude-persona-korea-kcb-kyc
description: "结合 Anthropic、Persona 与韩国《个人信息保护法》（PIPA）官方一手文档，拆解全球四类 KYC 合规路径差异、韩国 KCB 通道的技术特征，以及前端秒过与后端异步风控清算的双轨机制。"
authors: [tianrking]
tags: [AI, 技術深度]
date: 2026-12-27
image: /img/blog/claude-persona-korea-kcb-kyc/cover.png
keywords: [Claude, Anthropic, Persona, KYC, South Korea, PIPA, RRN, KCB, Korea Digital ID, Inquiry Signals, 风控]
---

2026 年以来，Anthropic 开始在 Claude（包括网页端订阅、Claude Code 及部分高风险或风控审查场景）中逐步推行身份验证（KYC，Know Your Customer，了解你的客户），并选定第三方身份核验服务商 Persona Identities 承担具体的核验流程。

按照 Claude 官方帮助文档的常规说明，个人用户在触发验证时，通常需要手持政府签发的实体带照片证件（如护照、驾照或国民身份证），并配合带摄像头的手机完成实时自拍。不过，近期不少用户在讨论中注意到一个反差现象：当验证国家选择韩国时，页面并不要求上传实体身份证件或拍摄自拍比对，而是转入韩国本地的运营商手机号核验流程；围绕这条路径，市面上也出现了价格明显低于欧美地区、号称可快速通过的第三方代验证服务，但同时伴随着较高的事后封号反馈。

{/* truncate */}

这一差异并不是某个单一平台的偶然配置，而是跨国身份核验基础设施在适配不同国家隐私法规、数字身份体系与风控分层架构后产生的必然结果。借助 Anthropic、Persona 以及韩国法制研究院（KLRI）的公开官方文件，可以把整条机制链从头到尾梳理清楚。

![Why Korea's KCB Path Differs — Regional Compliance Rules in Persona and Claude's Identity Verification](/img/blog/claude-persona-korea-kcb-kyc/cover.png)

## 一、Anthropic 的标准门槛与 Persona 的角色

根据 Anthropic 的支持地区政策（[Supported Regions Policy](https://www.anthropic.com/supported-countries)），Claude 的服务范围限定在官方列出的支持国家与地区，判断标准以用户的实际物理所在地为准，同时也涵盖实体注册地与控股归属限制。

为了落实平台完整性检查、反滥用以及法律合规要求，Anthropic 在 2026 年 8 月更新的《[Identity verification on Claude](https://support.claude.com/en/articles/14328960-identity-verification-on-claude)》文档中明确说明，其身份验证合作伙伴为 Persona Identities。

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/source-01-claude-identity-verification.png" loading="lazy" alt="Claude 帮助中心 Identity verification on Claude 原始页面节选" />
  <figcaption>图 1｜Claude 帮助中心《Identity verification on Claude》原始页面节选，说明选用 Persona 作为验证伙伴及个人常规验证要求（来源：https://support.claude.com/en/articles/14328960-identity-verification-on-claude）</figcaption>
</figure>

这份官方说明有三点值得关注：

1. **默认要求物理原件与实时自拍**：个人验证需要清晰、未过期、无损的政府签发带照片实体证件（如护照、驾照或国民身份证），并配合手机摄像头完成实时自拍；复印件、扫描件、普通手机电子驾照与临时纸质证件均在拒收之列。
2. **数据托管与控制权分离**：原始证件影像与自拍由 Persona 采集并加密保存，Anthropic 自身并不直接复制留存原图，但 Anthropic 是数据的控制者（data controller），负责制定规则并可通过 Persona 平台调取核验记录用于风控与申诉审查。
3. **验证与风控分属不同环节**：Persona 承担的是前端核验与信号采集，最终账号是否放行、是否进入人工复核或被限制，由 Anthropic 决定。

按照这套常规标准，在绝大多数支持国家，想要通过验证都需要持有真实实体证件并完成实时人脸出镜，操作门槛和单次成本都比较高。但当 Persona 需要覆盖全球 200 多个国家和地区时，同一套“拍证件 + 留存人脸比对”的流程并不总能直接落地。

## 二、Persona 在不同国家的四类合规路径

不同国家对国民身份编号的采集限制、生物特征存储以及国家级电子身份（Digital ID / eID）的建设程度差异很大。对照 Persona 官方帮助中心的公开政策，其在全球支持国家的核验实现大致分化为四类路径。

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/figure-01-country-routing.png" loading="lazy" alt="Persona 依据各国法规与数字身份体系形成的四类 KYC 路由对比示意" />
  <figcaption>图 2｜自制示意：Persona 依据各国法规与数字身份体系形成的四类 KYC 路由对比（综合自 Persona 官方帮助中心文档整理）</figcaption>
</figure>

### 1. 标准实体证件与活体比对路径（美、加、日及多数欧美国家）

在美国、加拿大、日本及大部分欧洲市场，商业机构在取得授权与合规告知的前提下，可以正常处理护照或驾照图像。Persona 在这些地区的推荐配置最为严密：关闭文件上传、强制实时拍照采集证件正反面（校验背面条形码与机读区一致性），并要求完成正脸、左转、右转三角度活体自拍，随后由系统执行自拍与证件人像的生物特征比对。

### 2. 实体证件处理后自动涂黑路径（以印度 Aadhaar 为例）

并非所有隐私法收紧都会导向“免证件”。2026 年初，印度金融情报机构（FIU）针对虚拟数字资产相关报告实体更新了反洗钱与 KYC 隐私要求，严格限制对印度国民身份卡 Aadhaar 号码、人像照及生物数据的留存。

Persona 随后在 2026 年 2 月上线了《[Aadhaar auto-redaction policy (February 2026)](https://help.withpersona.com/articles/6BVMG3mwKDLzwDwks4Kg5x/)》：

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/source-02-persona-india-aadhaar.png" loading="lazy" alt="Persona 官方文档 Aadhaar auto-redaction policy 原始页面节选" />
  <figcaption>图 3｜Persona 官方文档《Aadhaar auto-redaction policy (February 2026)》原始页面节选，说明印度 Aadhaar 的自动涂黑与哈希保留规则（来源：https://help.withpersona.com/articles/6BVMG3mwKDLzwDwks4Kg5x/）</figcaption>
</figure>

从这份政策可以看到两个关键取舍：一方面，Persona 在完成处理后会立即自动涂黑原图中的 Aadhaar 号码、二维码及人像，并清除印度证件验证衍生的全部面部特征向量（因此部分依赖留存生物特征的检查项会返回 `not_applicable`）；另一方面，**用户仍然必须先提交实体 Aadhaar 证件，且系统会保留一个哈希标识符（hashed identifier），专门用于跨账号重复检测与图谱匹配**。也就是说，印度路径虽然抹除了敏感原图，却保留了实体核验门槛和后台防重能力。

### 3. 存在“无肖像电子身份”，但未禁用实体护照的国家（澳、丹、荷、新、瑞、英）

在 Persona 的另一篇文档《[Making Digital IDs and Selfie work](https://help.withpersona.com/articles/6nDg4pW8yK2sR9cV5tH1mQ/)》中，官方明确列出了七个国家接入 Persona、但**不向 Persona 返回人像照片**的 Digital ID：澳大利亚的 ConnectID、丹麦的 MitID、荷兰的 iDIN、新加坡私营部门核验使用的 Singpass / MyInfo、韩国的 KCB（手机/PASS、信用卡、i-PIN）、瑞典的 BankID 以及英国的 OneID。

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/source-03-persona-digital-id-selfie.png" loading="lazy" alt="Persona 官方文档 Making Digital IDs and Selfie work 原始页面节选" />
  <figcaption>图 4｜Persona 官方文档《Making Digital IDs and Selfie work》原始页面节选，列出七国无肖像 Digital ID 列表（来源：https://help.withpersona.com/articles/6nDg4pW8yK2sR9cV5tH1mQ/）</figcaption>
</figure>

文档同时交代了一个重要技术边界：如果验证流程中只经过这类“无肖像 Digital ID”，而前面没有先完成带人像的实体证件采集，那么 Selfie Verification 中的 **`Selfie-to-ID Comparison`（自拍与证件人脸比对）就会返回 `not applicable (N/A)`**。官方专门提醒，`N/A` 仅代表缺少对照照片而未执行比对，并不等同于人脸匹配通过。

不过，这七个国家中，澳大利亚、丹麦、荷兰、新加坡、瑞典与英国在法律上并未禁止商业平台使用护照或驾照完成核验。因此跨国平台在这些地区仍可默认走实体证件路线；而且像 BankID、MitID、Singpass 这类系统通常深度绑定本国银行账户或政府级硬件安全应用，外部复用门槛极高。

### 4. 法律全面限制实体证件编号采集，倒逼切入本地运营商核验（韩国）

对比之下，韩国成为上述国家中结构最特殊的一个：法律直接限制了含国民编号的实体证件处理，迫使验证平台在默认情况下关闭传统实体证件通道，转而依赖本地信用与电信机构提供的无证核验体系。

| 国家类别 | 代表路径 | 是否要求实体证件 / 后台防重机制 |
| :--- | :--- | :--- |
| **常规国家** | 美、加、日、多数欧洲国家 | 要求实体原件 + 三角度活体人脸比对 |
| **自动脱敏国** | 印度 Aadhaar（2026.02） | 仍需实体卡；事后涂黑原图但保留哈希防重 |
| **高门槛 eID 国** | 澳、丹、荷、新、瑞、英 | 实体护照未禁用；本地 eID 强绑定银行或政务应用 |
| **法律禁证国** | 韩国 PIPA / KCB（2026.08） | 默认禁用含 RRN 实体证；KCB 无照片且默认不存 CI/DI |

## 三、韩国通道是如何形成的：从 PIPA 法规到 KCB 协议细节

### 1. 法律起点：PIPA 第 24 条之 2 对 RRN 的严格禁令

韩国公民的 13 位居民登记号码（RRN，Resident Registration Number）在韩国《个人信息保护法》（PIPA）下受到高于普通个人信息的特殊管制。根据韩国法制研究院（KLRI）公开的 [PIPA 法条与实施令](https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=66066&key=4&type=part)，第 24 条之 2（Article 24-2）规定：除法律或总统令明确授权、或保护生命财产的紧急需要外，**即便征得用户本人同意，商业机构也不得收集或处理 RRN**；依法获准持有 RRN 的主体还必须履行严格的加密存储义务，并要求线上服务商提供无需输入 RRN 的替代实名方式。

为此，韩国建立了一套由政府指定**本人确认机关（본인확인기관）**居中代理的实名认证体系（称为“本人确认 / 본인인증”）。其中 **KCB（Korea Credit Bureau，韩国信用评价公司）** 是核心机构之一，其线上安全核验门户为 OK-NAME（`ok-name.co.kr` / `safe.ok-name.co.kr`）。由于韩国手机卡（涵盖 SKT、KT、LG U+ 三大运营商及依附其网络的虚拟运营商 MVNO）在开户阶段已完成严格实名登记，商业平台只需将验证请求交由 KCB 对接运营商完成短信验证码（SMS OTP）或 PASS App 确认，即可在不接触 RRN 原文的情况下确认用户身份。

### 2. Persona 在 2026 年 8 月的韩国合规调整

因为韩国国民身份证、驾照和 2021 年前签发的老版护照均印有明文 RRN，Persona 在 **2026 年 8 月** 发布了《[South Korea PIPA Compliance (August 2026)](https://help.withpersona.com/articles/vPDzbKuSMYu3xyG8Ky9Stx/)》合规变更公告，对韩国地区做出三项直接调整：

1. 自动遮盖所有已存储数据中的 RRN；
2. 不再常规支持含 RRN 的韩国实体证件（包括国民身份证、驾照和 2021 年前护照）；
3. 当用户在验证界面选择 South Korea 时，**默认直接显示“无法在该国家验证身份（We are unable to verify identities in this country）”**，除非企业另行签署法律风险自担协议，或按 Persona 推荐接入基于 KCB 的 **Korea Digital ID**。

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/source-04-persona-korea-pipa.png" loading="lazy" alt="Persona 官方文档 South Korea PIPA Compliance 公告节选" />
  <figcaption>图 5｜Persona 官方文档《South Korea PIPA Compliance (August 2026)》原始页面节选，明确停用含 RRN 实体证件并默认阻断韩国常规验证（来源：https://help.withpersona.com/articles/vPDzbKuSMYu3xyG8Ky9Stx/）</figcaption>
</figure>

对于仍需服务韩国用户的跨国产品而言，接入 Persona 推荐的 Korea Digital ID（KCB）成为最直接的合规选择。

### 3. KCB 接入机制中的四个关键技术特征

Persona 在 2026 年 9 月 30 日更新的《[Setting up Korea Digital ID verification](https://help.withpersona.com/articles/1ZMj0uplMIASkE8qUm0qox/)》文档中，完整列出了韩国 KCB 通道的交互方式、返回字段与默认配置：

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/source-05-persona-korea-kcb-setup.png" loading="lazy" alt="Persona 官方文档 Setting up Korea Digital ID verification 原始页面节选" />
  <figcaption>图 6｜Persona 官方文档《Setting up Korea Digital ID verification》原始页面节选，完整展示 KCB 核验方式、返回字段、无肖像说明及 CI/DI 默认存储策略（来源：https://help.withpersona.com/articles/1ZMj0uplMIASkE8qUm0qox/）</figcaption>
</figure>

对照这份官方文档与 KCB 标准的本人确认网关协议（`safe.ok-name.co.kr/CommonSvl`），可以看到韩国通道与常规实体证件通道相比存在四个显著特征：

* **第一，完全免除实体证件与 RRN 采集**。Persona 支持手机套餐（含 PASS App）、本人名下信用卡与 i-PIN 三种 KCB 方式，其中手机核验覆盖面最广。用户选择韩国后，Persona 后端向 KCB 申请临时交易令牌（`mdl_tkn`），前端跳转至 KCB 安全窗口，输入姓名、出生日期/性别与手机号并完成短信或 PASS 确认即可。
* **第二，仅返回四项文本属性，不返回人像照与手机号**。核验通过后，KCB 回传给 Persona 的字段只有全名（Full name）、出生日期（Birthdate）、性别（Sex）以及本国/外国人标识（Native/foreigner code）。由于既不返回证件照片也不返回手机号或运营商信息，同一流程中的自拍人脸比对无法执行。
* **第三，去重标识符 CI 与 DI 默认不存储**。在韩国本土体系中，KCB 可以基于 RRN 单向哈希出跨服务唯一码 **CI（Connecting Information）** 与单服务去重码 **DI（Duplication Information）**，用于防止同一人重复注册。但 Persona 官方文档明确写明：**Persona 默认不存储 CI 或 DI**；如果接入机构需要保存这两项标识符，必须另行向 Persona 申请并取得合规审批。
* **第四，流程交互轻且易于跨端传递**。传统欧美地区的实拍证件与活体自拍强依赖本地摄像头实时视频流，很难远程代操作；而 KCB 核验本质上是携带临时令牌的网页表单加带外短信/App 确认，耗时通常只需数十秒。

基于上述公开机制可以合理推论市场上“低价韩国代认证”的成本来源：一方面，它省去了寻找海外真人持证出镜或对抗活体检测的高昂人力与技术成本；另一方面，韩国民众在日常生活中本就会使用同一个手机号反复完成 KCB 本人确认，KCB 网关本身并不限制单人的验证次数。若验证网关层未在前端实时通过 DI 强制排重，少量真实的韩国实名手机卡（包括月租较低的虚拟运营商号卡或合作号源）便有可能被反复用于多个账号的验证，从而将单次边际成本摊薄到较低水平。

:::note[证据边界]

外部无法查证各家代认证服务商的实际号源结构，也无法确认 Anthropic 在 Persona 后台的具体开关配置（例如是否单独签约开启了 CI/DI 存储）。上述成本摊薄机制属于基于公开文档与行业现象作出的分析推论，而非对某一家具体服务商的实测数据。

:::

## 四、前端“通过”与后台“封号”：双层异步风控机制

在开发者社区和用户讨论中，一个反复出现的反馈是：通过非本人韩国 KCB 代认证的账号，尽管 Persona 前端界面很快显示验证通过，但在随后几十分钟到数天内仍频繁遭遇 Claude 账号封禁。

要理解这种“前端秒过、事后清算”的时间差，需要把 Persona 的**前端核验结果（Verification）**与**后端风险信号（Signals）**拆开来看。

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/figure-02-kcb-signals-flow.png" loading="lazy" alt="同步前端核验与异步后处理风控审计的双轨架构示意" />
  <figcaption>图 7｜自制示意：同步前端核验（Track 1）与异步后处理风控审计（Track 2）的双轨架构（综合自 Persona 帮助中心与开发者文档整理）</figcaption>
</figure>

### 1. Persona 的被动风险信号与官方欺诈规则

根据 Persona《[Signals Overview](https://help.withpersona.com/articles/3aYYkI9NMDsyVqx5V3IT3G/)》文档，用户在整个 Inquiry 过程中，系统会在后台静默采集超过 50 项被动信号（Passive Signals），覆盖网络层（IP 地址、代理检测、Tor、IP 威胁等级、IP 突发频率）、行为层（会话次数、地理位置跳变、Bot 分数）与设备层（设备指纹、设备完整性、系统语言区域）。

在《[Fraud Best Practices for KYC Verifications](https://help.withpersona.com/articles/5CB08CPfpTv9ogZCbfmS0D/)》中，Persona 给出的推荐 Workflows 拦截与人工复核条件，直接点出了异地代认证最容易暴露的特征：

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/source-06-persona-fraud-best-practices.png" loading="lazy" alt="Persona 官方文档 Fraud Best Practices for KYC Verifications 原始页面节选" />
  <figcaption>图 8｜Persona 官方文档《Fraud Best Practices for KYC Verifications》原始页面节选，列出高危网络、不可能旅行、身份国与 IP 不匹配及会话间地理跳变规则（来源：https://help.withpersona.com/articles/5CB08CPfpTv9ogZCbfmS0D/）</figcaption>
</figure>

其中四项条件与“异地传递 KCB 验证链接”的场景高度重合：

* **高危网络威胁（Network threat level is high）**：验证会话来自数据中心代理、高风险 VPN 或公共节点；
* **不可能的跨国移动（Impossible travel detection is high）**：短时间内登录或验证位置跨越数千公里；
* **身份归属国与 IP 归属国不匹配（Residency country does not match IP country or region）**：认证身份为韩国，但访问 IP 位于其他国家；
* **会话间大幅地理跳变（Large geolocation changes occur between sessions）**：买家在本机拉起验证，再将链接交给韩国或另一台设备的代操作方点开完成，导致同一 Inquiry 会话前后的 IP 与设备坐标出现明显瞬移。

### 2. 后处理才下发 Signals：滞后清算的接口依据

更直接解释“为什么先变绿、过一阵才被封”的证据，来自 Persona 面向开发者的《[Inquiry Signals](https://docs.withpersona.com/inquiry-signals)》技术文档：

<figure>
  <img src="/img/blog/claude-persona-korea-kcb-kyc/source-07-persona-inquiry-signals-api.png" loading="lazy" alt="Persona 开发者文档 Inquiry Signals 原始页面节选" />
  <figcaption>图 9｜Persona 开发者文档《Inquiry Signals》原始页面节选，说明 signals 对象仅在 Inquiry 后处理完成后才随 API 与 Webhook 下发（来源：https://docs.withpersona.com/inquiry-signals）</figcaption>
</figure>

文档中有一句明确的接口行为说明：

> `signals` is only included once the Inquiry is finalized, which happens after post-processing completes. Earlier responses and webhook payloads for the same Inquiry don't include it.

并且文档进一步说明，API 与 Webhook 载荷中的地理偏移信号（例如 `geolocation-to-residency-delta` 以及 IP 与设备坐标之间的距离）均以**米（meters）**为单位输出原始浮点数，供接入方的规则引擎直接做阈值判断。

这意味着：当 KCB 回调成功时，前端界面可以先呈现出通过状态；但真正包含代理分数、跨国跳变距离和行为风险等级的 `signals` 对象，是在 Persona 后台完成异步后处理之后才推送给 Anthropic 的。

### 3. Anthropic 后台的交叉审计与关联风险

在接收到 Persona 推送的完整结果与后处理信号后，Anthropic 自身的风控系统还可以结合账号长期运行数据进行交叉判断。结合公开机制与社区案例反馈，风险主要集中在三个方面：

1. **身份、网络与支付的三元错配**：KYC 记录指向韩国居民，但账号日常使用美区、日区或新加坡等地的代理节点，浏览器环境为中文，绑定的支付方式来自其他国家或常见虚拟卡段，长期运行中持续产生高权重异常特征。
2. **明文身份属性的跨账号聚类**：即便未启用 CI/DI 存储，KCB 依然向 Persona 返回了明文全名、出生日期与性别。如果同一组“韩国姓名 + 出生日期”在短时间内陆续关联到多个不同邮箱与不同代理环境下的账号，后台无需复杂模型即可识别异常聚集。
3. **共享身份带来的连坐效应**：使用低价复用身份意味着与陌生买家共享同一后台身份标签。一旦同批关联账号中存在批量自动化滥用、脏节点高频请求或其他违规行为，平台沿关联图谱进行批量处置时，正常使用的账号同样可能被波及。

需要保持边界意识的是，Anthropic 并未对外公开其风控规则的精确触发阈值、各类信号的权重分配，也没有公布不同 KYC 通道的实际封号率统计。因此，本文可以确认的是“Persona 的后处理信号与 KCB 明文返回字段在技术上完全具备支撑事后风控清算的能力”，而具体账号在通过后多快触发限制，则会因代理质量、支付方式、身份复用程度与日常使用行为的差异而有所不同。

## 结语

把整条技术与合规脉络拼合起来可以看到，Claude 韩国 KYC 通道的特殊性，并非平台有意放宽标准，而是韩国 PIPA 隐私法对 RRN 的严格禁令、Persona 对不同国家合规路径的工程折中，以及韩国运营商实名体系三者叠加的结果。

对于关注跨国 SaaS 合规与风控架构的读者而言，这个案例也提供了一个直观样本：现代身份验证早已不是单一的“上传证件并等待绿勾”，而是**合规核验层、异步遥测信号层与平台全局图谱风控层**的协同运作。前端流程因当地法规而简化，并不意味着后端风控同步放宽；相反，当验证前端缺少生物识别或唯一防重哈希时，平台往往会更加依赖后处理的网络、设备与关联图谱信号来进行事后治理。

---

### 参考资料

1. Anthropic, [Supported Regions Policy](https://www.anthropic.com/supported-countries)
2. Claude Help Center, [Identity verification on Claude](https://support.claude.com/en/articles/14328960-identity-verification-on-claude)（2026-08-12）
3. Claude 帮助中心，[验证您的电话号码](https://support.claude.com/zh-CN/articles/8287232-%E9%AA%8C%E8%AF%81%E6%82%A8%E7%9A%84%E7%94%B5%E8%AF%9D%E5%8F%B7%E7%A0%81)
4. Persona Help Center, [Aadhaar auto-redaction policy (February 2026)](https://help.withpersona.com/articles/6BVMG3mwKDLzwDwks4Kg5x/)
5. Persona Help Center, [Making Digital IDs and Selfie work](https://help.withpersona.com/articles/6nDg4pW8yK2sR9cV5tH1mQ/)
6. Persona Help Center, [South Korea PIPA Compliance (August 2026)](https://help.withpersona.com/articles/vPDzbKuSMYu3xyG8Ky9Stx/)
7. Persona Help Center, [Setting up Korea Digital ID verification](https://help.withpersona.com/articles/1ZMj0uplMIASkE8qUm0qox/)（更新于 2026-09-30）
8. Persona Help Center, [Signals Overview](https://help.withpersona.com/articles/3aYYkI9NMDsyVqx5V3IT3G/)
9. Persona Help Center, [Fraud Best Practices for KYC Verifications](https://help.withpersona.com/articles/5CB08CPfpTv9ogZCbfmS0D/)
10. Persona Developer Docs, [Inquiry Signals](https://docs.withpersona.com/inquiry-signals)
11. Korea Legislation Research Institute (KLRI), [Personal Information Protection Act (PIPA) & Enforcement Decree](https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=66066&key=4&type=part)
12. Korea Credit Bureau (KCB) / OK-NAME Official Portals: [koreacb.com](https://www.koreacb.com/) · [ok-name.co.kr](https://www.ok-name.co.kr/)
