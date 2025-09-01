import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mail, MessageSquare, MapPin, Users, Shield, Play, Newspaper, Image, HelpCircle, ExternalLink } from "lucide-react";

// --- Smooth scroll helper ---
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// --- Simple fake data ---
const news = [
  { title: "新シーズン開幕：新ジョブと経済調整", date: "2025-09-01", excerpt: "警察・救急の職務拡張、違法取引の追跡AIが導入されます。" },
  { title: "コミュニティガイドライン改定", date: "2025-08-20", excerpt: "メタゲーム・パワープレイの定義を明確化。初犯のペナルティ運用を緩和。" },
  { title: "イベント：市民感謝祭", date: "2025-08-10", excerpt: "カーミート、屋台、ロト抽選などサーバー横断イベントを開催。" },
];

const faqs = [
  { q: "参加に必要なものは？", a: "PC版 GTA V と FiveM、Discord アカウントが必要です。推奨スペックも確認してください。" },
  { q: "ホワイトリストはある？", a: "初回は申請制（簡易フォーム＋ボイス面談）です。治安職は追加審査があります。" },
  { q: "課金は必須？", a: "不要です。サーバー維持のための任意支援（Patreon/Booth）があります。ゲーム内優位性は与えません。" },
];

const jobs = [
  { icon: <Shield className="h-6 w-6" />, title: "警察 / EMS", blurb: "市の安全を守る職務。無線運用と報告がカギ。" },
  { icon: <Users className="h-6 w-6" />, title: "市役所 / 司法", blurb: "法律、許認可、経済を司るホワイトカラー。" },
  { icon: <Play className="h-6 w-6" />, title: "フリーランス", blurb: "タクシー、整備、配達、採掘…自分の物語を作ろう。" },
];

