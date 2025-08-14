// // pages/api/status.ts
// import type { NextApiRequest, NextApiResponse } from 'next';
// import { supabase } from '/Users/yashaggarwal/Desktop/youtube-script-generator/lib/superbase.js';

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   const { jobId } = req.query;

//   if (typeof jobId !== 'string') {
//     return res.status(400).json({ error: 'Invalid jobId' });
//   }

//   const { data, error } = await supabase
//     .from('scripts')
//     .select('script')
//     .eq('job_id', jobId)
//     .single();

//   if (error || !data) {
//     return res.status(200).json({ script: null }); // Still processing
//   }

//   return res.status(200).json({ script: data.script });
// }


// pages/api/status.ts
// import type { NextApiRequest, NextApiResponse } from 'next';
// import { supabase } from '../lib/supabase';

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   const { id } = req.query;

//   if (typeof id !== 'string') {
//     return res.status(400).json({ error: 'Invalid ID' });
//   }

//   const { data, error } = await supabase
//     .from('scripts')
//     .select('status, script')
//     .eq('id', id)
//     .single();

//   if (error) {
//     console.error('Supabase query error:', error.message);
//     return res.status(500).json({ error: 'Database error' });
//   }

//   if (!data) {
//     return res.status(200).json({ status: 'pending', script: null });
//   }

//   return res.status(200).json({ status: data.status, script: data.script });
// }
