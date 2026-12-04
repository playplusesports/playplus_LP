// 料金表。Web制作は 2026-12-04 改定（税込表示）。それ以外は旧サイトの各ページの表記を引き継いでいる。
export type Plan = {
  name: string
  price: string
  unit: string
  initialFee: string
  contract: string
  features: readonly string[]
  isRecommended: boolean
}

export type PricedOption = {
  name: string
  price: string
  description: string
}

// 2026-12-04 改定。表示は税込が主、税別は添え書き。保守期間中の独自ドメイン・サーバー費用は料金に含む。
const SUBSCRIPTION_TERMS = { initialFee: "初期費用 0円", contract: "最低契約期間 12ヶ月" } as const

export const WEB_SUBSCRIPTION_PLANS: readonly Plan[] = [
  { name: "ベーシック", price: "¥9,680", unit: "／月（税込）", ...SUBSCRIPTION_TERMS, features: ["1ページのサイト", "税別 ¥8,800／月", "全プラン共通の内容つき"], isRecommended: false },
  { name: "スタンダード", price: "¥14,300", unit: "／月（税込）", ...SUBSCRIPTION_TERMS, features: ["2〜7ページのサイト", "税別 ¥13,000／月", "全プラン共通の内容つき"], isRecommended: true },
  { name: "マックス", price: "¥21,780", unit: "／月（税込）", ...SUBSCRIPTION_TERMS, features: ["8〜12ページのサイト", "税別 ¥19,800／月", "全プラン共通の内容つき"], isRecommended: false },
]

// 買い切り。個人はスタンダード、法人はマックスと同じ内容で作る
export const WEB_PERSONAL_OWNED_PLANS: readonly Plan[] = [
  {
    name: "一括プラン",
    price: "¥286,000",
    unit: "（一括・税込）",
    initialFee: "買い切り・サイトはお客様のものに",
    contract: "公開から1年間の保守が無料",
    features: ["スタンダード（2〜7ページ）と同じ内容", "税別 ¥260,000", "2年目以降の保守 ¥6,600／月（税込）"],
    isRecommended: true,
  },
  {
    name: "分割プラン",
    price: "¥15,400",
    unit: "／月 × 24回（税込）",
    initialFee: "買い切り・完済後サイトはお客様のものに",
    contract: "総額 ¥369,600（税込）・お支払い期間中は保守つき",
    features: ["一括プランと同じ内容", "税別 ¥14,000 × 24回", "完済後の保守 ¥8,800／月（税込）"],
    isRecommended: false,
  },
]

export const WEB_ONE_TIME_PLAN: Plan = {
  name: "スターターパック（買い切り）",
  price: "¥29,800",
  unit: "（一括）",
  initialFee: "縛りなし・一括払い",
  contract: "保守・更新は含まれません。ファイルの管理はお客様側となります",
  features: [
    "5ページ以内の静的サイト",
    "お問い合わせフォーム",
    "Googleマップ埋め込み",
    "修正1回無料（追加修正 1回 ¥5,000）",
    "ファイル一式を圧縮して納品",
  ],
  isRecommended: false,
}

export const WEB_OPTIONS: readonly PricedOption[] = [
  { name: "ロゴ作成（シンプル）", price: "¥10,000", description: "テキスト＋アイコンのシンプルなロゴ。PNG・SVG納品。納期3〜5日" },
  { name: "ロゴ作成（フルオリジナル）", price: "¥39,800", description: "ヒアリング→複数案提案→修正2回込み。完全オリジナル。納期7〜10日" },
  { name: "追加ページ制作（1ページ）", price: "¥8,000", description: "制作のみ・保守別途" },
  { name: "Googleビジネスプロフィール設定", price: "¥9,800", description: "マップ掲載・写真登録・初期SEO最適化を代行" },
  { name: "Instagram初期設定＋投稿5本", price: "¥14,800", description: "プロフィール整備＋最初の投稿5本の作成・代行投稿" },
]

export const WEB_CORPORATE_PLANS: readonly Plan[] = [
  {
    name: "一括プラン",
    price: "¥385,000",
    unit: "（一括・税込）",
    initialFee: "買い切り・サイトはお客様のものに",
    contract: "公開から1年間の保守が無料",
    features: ["マックス（8〜12ページ）と同じ内容", "税別 ¥350,000", "2年目以降の保守 ¥6,600／月（税込）"],
    isRecommended: true,
  },
  {
    name: "分割プラン",
    price: "¥22,000",
    unit: "／月 × 24回（税込）",
    initialFee: "買い切り・完済後サイトはお客様のものに",
    contract: "総額 ¥528,000（税込）・お支払い期間中は保守つき",
    features: ["一括プランと同じ内容", "税別 ¥20,000 × 24回", "完済後の保守 ¥8,800／月（税込）"],
    isRecommended: false,
  },
]