export default function AZUAStyleLanding() {
  const [email, setEmail] = useState("");

  // Sticky shadow on scroll
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Nav */}
      <header className={`sticky top-0 z-50 bg-white/80 backdrop-blur ${scrolled ? "shadow" : ""}`}>
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-slate-900" />
            <span className="font-semibold tracking-wide">AZUA City RP</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <button onClick={() => scrollToId("about")} className="hover:opacity-80">About</button>
            <button onClick={() => scrollToId("rules")} className="hover:opacity-80">Rules</button>
            <button onClick={() => scrollToId("howto")} className="hover:opacity-80">Join</button>
            <button onClick={() => scrollToId("news")} className="hover:opacity-80">News</button>
            <button onClick={() => scrollToId("gallery")} className="hover:opacity-80">Gallery</button>
            <button onClick={() => scrollToId("faq")} className="hover:opacity-80">FAQ</button>
            <button onClick={() => scrollToId("contact")} className="hover:opacity-80">Contact</button>
          </nav>
          <div className="flex items-center gap-2">
            <Button onClick={() => scrollToId("howto")} className="rounded-2xl">参加する</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,#e2e8f0_0%,transparent_60%)]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-20">
          <motion.h1 initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-4xl md:text-6xl font-extrabold tracking-tight">
            もう一つの人生を、ここから。
          </motion.h1>
          <p className="mt-4 max-w-2xl text-slate-600">
            FiveM ベースの役割ロールプレイサーバー。経済、治安、司法、すべてがプレイヤーで動く都市シミュレーション。
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Button size="lg" onClick={() => scrollToId("howto")}>今すぐ参加手順を見る</Button>
            <Button size="lg" variant="outline" onClick={() => scrollToId("rules")}>
              サーバールール
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {jobs.map((j, i) => (
              <Card key={i} className="rounded-2xl">
                <CardHeader className="flex flex-row items-center gap-3">
                  {j.icon}
                  <CardTitle className="text-lg">{j.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 text-sm text-slate-600">{j.blurb}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">都市のコンセプト</h2>
            <p className="mt-4 text-slate-600">
              RP の軸は「合理性・整合性・尊重」。現実的な法と経済が循環し、各省庁・企業・ギャング・住民が相互作用します。独自スクリプトにより、職務のゲームプレイと物語体験の両立を目指します。
            </p>
            <ul className="mt-4 list-disc pl-6 text-slate-600 space-y-1">
              <li>経済：動的物価、税、給与、インフレ抑制</li>
              <li>治安：無線コード、証拠管理、容疑と量刑</li>
              <li>医療：傷病ランク、トリアージ、搬送プロトコル</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-slate-100 aspect-video flex items-center justify-center">
            <MapPin className="h-10 w-10" />
          </div>
        </div>
      </section>

      {/* Rules */}
      <section id="rules" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">サーバールール（抜粋）</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {["メタゲーム禁止（IC/OOCの分離）","RDM/VDM禁止（合理的な動機）","パワープレイの禁止（相手の選択肢を奪わない）"].map((t,i)=> (
              <Card key={i} className="rounded-2xl">
                <CardHeader><CardTitle className="text-lg">{t}</CardTitle></CardHeader>
                <CardContent className="text-sm text-slate-600">詳細は完全版ルールで確認。違反は状況に応じて警告～一時BAN。</CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-4">
            <Button variant="outline" onClick={()=>alert("完全版ルールPDFは後で差し替えてください。")}>完全版ルール（PDF）</Button>
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section id="howto" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">参加手順</h2>
        <ol className="mt-6 grid md:grid-cols-3 gap-4 list-decimal md:list-none">
          {[{title:"Discord 参加",desc:"サーバー規約に同意し、認証を完了。"},{title:"ホワイトリスト申請",desc:"簡易フォーム＋自己紹介。"},{title:"チュートリアル参加",desc:"ボイス面談と初期研修を実施。"}].map((s,i)=> (
            <li key={i} className="">
              <Card className="rounded-2xl h-full">
                <CardHeader className="flex flex-row items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white font-bold">{i+1}</span>
                  <CardTitle className="text-lg">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">{s.desc}</CardContent>
              </Card>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button><ExternalLink className="mr-2 h-4 w-4"/>Discordに参加</Button>
          <Button variant="outline"><ExternalLink className="mr-2 h-4 w-4"/>FiveM をセットアップ</Button>
        </div>
      </section>

      {/* News */}
      <section id="news" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-bold">ニュース / アップデート</h2>
            <Button variant="outline">すべて見る</Button>
          </div>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {news.map((n,i)=> (
              <Card key={i} className="rounded-2xl h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{n.title}</CardTitle>
                  <p className="text-xs text-slate-500">{n.date}</p>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">{n.excerpt}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">ギャラリー</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[...Array(8)].map((_,i)=> (
            <div key={i} className="aspect-video rounded-2xl bg-slate-200 flex items-center justify-center">
              <Image className="h-6 w-6"/>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">FAQ</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {faqs.map((f,i)=> (
              <Card key={i} className="rounded-2xl">
                <CardHeader className="flex flex-row items-center gap-3">
                  <HelpCircle className="h-6 w-6"/>
                  <CardTitle className="text-lg">{f.q}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">{f.a}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">お問い合わせ</h2>
            <p className="mt-3 text-slate-600">運営チームへの連絡 / コラボ / 取材のご相談はこちら。</p>
            <div className="mt-6 flex gap-2">
              <Input placeholder="メールアドレス" value={email} onChange={(e)=> setEmail(e.target.value)} className="rounded-2xl"/>
              <Button className="rounded-2xl" onClick={()=> alert(`仮: ${email} で登録しました（送信処理を実装してね）`)}>
                <Mail className="mr-2 h-4 w-4"/>送信
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-600">
              <MessageSquare className="h-4 w-4"/> Discord, X(Twitter), YouTube も運用中
            </div>
          </div>
          <div className="rounded-2xl bg-slate-100 aspect-video flex items-center justify-center">
            <Users className="h-10 w-10" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-slate-600 grid md:grid-cols-3 gap-6">
          <div>
            <div className="font-semibold">AZUA City RP</div>
            <p className="mt-2">© {new Date().getFullYear()} AZUA Team. All rights reserved.</p>
          </div>
          <div>
            <div className="font-semibold">ポリシー</div>
            <ul className="mt-2 space-y-1">
              <li><a href="#" className="hover:underline">利用規約</a></li>
              <li><a href="#" className="hover:underline">プライバシー</a></li>
              <li><a href="#" className="hover:underline">ガイドライン</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">リンク</div>
            <ul className="mt-2 space-y-1">
              <li><a href="#" className="hover:underline">Discord</a></li>
              <li><a href="#" className="hover:underline">FiveM</a></li>
              <li><a href="#" className="hover:underline">YouTube</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
