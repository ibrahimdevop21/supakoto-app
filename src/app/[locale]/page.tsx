import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('common');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold">{t('app_name')}</h1>
      <p className="text-muted-foreground">{t('tagline')}</p>
    </main>
  );
}
