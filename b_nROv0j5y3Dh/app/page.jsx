import Navbar from '@/components/Navbar';
import Converter from '@/components/Converter';

export const metadata = {
  title: 'Unit Converter - Convert Any Measurement',
  description: 'A simple and powerful unit converter supporting length, weight, volume, temperature, and more.',
  keywords: 'unit converter, converter, length, weight, volume, temperature',
};

export default function Home() {
  return (
    <>
      <Navbar />
      <Converter />
    </>
  );
}
