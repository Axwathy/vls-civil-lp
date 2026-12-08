"use client";

import { useState, type FormEvent } from "react";
import { enquiry, site } from "../content/civil-judge";
import styles from "./enquiry-form.module.css";

const statuses = ["Law student", "Law graduate", "Junior advocate", "Practising advocate", "Other"];
const hours = ["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"];
const slots = hours.slice(0, -1).map((hour, index) => `${hour} – ${hours[index + 1]}`);

type Feedback =
  | { kind: "unavailable" | "pending" | "success" }
  | { kind: "error"; message: string };

const feedbackText = {
  unavailable: "Online enquiries are currently unavailable. Please call VLS Law Academy for batch details.",
  pending: "Sending your enquiry…",
  success: enquiry.success,
};

function FormFeedback({ feedback }: { feedback: Feedback | null }) {
  return (
    <div role="status" className={feedback ? styles.feedback : undefined}>
      {feedback && (feedback.kind === "error" ? feedback.message : feedbackText[feedback.kind])}
    </div>
  );
}

export function EnquiryForm() {
  const [wantsCall, setWantsCall] = useState(true);
  const [slot, setSlot] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback({ kind: "unavailable" });
  }

  return (
    <section id="enquiry" className={styles.panel} aria-labelledby="enquiry-title">
      <h2 id="enquiry-title">{enquiry.title}</h2>
      <p className={styles.intro}>{enquiry.description}</p>
      <form method="dialog" onSubmit={submit} onChange={() => setFeedback(null)} aria-busy={feedback?.kind === "pending"}>
        <div className={styles.fields}>
          <label className={styles.full}>Full name
            <input required name="fullName" autoComplete="name" pattern=".*\S.*" />
          </label>
          <label>Mobile number
            <input required type="tel" name="mobile" autoComplete="tel" pattern="(?:\+91[\s\-]?)?[6-9](?:[\s\-]?[0-9]){9}" title="Enter a 10-digit Indian mobile number, optionally starting with +91." />
          </label>
          <label>Email address
            <input required type="email" name="email" autoComplete="email" />
          </label>
          <label className={styles.profileField}>Professional status
            <select name="professionalStatus" defaultValue="" required>
              <option value="" disabled>Select your status</option>
              {statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
          <label className={styles.profileField}>City
            <input required name="city" autoComplete="address-level2" pattern=".*\S.*" />
          </label>
        </div>
        <fieldset className={styles.group}>
          <legend>Would you like a free 1-on-1 call with our VLS (Academic Advisor)?</legend>
          <div className={styles.callOptions}>
            <label className={styles.choice}>
              <input type="radio" name="advisorCall" value="yes" checked={wantsCall} onChange={() => setWantsCall(true)} />
              Yes, I’d like a call
            </label>
            <label className={styles.choice}>
              <input type="radio" name="advisorCall" value="no" checked={!wantsCall} onChange={() => { setWantsCall(false); setSlot(""); }} />
              No
            </label>
          </div>
        </fieldset>
        {wantsCall && (
          <fieldset className={styles.group}>
            <legend>Preferred time to call <span>(required)</span></legend>
            <div className={styles.timeOptions}>
              {slots.map((time) => (
                <label className={styles.choice} key={time}>
                  <input required type="radio" name="preferredTime" value={time} checked={slot === time} onChange={() => setSlot(time)} />
                  {time}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <label className={styles.consent}>
          <input type="checkbox" name="consent" required />
          I agree that VLS Law Academy may contact me about this course.
        </label>
        <p className={styles.availability} id="availability">Online submission is currently unavailable.</p>
        <button className={`button ${styles.submit}`} type="submit" disabled={feedback?.kind === "pending"} aria-describedby="availability">
          {feedback?.kind === "pending" ? "Sending…" : "Get Course Details"}
        </button>
        <FormFeedback feedback={feedback} />
        <p className={styles.privacy}>Your details are used to respond to your enquiry. <a href={site.privacy}>Privacy Policy</a></p>
      </form>
    </section>
  );
}
