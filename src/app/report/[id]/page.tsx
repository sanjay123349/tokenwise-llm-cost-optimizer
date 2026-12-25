import { notFound } from 'next/navigation';

type ReportLine = {
  id: string;
  label: string;
  modelId: string;
  requests: number;
};

type PublicReport = {
  result?: {
    current?: number;
    optimized?: number;
    annualSavings?: number;
  };
  lines?: ReportLine[];
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return {
    title: 'Tokenwise LLM cost report',
    description: 'A shareable LLM workload optimization estimate.',
    openGraph: {
      title: 'Tokenwise LLM cost report',
      description: 'A shareable LLM workload optimization estimate.',
      images: [`/report/${id}/opengraph-image`],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Tokenwise LLM cost report',
      description: 'A shareable LLM workload optimization estimate.',
    },
  };
}

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    notFound();
  }

  const { createClient } = await import('@supabase/supabase-js');

  const db = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const { data } = await db
    .from('leads')
    .select('public_report')
    .eq('id', id)
    .maybeSingle();

  if (!data?.public_report) notFound();

  const r = data.public_report as PublicReport;

  return (
    <main
      style={{
        maxWidth: 900,
        margin: '60px auto',
        padding: 24,
        fontFamily: 'Arial',
      }}
    >
      <p style={{ color: '#087e68', fontWeight: 700 }}>
        TOKENWISE · PUBLIC REPORT
      </p>

      <h1>LLM cost optimization report</h1>

      <p>
        Current monthly spend:{' '}
        <b>${Number(r.result?.current || 0).toFixed(2)}</b>
      </p>

      <p>
        Optimised monthly spend:{' '}
        <b>${Number(r.result?.optimized || 0).toFixed(2)}</b>
      </p>

      <h2>
        Potential annual savings: $
        {Number(r.result?.annualSavings || 0).toFixed(2)}
      </h2>

      {(r.lines || []).map((l) => (
        <section
          key={l.id}
          style={{ padding: '16px 0', borderTop: '1px solid #ddd' }}
        >
          <b>{l.label}</b>
          <p>
            {l.modelId} · {l.requests} requests/month
          </p>
        </section>
      ))}
    </main>
  );
}