export const WEB_CORPORATE_PLAN_POINTS: readonly string[] = [
  "13ページ以上のサイトや、予約・EC・会員などのシステム連携は、ヒアリングのうえ事前にお見積りをお出しします",
  "月額のサブスクプラン（ベーシック・スタンダード・マックス）も法人でご利用いただけます",
]

// 全プラン共通（スターターパックを除く）。買い切りは保守期間中に含まれる
export const WEB_INCLUDED_FEATURES: readonly string[] = [
  "オリジナルデザイン",
  "目的に合わせたページ構成・導線設計",
  "スマホ最適化",
  "文章作成サポート",
  "フォトギャラリー設置",
  "営業カレンダー設置",
  "メールフォーム設置",
  "問い合わせのメール通知",
  "Googleマップ連携",
  "SNS連携",
  "SEO内部対策",
  "独自ドメイン取得",
  "SSL対応（通信の暗号化）",
  "サーバー管理",
  "アクセス解析設置",
  "LINE・メールでのご相談",
  "更新代行（月1回まで）",
]

export const MEO_MONTHLY_PLANS: readonly Plan[] = [
  {
    name: "SEO + MEO + LLMO スターター",
    price: "¥15,000",
    unit: "／月（税別）",
    initialFee: "初期費用 ¥0",
    contract: "契約期間の縛りなし",
    features: [
      "GBP最適化（初期設定・運用）",
      "構造化データ実装（5種類）",
      "口コミ管理・返信代行",
      "月2回のGBP投稿",
      "ALT属性・メタデータ修正",
      "月次レポート",
    ],
    isRecommended: false,
  },
  {
    name: "SEO + MEO + LLMO スタンダード",
    price: "¥25,000",
    unit: "／月（税別）",
    initialFee: "初期費用 ¥0",
    contract: "契約期間の縛りなし",
    features: [
      "スターターの全機能",
      "週2回のGBP投稿",
      "NAP一貫性チェック・修正",
      "FAQコンテンツ作成",
      "サイテーション構築",
      "月次分析レポート（詳細版）",
    ],
    isRecommended: true,
  },
  {
    name: "SEO + MEO + LLMO プレミアム",
    price: "¥40,000",
    unit: "／月（税別）",
    initialFee: "初期費用 ¥0",
    contract: "契約期間の縛りなし",
    features: [
      "スタンダードの全機能",
      "写真撮影ディレクション（月1回）",
      "SNS連携コンサルティング",
      "競合分析レポート",
      "隔週のオンラインMTG",
      "優先サポート",
    ],
    isRecommended: false,
  },
]

// トップと事業一覧に出す目安の料金
export const PRICE_GUIDE: readonly { service: string; price: string; href: string }[] = [
  { service: "Web制作・保守運用（個人・個人事業主）", price: "¥9,680〜／月・買い切り¥286,000〜（税込）", href: "/services/web#personal" },
  { service: "Web制作（法人）", price: "¥9,680〜／月・買い切り¥385,000〜（税込）", href: "/services/web#corporate" },
  { service: "SEO / MEO / LLMO 対策", price: "¥15,000〜／月（税別）", href: "/services/meo" },
  { service: "アプリ開発・業務の自動化", price: "お見積り", href: "/services#app" },
  { service: "動画・コンテンツ制作", price: "お見積り", href: "/services#video" },
  { service: "イベントプロデュース", price: "¥50,000〜", href: "/services#event" },
  { service: "名刺QRの営業担当者ページ「ひと名刺」", price: "初期¥30,000＋1人¥500／月", href: "https://meishi.playplus.jp/" },
  { service: "名刺などのデザイン", price: "¥3,000〜", href: "/services#event" },
  { service: "チラシ・ポスター・バナーなどのデザイン", price: "¥5,000〜", href: "/services#event" },
  { service: "Googleビジネスプロフィール設定", price: "¥9,800", href: "/services/web#options" },
  { service: "Instagram初期設定＋投稿5本", price: "¥14,800", href: "/services/web#options" },
  { service: "ロゴ作成", price: "¥10,000〜", href: "/services/web#options" },
]
