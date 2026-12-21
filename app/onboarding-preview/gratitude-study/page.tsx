import { notFound } from 'next/navigation';
import { GratitudeSurface } from '../../os/reflect-gratitude';
import '../../os/os-app.css';
import '../../os/content-glass.css';
export default function GratitudeStudyPage() {
  if(process.env.NODE_ENV!=='development')notFound();
  return <main className="circle-os gratitude-study"><GratitudeSurface/></main>;
}
