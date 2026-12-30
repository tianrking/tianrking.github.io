import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './hire.module.css';

const COPY = {
  en: {
    pageTitle: 'Hire Tianrui Wang — Shenzhen Hardware Partner & Embedded Firmware Retainer',
    pageDesc:
      'Fractional embedded firmware engineer (Zephyr, ESP32, Rust, CAN, BLE OTA) and boots-on-the-ground Shenzhen hardware QA partner for US & EU robotics and hardware startups.',
    avail: 'Available: 15–25 hrs/wk Retainer',
    meta1: 'Shenzhen (UTC+8) · EU/US Overlap',
    meta2: 'Deel / Upwork Direct / Milestone Invoice',
    title: 'Direct OEM Sourcing, On-Site Checks, Tech Verification & Embedded Firmware — from Shenzhen',
    lead: 'Not a mold/mechanical prototyping shop. I act as your technical eyes and ears in Shenzhen — finding real upstream OEMs (no Alibaba middlemen), inspecting suppliers/markets/trade shows on your behalf with raw proof video, running bench technical verification, and writing the embedded firmware (Zephyr / ESP32 / Rust / CAN / BLE OTA) to integrate it cleanly.',
    ctaTrial: 'Book a $500 1-Week Paid Task →',
    ctaPdf: 'Download 1-Page Retainer Brief (PDF)',
    ctaResume: 'EU Embedded Resume (PDF)',
    pkgHeading: '3 Productized Packages (Honest Scope)',
    pkgSub: 'Focused on OEM sourcing, on-site checks, bench tech verification & firmware — not mechanical/mold prototyping.',
    packages: [
      {
        featured: true,
        tag: 'Most Popular · Monthly Retainer',
        title: '1. OEM Sourcing, On-Site Checks & Tech Verification',
        price: '$1,500 – $2,800',
        unit: '/ month (10–18 hrs/wk)',
        bullets: [
          'Find real upstream OEMs for MCUs, motors, sensors, BLE/Cat.1 modules & optics (100% transparent direct quotes)',
          'Be your eyes on the ground in Shenzhen: visit Huaqiangbei, suppliers, or trade shows on your behalf with raw, unedited proof videos',
          'Bench technical verification: power-on sample tests, datasheet-vs-reality checks, SKU/encoder/firmware revs & DOA screening',
          'Weekly concise English findings, spec comparisons & red-flag checklist',
        ],
        fit: 'Best for: Overseas teams buying hardware/modules from China who want an engineer verifying vendors before wiring money.',
      },
      {
        featured: false,
        tag: 'Fractional Engineering · Monthly',
        title: '2. Embedded Firmware & Hardware Integration',
        price: '$2,400 – $4,000',
        unit: '/ month (15–25 hrs/wk)',
        bullets: [
          'Zephyr RTOS, FreeRTOS, ESP32-S3 & GD32 firmware (BLE Audio/OTA, Cat.1 weak-network resume upload)',
          'Rust / C++ / Python / ROS2 CAN actuator drivers (Damiao, RobStride, MyActuator, Feetech, Dynamixel)',
          'Reproducible bench test rigs, HIL serial automation & datasheet-vs-silicon debugging',
          'Clean English SDK docs & reproducible examples',
        ],
        fit: 'Best for: Robotics & Edge-AI startups needing senior firmware/Rust capacity without a $150k hire.',
      },
      {
        featured: false,
        tag: 'Fixed-Scope Sprint · 3–10 Days',
        title: '3. Single-Vendor Audit, PoC Test or Bug Hunt',
        price: '$500 – $1,800',
        unit: '/ fixed milestone',
        bullets: [
          'OEM lookup + on-site check: verify 1–3 Chinese vendors with raw video proof & direct FAE/factory contacts',
          'Technical validation PoC: verify whether a Chinese chip, motor, or module actually meets latency, power, BLE or CAN specs',
          'Targeted bug hunt (BLE/OTA/CAN issues) or native Swift 6 iOS BLE test/companion app',
          'Full raw test logs, unedited videos & source handover',
        ],
        fit: 'Best for: De-risking one vendor decision or validating one component before going monthly.',
      },
    ],
    trialTitle: 'Start Low-Risk: $500 1-Week Paid Task',
    trialBody:
      'Send me 1 Chinese vendor/OEM to track down and verify on your behalf, 1 sample/motor batch to bench-test, or 1 stuck Zephyr/ESP32/CAN bug. You get raw proof videos, test logs, or working code in 5 business days — zero ongoing commitment if not a fit.',
    trialBtn: 'Email to Scope Your Trial',
    proofHeading: 'Verifiable Engineering Proof',
    proofSub: 'Real mass-production firmware, open-source robotics cores, and upstream C++/Rust fixes.',
    proofLeftTitle: 'Production Hardware & Robotics Track Record',
    proofLeft: [
      'ATS3085S AI Voice Wearable (Zephyr RTOS): Offline recording, press-to-talk AI voice streaming, BT SCO/CVSD resampling, Cat.1 chunked resume upload, BLE OTA; traced false shutdowns to a missing external pull-up via schematics & GPIO registers.',
      'Mowrator Robotic Lawn Mower (GD32): Mass-production export firmware covering blade motor control, operating-state detection, grass-full sensing, BMS comms & outdoor fault recovery.',
      'Ex-Seeed Studio Robotics AE (2022–2026): Cross-platform CAN motor control frameworks, Jetson-PX4 & LeRobot reference stacks, and frontline English developer support.',
    ],
    proofRightTitle: 'Open-Source Systems & Upstream PRs',
    proofRight: [
      'MotorBridge (Rust): Unified CAN actuator core covering 5 motor protocols + smart servos with write-readback verification and C ABI / C++ / Python / ROS2 / ESP32 bindings.',
      'Curated Upstream C++/Rust Fixes: Merged fixes in Marlin (stepper current unsigned underflow), COLMAP, PCL, Betaflight, LVGL, OpenSCAD, and OpenFang (Rust MQTT adapter).',
      'Companion Apps & Bench Tools: Multiple shipped Swift 6 App Store apps (BLE/WireGuard/StoreKit 2), SerialHub (multi-consumer UART bridge), TwinDeck (3D BLE/robot console) & SonicRadar acoustic DSP.',
    ],
    slaHeading: 'Async Workflow, Contracting & Conflict-Free Policy',
    sla: [
      {
        k: 'Daily Async Updates + Weekly Bench Video',
        v: 'Concise written progress in Slack/Linear/GitHub every workday, plus a 3-minute Loom hardware bench demo every week. Every blocker comes with logs and 2 proposed solutions.',
      },
      {
        k: 'Dedicated EU & US Overlap Windows',
        v: 'Based in Shenzhen (UTC+8). Live scoping & review calls available 08:00–12:00 CET (Europe morning) or 17:00–20:00 PT (US West late afternoon).',
      },
      {
        k: 'Frictionless USD / EUR Contracting',
        v: 'Hire via Deel (Contractor), Upwork Direct Contract (escrow + compliant invoice), or milestone Payoneer/wire transfer. Standard mutual NDA and 100% IP assignment.',
      },
      {
        k: 'Strictly Independent & Conflict-Free',
        v: 'I operate independently and strictly avoid commercial overlap with former employer (Seeed Studio) clients or official kit partners. All supplier quotes stay 100% transparent.',
      },
    ],
  },
  zh: {
    pageTitle: '合作与雇佣王天睿 — 深圳硬件合伙人 & 嵌入式固件长期远程顾问',
    pageDesc:
      '面向欧美机器人、AI 穿戴与众筹硬件团队的深圳驻地技术合伙人及嵌入式固件（Zephyr/ESP32/Rust/CAN/BLE OTA）长期远程顾问。',
    avail: '当前可接：每周 15–25 小时长期 Retainer',
    meta1: '常驻深圳 (UTC+8) · 覆盖欧美重叠时段',
    meta2: '支持 Deel / Upwork Direct / 里程碑结算',
    title: '找原厂 · 代替看 · 技术验证 · 嵌入式开发（深圳驻地技术代表）',
    lead: '不接不擅长的模具结构/整厂打样量产管理，只做 4 件真正硬核擅长的事：帮欧美团队跳过贸易商直挖原厂、代替跑深圳市场/供应商/展会拍未剪辑实拍视频、上电实测验证参数/固件/协议真伪，以及直接写底层嵌入式固件跑通集成。',
    ctaTrial: '发起 $500 单次验证任务 →',
    ctaPdf: '下载 1 页顾问服务书 (PDF)',
    ctaResume: '欧盟嵌入式简历 (PDF)',
    pkgHeading: '3 套诚实聚焦的顾问与单次验证服务包',
    pkgSub: '只卖真本事：原厂寻源、现场代看、上电技术验证、嵌入式开发（不接模具/结构打样）。',
    packages: [
      {
        featured: true,
        tag: '最受欢迎 · 按月 Retainer',
        title: '1. 找原厂 + 现场代看 + 技术验证',
        price: '$1,500 – $2,800',
        unit: '/ 月（每周 10–18 小时）',
        bullets: [
          '直挖芯片、电机、传感器、BLE/Cat.1 模组与光学器件上游原厂（绕过二道贩子，报价 100% 透明）',
          '代替跑华强北、供应商或展会现场，拍未剪辑实拍视频、核验资质与真实样品做工',
          '上电技术验证：核对规格书与实测数据、编码器/固件版本与通信协议，发货前拦截 DOA 与错版',
          '每周输出简洁英文核验结论、参数对比与避坑清单',
        ],
        fit: '适合：向中国采购硬件/模组/电机、怕被贸易商和虚标参数坑的欧美团队。',
      },
      {
        featured: false,
        tag: '长期研发外脑 · 按月',
        title: '2. 嵌入式开发与硬件协议集成',
        price: '$2,400 – $4,000',
        unit: '/ 月（每周 15–25 小时）',
        bullets: [
          'Zephyr RTOS / FreeRTOS / ESP32-S3 / GD32 固件（BLE 音频/OTA、Cat.1 弱网分片续传）',
          'Rust / C++ / Python / ROS2 CAN 执行器驱动（达妙、灵足、脉塔、高擎、飞特、Dynamixel）',
          '可复现的实板串口 HIL 测试与芯片实测排障',
          '面向海外开发者的英文 SDK 示例与排错文档',
        ],
        fit: '适合：需要资深固件/Rust 战力但暂不招高薪全职的海外团队。',
      },
      {
        featured: false,
        tag: '固定范围单次包 · 3–10 天',
        title: '3. 单家原厂尽调 / 样品验证 / Bug 排障',
        price: '$500 – $1,800',
        unit: '/ 固定里程碑',
        bullets: [
          '原厂寻源 + 现场代看：核验 1–3 家国内供应商真伪，提供实拍视频与原厂直连方式',
          '技术可行性 PoC：实板测清国产芯片/电机/模组是否真达标延迟、功耗、BLE 或 CAN 指标',
          '专项攻关 BLE/OTA/CAN 顽固 Bug，或交付 Swift 6 iOS BLE 验证小工具',
          '完整实测日志、原始视频与源码移交',
        ],
        fit: '适合：先花小钱把一家供应商或一颗芯片测明白，再决定是否按月长期合作。',
      },
    ],
    trialTitle: '零风险起步：$500 单次验证任务',
    trialBody:
      '发我 1 家待核验的中国供应商/原厂、1 批待上电实测的样品/电机，或 1 个卡住的 Zephyr/ESP32/CAN Bug。5 个工作日内交付原始实拍视频、实测日志或可运行代码。',
    trialBtn: '发邮件确认试用范围',
    proofHeading: '可公开核验的工程战绩',
    proofSub: '真实量产固件、开源机器人执行器框架与上游核心 C++/Rust 合并修复。',
    proofLeftTitle: '量产硬件与机器人实战经历',
    proofLeft: [
      'ATS3085S AI 语音穿戴固件（Zephyr RTOS）：离线录音、按键对讲 AI 问答、蓝牙 SCO/CVSD 重采样、Cat.1 弱网分片续传与 BLE OTA；通过原理图与 GPIO 寄存器查出缺失外部上拉导致的误关机根因。',
      'Mowrator 出口智能割草机（GD32）：量产刀盘电机控制、状态识别、草满检测、BMS 电池通信及户外故障恢复机制。',
      '前 Seeed Studio 机器人应用工程师（2022–2026）：跨平台 CAN 电机控制框架、Jetson-PX4 / LeRobot 参考工程与一线海外英文技术支持。',
    ],
    proofRightTitle: '开源系统架构与上游合并修复',
    proofRight: [
      'MotorBridge（Rust）：统一 5 家主流 CAN 执行器协议与智能舵机，带参数写入回读校验及 C ABI / C++ / Python / ROS2 / ESP32 绑定。',
      '精选上游 C++/Rust 修复：Marlin（步进降流无符号下溢）、COLMAP、PCL、Betaflight、LVGL、OpenSCAD 与 OpenFang（Rust MQTT 通道）。',
      '伴侣 App 与硬件测试工具：多款上架 App Store 的 Swift 6 原生应用、SerialHub（多消费者串口桥）、TwinDeck（3D 机器人/BLE 调试台）与 SonicRadar 超声波 DSP 实验。',
    ],
    slaHeading: '异步协作规范、合规结算与利益冲突声明',
    sla: [
      {
        k: '每日异步简报 + 每周实板视频',
        v: '每个工作日于 Slack/Linear/GitHub 同步简洁进展，每周附 3 分钟 Loom 实板演示视频；遇阻塞必带日志与 2 个备选方案。',
      },
      {
        k: '固定欧美重叠沟通窗口',
        v: '常驻深圳（UTC+8），预留欧洲上午（08:00–12:00 CET）与美西傍晚（17:00–20:00 PT）实时会议时段。',
      },
      {
        k: '合规美金/欧元结算',
        v: '支持 Deel（Contractor）、Upwork Direct Contract（托管与合规发票）或里程碑付款，签署标准 NDA 与 100% IP 归属协议。',
      },
      {
        k: '严格独立、零利益冲突',
        v: '完全独立执业，严格避开前雇主（Seeed Studio）客户与官方合作生态；所有供应商报价与工厂联系方式 100% 向甲方公开。',
      },
    ],
  },
};

