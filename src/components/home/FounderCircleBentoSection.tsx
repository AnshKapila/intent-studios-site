"use client";

import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { INTENT_CIRCLE } from "@/data/intent-circle";
import { PHOTOS } from "@/data/media";
import { SITE } from "@/data/site";
import styles from "./FounderCircleBentoSection.module.css";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const RESOURCES = [
  {
    type: "GUIDE",
    title: "Creative playbooks",
    description: "Clear breakdowns of design and product decisions.",
  },
  {
    type: "TOOLS",
    title: "Templates & systems",
    description: "Useful foundations for the next thing you make.",
  },
  {
    type: "WORKFLOW",
    title: "AI workflows",
    description: "Experiments that keep human craft in the loop.",
  },
  {
    type: "CITY NOTES",
    title: "Local recommendations",
    description: "Places, people and ideas from the community.",
  },
] as const;

const REFERENCE_PHOTOS = [
  PHOTOS.burntOrangeBrandIdentityStudy,
  PHOTOS.geometricPaperAcrylicShadow,
  PHOTOS.minimalistLaptopUiWireframe,
] as const;

const COMMUNITY_FORMATS = [
  {
    type: "MEETUPS",
    title: "Design meetups",
    description: "Share ideas with people doing the work.",
  },
  {
    type: "SESSIONS",
    title: "Builder sessions",
    description: "Talk through works in progress, together.",
  },
  {
    type: "WORKSHOPS",
    title: "Creative workshops",
    description: "Make time to learn by making.",
  },
] as const;

export function FounderCircleBentoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasEntered = useInView(sectionRef, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion() === true;
  const isVisible = reduceMotion || hasEntered;

  const revealCard = (index: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 12 },
    animate: isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.42, delay: index * 0.05, ease: EASE_OUT },
  });

  const revealText = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 10 },
    animate: isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.8, delay, ease: EASE_OUT },
  });

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="intent-circle-title"
    >
      <div className={styles.container}>
        <header className={styles.sectionHeader}>
          <motion.h2
            {...revealText(0)}
            id="intent-circle-title"
            className={styles.sectionTitle}
          >
            Stay close to how <em>builders</em> actually build.
          </motion.h2>
          <motion.p {...revealText(0.08)} className={styles.sectionIntro}>
            A community for founders, designers and curious minds sharing
            resources, ideas and experiences that move us forward.
          </motion.p>
        </header>

        <div className={styles.grid}>
          <motion.article
            {...revealCard(0)}
            className={`${styles.tileItem} ${styles.resourcesItem}`}
            aria-labelledby="circle-resources-title"
          >
            <div className={`${styles.tile} ${styles.resourcesCard}`}>
              <header className={styles.resourcesIntro}>
                <span className={styles.eyebrow}>The member library</span>
                <h3 id="circle-resources-title" className={styles.resourcesTitle}>
                  Less searching.
                  <br />
                  More creating.
                </h3>
                <p className={styles.resourcesDescription}>
                  Practical starting points for the work in progress.
                </p>
              </header>

              <div className={styles.resourcePreview}>
                <div className={styles.resourcePreviewHeader}>
                  <span>Resource preview</span>
                  <span className={styles.previewStatus}>
                    <i aria-hidden="true" />
                    Shared by the circle
                  </span>
                </div>
                <ul className={styles.resourceList}>
                  {RESOURCES.map((resource) => (
                    <li key={resource.type} className={styles.resourceRow}>
                      <span className={styles.resourceType}>{resource.type}</span>
                      <span className={styles.resourceCopy}>
                        <strong>{resource.title}</strong>
                        <span>{resource.description}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>

          <motion.article
            {...revealCard(1)}
            className={`${styles.tileItem} ${styles.referencesItem}`}
            aria-labelledby="circle-references-title"
          >
            <div className={`${styles.tile} ${styles.referencesCard}`}>
              <header className={styles.referencesHeader}>
                <div>
                  <span className={styles.eyebrow}>The reference room</span>
                  <h3 id="circle-references-title" className={styles.cardTitle}>
                    Feed your curiosity.
                  </h3>
                </div>
                <span className={styles.referenceCount}>Saved ideas</span>
              </header>
              <p className={styles.referencesDescription}>
                Branding <span>·</span> Digital design <span>·</span> Visual systems
              </p>
              <div className={styles.referenceGallery}>
                {REFERENCE_PHOTOS.map((photo) => (
                  <figure key={photo.src} className={styles.referenceThumbnail}>
                    <img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      sizes="(max-width: 680px) 28vw, (max-width: 1040px) 28vw, 16vw"
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
              <p className={styles.referenceFootnote}>
                A considered collection of things worth revisiting.
              </p>
            </div>
          </motion.article>

          <motion.article
            {...revealCard(2)}
            className={`${styles.tileItem} ${styles.citiesItem}`}
            aria-labelledby="circle-cities-title"
          >
            <div className={`${styles.tile} ${styles.citiesCard}`}>
              <span className={styles.eyebrow}>Our cities</span>
              <div className={styles.cityNumber}>02</div>
              <h3 id="circle-cities-title" className={styles.cityNames}>
                Delhi <span>·</span> Bangalore
              </h3>
            </div>
          </motion.article>

          <motion.article
            {...revealCard(3)}
            className={`${styles.tileItem} ${styles.communityItem}`}
            aria-labelledby="circle-community-title"
          >
            <div className={`${styles.tile} ${styles.communityCard}`}>
              <span className={styles.eyebrow}>People in the circle</span>
              <h3 id="circle-community-title" className={styles.cardTitle}>
                Different practices.
                <br />
                Shared curiosity.
              </h3>
              <ul className={styles.memberRoles}>
                <li>Founders</li>
                <li>Designers</li>
                <li>Developers</li>
                <li>Creative people</li>
              </ul>
            </div>
          </motion.article>

          <motion.article
            {...revealCard(4)}
            className={`${styles.tileItem} ${styles.eventsItem}`}
            aria-labelledby="circle-events-title"
          >
            <div className={`${styles.tile} ${styles.eventsCard}`}>
              <header className={styles.eventsIntro}>
                <span className={styles.eyebrow}>Beyond the screen</span>
                <h3 id="circle-events-title" className={styles.eventsTitle}>
                  Ideas are better when shared.
                </h3>
                <p className={styles.eventsDescription}>
                  Ways to meet, learn and work through ideas together.
                </p>
              </header>
              <ul className={styles.eventList}>
                {COMMUNITY_FORMATS.map((format) => (
                  <li key={format.type} className={styles.eventRow}>
                    <span className={styles.eventType}>{format.type}</span>
                    <span className={styles.eventCopy}>
                      <strong>{format.title}</strong>
                      <span>{format.description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          <motion.article
            {...revealCard(5)}
            className={`${styles.tileItem} ${styles.joinItem}`}
          >
            <Link
              href={INTENT_CIRCLE.href}
              className={styles.joinCard}
              aria-labelledby="circle-join-title"
            >
              <span className={styles.eyebrow}>Intent Circle</span>
              <span className={styles.joinArrow} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M5 19 19 5M7 5h12v12" />
                </svg>
              </span>
              <span id="circle-join-title" className={styles.joinTitle}>
                Join community
              </span>
              <span className={styles.joinDescription}>
                Get updates, resources and city meetups.
              </span>
            </Link>
          </motion.article>
        </div>

        <footer className={styles.attribution}>
          Hosted by <strong>{SITE.founder.name}</strong> — {SITE.founder.role}.
        </footer>
      </div>
    </section>
  );
}
