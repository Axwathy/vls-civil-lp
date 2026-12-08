import Image from "next/image";
import { Header } from "../components/site-chrome";
import { Footer, PhoneLinks } from "../components/footer";
import { EnquiryForm } from "../components/enquiry-form";
import { TrainingGallery } from "../components/training-gallery";
import { Reveal } from "../components/reveal";
import { closing, faqs, hero, mentors, programme, revision, site, teaching } from "../content/civil-judge";
import styles from "./page.module.css";

function BatchLink({ inverse = false }: { inverse?: boolean }) {
  return <a className={inverse ? "button buttonLight" : "button"} href="#enquiry">{site.cta}<span aria-hidden="true">↗</span></a>;
}

export default function Home() {
  return (
    <>
      <a className="skipLink" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1 id="hero-title">{hero.title} <span>{hero.titleContinuation}</span></h1>
              <p className={styles.heroDescription}>{hero.description}</p>
              <ul className={styles.hours}>
                {programme.stages.map((stage) => (
                  <li key={stage.name}>
                    <strong>{stage.hours}</strong>{" "}
                    <span>hours of {stage.name} preparation</span>
                  </li>
                ))}
              </ul>
              <div className={styles.heroActions}>
                <BatchLink />
                <a className={styles.secondary} href="#programme">{hero.secondary}<span aria-hidden="true">↓</span></a>
              </div>
              <div className={styles.heroPhoto}>
                <Image src="/images/gallery/classroom-7.webp" alt="An instructor discussing civil procedure with students at VLS Law Academy" fill sizes="(max-width: 880px) 94vw, (max-width: 1330px) 49vw, 650px" fetchPriority="high" loading="eager" />
              </div>
            </div>
            <EnquiryForm />
          </div>
        </section>

        <section className={`container section ${styles.programme}`} id="programme" aria-labelledby="programme-title">
          <h2 id="programme-title" data-reveal>{programme.title}</h2>
          <div className={styles.stageGrid}>
            {programme.stages.map((stage) => (
              <article className={styles.stage} key={stage.name} data-reveal>
                <h3>{stage.name} <span>|</span> <span className={styles.stageHours}>{stage.hours} hours</span></h3>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.teaching} id="how-youll-learn" aria-labelledby="teaching-title">
          <div className="container section">
            <div className={styles.teachingIntro} data-reveal>
              <h2 id="teaching-title">{teaching.title}</h2>
              <p>{teaching.introduction}</p>
            </div>
            <div className={styles.example} data-reveal>
              <blockquote>{teaching.question}</blockquote>
              <ol>{teaching.steps.map(({ title, description }) => (
                <li key={title}><h3>{title}</h3><p>{description}</p></li>
              ))}</ol>
            </div>
          </div>
        </section>

        <section className={`container section ${styles.revision}`} aria-labelledby="revision-title">
          <div data-reveal>
            <h2 id="revision-title">{revision.title}</h2>
            <div className={styles.revisionPhoto}>
              <Image src="/images/gallery/session-9235.webp" alt="VLS Law Academy students taking notes and working through class material" fill sizes="(max-width: 760px) 94vw, 465px" />
            </div>
          </div>
          <div>{revision.topics.map(({ title, description }) => (
            <article className={styles.topic} data-reveal key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}</div>
        </section>

        <TrainingGallery />

        <section className={`container section ${styles.mentors}`} id="mentors" aria-labelledby="mentors-title">
          <h2 id="mentors-title" data-reveal>{mentors.title}</h2>
          <div className={styles.mentorGrid}>
            {mentors.people.map(({ name, portrait, bio }) => (
              <article className={styles.mentor} data-reveal key={name}>
                <div className={styles.mentorPhoto}>
                  <Image src={portrait} alt={name} fill sizes="(max-width: 510px) 70vw, (max-width: 1100px) 160px, 225px" />
                </div>
                <div><h3>{name}</h3><p>{bio}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.faq} id="faqs" aria-labelledby="faq-title">
          <div className={`container section ${styles.faqGrid}`}>
            <h2 id="faq-title" data-reveal>Frequently asked questions</h2>
            <div data-reveal>
              {faqs.map(({ question, answer }) => (
                <details key={question} className={styles.faqItem}>
                  <summary>{question}<span aria-hidden="true" /></summary>
                  <div><p>{answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="closing-title">
          <div className={`container section ${styles.closingGrid}`}>
            <div data-reveal><h2 id="closing-title">{closing.title}</h2><p>{closing.description}</p></div>
            <div className={styles.closingActions} data-reveal><BatchLink inverse /><p>Prefer to call? <PhoneLinks /></p></div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
