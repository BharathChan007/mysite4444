import * as Lucide from 'lucide-react';
const keys = Object.keys(Lucide);
console.log('Socials:', keys.filter(k => k.toLowerCase().includes('social') || k.toLowerCase().includes('brand') || k.toLowerCase().includes('logo')));
console.log('Sample Icons:', keys.slice(100, 150));
