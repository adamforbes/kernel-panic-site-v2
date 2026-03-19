'use client';

import { useState } from 'react';
import { useScrollProgress } from '@/components/useScrollProgress';
import Win95Window from '@/components/Win95Window';
import PitchWindow from '@/components/windows/PitchWindow';
import LogoWindow from '@/components/windows/LogoWindow';
import GalleryWindow from '@/components/windows/GalleryWindow';
import TutorialWindow from '@/components/windows/TutorialWindow';
import NewsletterWindow from '@/components/windows/NewsletterWindow';
import BuyWindow from '@/components/windows/BuyWindow';
import CreditsWindow from '@/components/windows/CreditsWindow';
import styles from './page.module.css';

const HERO_IMAGE = 'https://res.cloudinary.com/dkcuvaird/image/upload/v1768516328/kernel-panic_mockup_b90knu.png';

const thresholds = {
  pitch: 0.10,
  logo: 0.20,
  gallery: 0.32,
  tutorial: 0.45,
  newsletter: 0.58,
  buy: 0.70,
  credits: 0.72,
};

export default function Home() {
  const progress = useScrollProgress();
  const [tutorialTitle, setTutorialTitle] = useState('setup_wizard.exe — Step 1 of 4');

  return (
    <div className={styles.scrollContainer}>
      {/* Desktop wallpaper — fixed hero */}
      <div className={styles.desktop}>
        <img
          src={HERO_IMAGE}
          alt="Kernel Panic board game box"
          className={styles.heroImage}
        />
      </div>

      {/* Window 1 — Pitch */}
      <Win95Window
        title="tagline.txt"
        visible={progress >= thresholds.pitch}
        className={styles.windowPitch}
        style={undefined}
      >
        <PitchWindow />
      </Win95Window>

      {/* Window 2 — Logo */}
      <Win95Window
        title="logo_final_final2.png"
        visible={progress >= thresholds.logo}
        className={styles.windowLogo}
      >
        <LogoWindow />
      </Win95Window>

      {/* Window 3 — Gallery */}
      <Win95Window
        title="components.png"
        visible={progress >= thresholds.gallery}
        className={styles.windowGallery}
      >
        <GalleryWindow />
      </Win95Window>

      {/* Window 4 — Tutorial */}
      <Win95Window
        title={tutorialTitle}
        visible={progress >= thresholds.tutorial}
        className={styles.windowTutorial}
      >
        <TutorialWindow onTitleUpdate={setTutorialTitle} />
      </Win95Window>

      {/* Window 5 — Newsletter */}
      <Win95Window
        title="patch_notes_signup.txt"
        visible={progress >= thresholds.newsletter}
        className={styles.windowNewsletter}
      >
        <NewsletterWindow />
      </Win95Window>

      {/* Window 6 — Buy Now */}
      <Win95Window
        title="BUY_NOW.exe"
        visible={progress >= thresholds.buy}
        className={styles.windowBuy}
      >
        <BuyWindow />
      </Win95Window>

      {/* Window 7 — Credits */}
      <Win95Window
        title="credits.txt"
        visible={progress >= thresholds.credits}
        className={styles.windowCredits}
      >
        <CreditsWindow />
      </Win95Window>
    </div>
  );
}