export default function HirePage() {
  const [lang, setLang] = useState('en');
  const t = COPY[lang];

  return (
    <Layout title={t.pageTitle} description={t.pageDesc}>
      <main className={styles.pageWrap}>
        <div className={styles.langToggle} role="group" aria-label="Language switch">
          <button
            type="button"
            className={`${styles.langBtn} ${lang === 'en' ? styles.langBtnActive : ''}`}
            onClick={() => setLang('en')}>
            English
          </button>
          <button
            type="button"
            className={`${styles.langBtn} ${lang === 'zh' ? styles.langBtnActive : ''}`}
            onClick={() => setLang('zh')}>
            中文
          </button>
        </div>

        <section className={styles.hero}>
          <div className={styles.eyebrowRow}>
            <span className={styles.badgeAvailable}>● {t.avail}</span>
            <span className={styles.badgeMeta}>{t.meta1}</span>
            <span className={styles.badgeMeta}>{t.meta2}</span>
          </div>
          <Heading as="h1" className={styles.heroTitle}>
            {t.title}
          </Heading>
          <p className={styles.heroLead}>{t.lead}</p>
          <div className={styles.ctaRow}>
            <a
              className={styles.btnPrimary}
              href="mailto:tian.r.king@gmail.com?subject=1-Week%20Trial%20%2F%20Retainer%20Inquiry">
              {t.ctaTrial}
            </a>
            <a
              className={styles.btnSecondary}
              href={
                lang === 'en'
                  ? '/hire/Tianrui_Wang_Remote_Retainer_OnePager_EN.pdf'
                  : '/hire/王天睿_长期远程硬件与嵌入式顾问_OnePager_CN.pdf'
              }
              target="_blank"
              rel="noreferrer">
              {t.ctaPdf} ↗
            </a>
            <a
              className={styles.btnSecondary}
              href="/hire/Tianrui_Wang_EU_Embedded_Robotics_Engineer_2027.pdf"
              target="_blank"
              rel="noreferrer">
              {t.ctaResume} ↗
            </a>
            <a
              className={styles.btnSecondary}
              href="https://github.com/tianrking"
              target="_blank"
              rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Heading as="h2">{t.pkgHeading}</Heading>
            <p>{t.pkgSub}</p>
          </div>
          <div className={styles.pkgGrid}>
            {t.packages.map((pkg) => (
              <article
                key={pkg.title}
                className={`${styles.pkgCard} ${pkg.featured ? styles.pkgFeatured : ''}`}>
                <div>
                  <div className={styles.pkgTag}>{pkg.tag}</div>
                  <Heading as="h3" className={styles.pkgTitle}>
                    {pkg.title}
                  </Heading>
                  <div className={styles.pkgPrice}>
                    {pkg.price} <span>{pkg.unit}</span>
                  </div>
                  <ul className={styles.pkgList}>
                    {pkg.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.pkgFit}>{pkg.fit}</div>
              </article>
            ))}
          </div>

          <div className={styles.trialCallout}>
            <div style={{maxWidth: 740}}>
              <strong>{t.trialTitle}</strong>
              <p style={{margin: '0.35rem 0 0', fontSize: '0.9rem'}}>{t.trialBody}</p>
            </div>
            <a
              className={styles.btnPrimary}
              href="mailto:tian.r.king@gmail.com?subject=Scoping%20a%20%24500%201-Week%20Hardware%2FFirmware%20Trial">
              {t.trialBtn}
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Heading as="h2">{t.proofHeading}</Heading>
            <p>{t.proofSub}</p>
          </div>
          <div className={styles.twoCol}>
            <div className={styles.infoCard}>
              <Heading as="h3">{t.proofLeftTitle}</Heading>
              <ul>
                {t.proofLeft.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.infoCard}>
              <Heading as="h3">{t.proofRightTitle}</Heading>
              <ul>
                {t.proofRight.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Heading as="h2">{t.slaHeading}</Heading>
          </div>
          <div className={styles.slaGrid}>
            {t.sla.map((item) => (
              <div key={item.k} className={styles.slaItem}>
                <strong>{item.k}</strong>
                <p>{item.v}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
