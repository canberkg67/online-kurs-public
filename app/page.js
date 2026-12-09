import { BookOpen, GraduationCap, Layers3, Workflow } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const highlights = [
  {
    title: "Nedir?",
    description:
      "Proje,bir okul projesi olarak tasarlanmıştır.Online bir İngilizce kursunın hazırlanması temel alınarak eğitmen tarafından derslerin paylaşılması, kursiyerlerin de bunlara erişebilmesi ve kendi aralarında mesajlaşabilmeleri amacını taşımaktadır.",
    icon: BookOpen,
    borderAccent: "border-t-sky-500",
    iconAccent: "text-sky-600",
  },
  {
    title: "Nasıl Çalışır?",
    description:
      "Kullanıcılar kayıt olup giriş yapar. Admin ve normal kullanıcı rolleri bulunur. Her kullanıcının kendi profili vardır; admin kendi paneline, normal kullanıcılar ise profillerine yönlendirilir.",
    icon: Workflow,
    borderAccent: "border-t-violet-500",
    iconAccent: "text-violet-600",
  },
  {
    title: "Kullanılan Teknolojiler",
    description:
      "NextJS, ShadCN, Prisma, SQLite ve Auth.js Credentials Provider kullanılarak geliştirilmiştir.",
    icon: Layers3,
    borderAccent: "border-t-emerald-500",
    iconAccent: "text-emerald-600",
  },
  {
    title: "Kodlarken Öğrenilenler",
    description:
      "Kimlik doğrulama, rol tabanlı erişim ve dinamik içerik konularına odaklanılmıştır. Normal kullanıcılar admin rotalarına erişememesi ve yalnızca adminlere özel işlevlerin olması sağlanmıştır.",
    icon: GraduationCap,
    borderAccent: "border-t-amber-500",
    iconAccent: "text-amber-600",
  },
];

export default function Home() {
  return (
    <section className="mx-auto mt-8 max-w-5xl space-y-8 py-8 sm:mt-12">
      <div className="mx-auto max-w-2xl space-y-3 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Platformu keşfedin
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          İngilizce Kursuna Hoş Geldiniz!
        </h1>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {highlights.map(({ title, description, icon: Icon, borderAccent, iconAccent }) => (
          <Card
            key={title}
            className={`h-full border-t-4 ${borderAccent} shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`}
          >
            <CardHeader className="flex flex-row items-center gap-3">
              <span
                className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted ${iconAccent}`}
                aria-hidden="true"
              >
                <Icon className="size-5" />
              </span>
              <CardTitle className="text-xl">{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-7 text-muted-foreground">{description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
