// pages/index.tsx
import { useState } from 'react';
import Head from 'next/head';
import { CUTS, type Protein } from '@/lib/pasteurization-data';
import { getPasteurizationTimes } from '@/lib/calculator';
import { ProteinSelector } from '@/components/ProteinSelector';
import { CutSelector } from '@/components/CutSelector';
import { ThicknessInput } from '@/components/ThicknessInput';
import { TimeTable } from '@/components/TimeTable';
import styles from '@/styles/Home.module.css';

export default function Home() {
  const [protein, setProtein] = useState<Protein>('beef');
  const [cut, setCut] = useState<string>(CUTS.beef[0]!);
  const [thickness, setThickness] = useState<number>(1.5);

  function handleProteinChange(p: Protein) {
    setProtein(p);
    setCut(CUTS[p][0]!);
  }

  const rows = getPasteurizationTimes(protein, cut, thickness);

  return (
    <>
      <Head>
        <title>Sous Vide Pasteurization Helper</title>
        <meta name="description" content="How long to pasteurize meat sous vide at any temperature" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className={styles.container}>
        <h1 className={styles.pageTitle}>Sous Vide Pasteurization Helper</h1>
        <p className={styles.subtitle}>Whole muscle cuts only</p>

        <div className={styles.section}>
          <span className={styles.sectionLabel}>Protein</span>
          <ProteinSelector value={protein} onChange={handleProteinChange} />
        </div>

        <div className={styles.section}>
          <CutSelector protein={protein} value={cut} onChange={setCut} />
        </div>

        <div className={styles.section}>
          <ThicknessInput value={thickness} onChange={setThickness} />
        </div>

        <div className={styles.section}>
          <TimeTable rows={rows} />
          <p className={styles.sourceNote}>
            <strong>⚠ Times include come-up time from refrigerator (40°F).</strong>{' '}
            Source: Baldwin, D.E. (2008). <em>A Practical Guide to Sous Vide Cooking.</em>
          </p>
        </div>
      </main>
    </>
  );
}
