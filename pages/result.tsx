
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import ScriptDisplay from '../components/ScriptDisplay';
import { supabase } from '../lib/supabase';

export default function Result() {
  const router = useRouter();
  const { id } = router.query;
  const [script, setScript] = useState('');
  const [status, setStatus] = useState('pending');

  useEffect(() => {
    if (!id) return;

    const interval = setInterval(async () => {
      const { data, error } = await supabase
        .from('scripts') // 👈 your Supabase table name
        .select('status, script')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Supabase error:', error);
        clearInterval(interval);
        setStatus('error');
      }

      if (data?.status === 'completed') {
        setScript(data.script);
        setStatus('completed');
        clearInterval(interval);
      }
    }, 3000); // ⏱ poll every 3 seconds

    return () => clearInterval(interval);
  }, [id]);

  return (
    <main className="p-4 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Script Status: {status}</h1>
      <ScriptDisplay script={script} />
    </main>
  );
}
