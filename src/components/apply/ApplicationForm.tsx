"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../i18n/Language";
import {
  attributionFieldsForSubmission,
  trackAttributionEvent,
} from "@/lib/attribution";
import type { ApplicationType } from "@/lib/application-forms";
import { SiteFooter, SiteNav } from "../site/Chrome";
import "../home/home.css";
import "./application-form.css";

const COPY = {
  fr: {
    beta: {
      eyebrow: "Bêta Aegis",
      title: "Manifeste",
      accent: "votre intérêt.",
      intro:
        "La bêta n’est pas encore ouverte. Présentez-nous votre contexte : nous vous recontacterons lorsqu’un accès adapté sera disponible.",
      motivation: "Qu’aimeriez-vous tester ou résoudre avec Aegis ?",
      submit: "Manifester mon intérêt",
    },
    ux: {
      eyebrow: "Recherche utilisateur",
      title: "Participez aux",
      accent: "tests UX.",
      intro:
        "Nous sélectionnons cinq professionnels par session pour tester les parcours Aegis pendant 45 minutes et nous faire un retour direct.",
      motivation: "Pourquoi souhaitez-vous participer à un test ?",
      submit: "Proposer ma participation",
    },
    pilot: {
      eyebrow: "Programme pilote",
      title: "Candidatez au",
      accent: "programme pilote.",
      intro:
        "Décrivez votre infrastructure et votre besoin. Nous étudierons ensemble si un pilote Aegis est pertinent pour votre équipe.",
      motivation:
        "Quel problème de sécurité souhaitez-vous traiter en priorité ?",
      submit: "Envoyer ma candidature",
    },
    common: {
      firstName: "Prénom",
      lastName: "Nom",
      email: "E-mail professionnel",
      role: "Fonction",
      company: "Entreprise",
      companySize: "Taille de l’entreprise",
      kubernetes: "Comment utilisez-vous Kubernetes aujourd’hui ?",
      responsibility: "Quelle est votre responsabilité sur l’infrastructure ?",
      availability: "Quelles sont vos disponibilités ?",
      contact:
        "J’accepte d’être recontacté par l’équipe Aegis au sujet de cette demande.",
      privacy: "J’ai pris connaissance de la ",
      privacyLink: "politique de confidentialité",
      privacyNote:
        "Ces informations servent au suivi de votre demande. Aucune prospection automatique. Vous pouvez demander leur suppression à tout moment.",
      details: "Vos coordonnées",
      infrastructure: "Votre infrastructure",
      request: "Votre demande",
      required: "Tous les champs sont obligatoires.",
      sending: "Envoi…",
      error:
        "La demande n’a pas pu être envoyée. Réessayez dans quelques instants.",
      successTitle: "Demande reçue.",
      success:
        "L’équipe Aegis examinera votre demande et vous répondra sous 5 jours ouvrés.",
      back: "Retour à l’accueil",
    },
  },
  en: {
    beta: {
      eyebrow: "Aegis beta",
      title: "Register",
      accent: "your interest.",
      intro:
        "The beta is not open yet. Tell us about your context and we will contact you when a suitable access slot becomes available.",
      motivation: "What would you like to test or solve with Aegis?",
      submit: "Register my interest",
    },
    ux: {
      eyebrow: "User research",
      title: "Join a",
      accent: "UX research round.",
      intro:
        "We select five professionals per round for a 45-minute Aegis usability session and direct feedback.",
      motivation: "Why would you like to take part in a test?",
      submit: "Apply for a session",
    },
    pilot: {
      eyebrow: "Pilot programme",
      title: "Apply for the",
      accent: "pilot programme.",
      intro:
        "Describe your infrastructure and needs. We will assess together whether an Aegis pilot is a good fit for your team.",
      motivation: "Which security problem do you need to address first?",
      submit: "Submit my application",
    },
    common: {
      firstName: "First name",
      lastName: "Last name",
      email: "Work email",
      role: "Role",
      company: "Company",
      companySize: "Company size",
      kubernetes: "How do you use Kubernetes today?",
      responsibility: "What is your responsibility for the infrastructure?",
      availability: "When are you available?",
      contact: "I agree to be contacted by the Aegis team about this request.",
      privacy: "I have read the ",
      privacyLink: "privacy policy",
      privacyNote:
        "This information is used to follow up on your request. No automated marketing. You can ask for deletion at any time.",
      details: "Your details",
      infrastructure: "Your infrastructure",
      request: "Your request",
      required: "All fields are required.",
      sending: "Sending…",
      error: "The request could not be submitted. Please try again shortly.",
      successTitle: "Request received.",
      success:
        "The Aegis team will review your request and reply within 5 business days.",
      back: "Back to home",
    },
  },
} as const;

export default function ApplicationForm({ type }: { type: ApplicationType }) {
  const { locale } = useLanguage();
  const copy = COPY[locale];
  const formCopy = copy[type];
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [started, setStarted] = useState(false);

  function handleFormStart() {
    if (started) return;
    setStarted(true);
    trackAttributionEvent("application_form_start", type);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form).entries());
    const response = await fetch("/api/applications", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...fields,
        ...attributionFieldsForSubmission(),
        formType: type,
        locale,
        acceptedContact: fields.acceptedContact === "on",
        acceptedPrivacy: fields.acceptedPrivacy === "on",
      }),
    }).catch(() => null);
    if (!response?.ok) {
      setState("error");
      return;
    }
    form.reset();
    trackAttributionEvent("application_form_submit", type);
    setState("success");
  }

  if (state === "success") {
    return (
      <div className="lp application-page">
        <SiteNav page="home" pathOverride={`/candidature/${type}`} />
        <main className="wrap application-wrap">
          <section className="application-success" aria-live="polite">
            <CheckCircle2 size={54} />
            <span className="label acc">{formCopy.eyebrow}</span>
            <h1
              className="h1 display"
              tabIndex={-1}
              ref={(heading) => heading?.focus()}
            >
              {copy.common.successTitle}
            </h1>
            <p className="lead">{copy.common.success}</p>
            <Link className="btn primary" href={`/${locale}`}>
              {copy.common.back}
            </Link>
          </section>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="lp application-page">
      <SiteNav page="home" pathOverride={`/candidature/${type}`} />
      <main className="wrap application-wrap">
        <section className="application-heading">
          <span className="label acc">{formCopy.eyebrow}</span>
          <h1 className="h1 display">
            {formCopy.title} <span className="em">{formCopy.accent}</span>
          </h1>
          <p className="lead">{formCopy.intro}</p>
          <div className="application-response-time">
            <b>{locale === "fr" ? "Réponse" : "Response"}</b>
            <span>
              {locale === "fr"
                ? "Équipe Aegis · sous 5 jours ouvrés"
                : "Aegis team · within 5 business days"}
            </span>
          </div>
        </section>
        <form
          className="application-form"
          onSubmit={submit}
          onChange={handleFormStart}
        >
          <p className="application-required">{copy.common.required}</p>
          <fieldset className="application-section">
            <legend className="h3">{copy.common.details}</legend>
            <div className="application-grid two">
              <label>
                {copy.common.firstName}
                <input
                  name="firstName"
                  autoComplete="given-name"
                  maxLength={120}
                  required
                />
              </label>
              <label>
                {copy.common.lastName}
                <input
                  name="lastName"
                  autoComplete="family-name"
                  maxLength={120}
                  required
                />
              </label>
            </div>
            <div className="application-grid two">
              <label>
                {copy.common.email}
                <input
                  name="workEmail"
                  type="email"
                  autoComplete="email"
                  maxLength={120}
                  required
                />
              </label>
              <label>
                {copy.common.role}
                <input
                  name="role"
                  autoComplete="organization-title"
                  maxLength={120}
                  required
                />
              </label>
            </div>
            <div className="application-grid two">
              <label>
                {copy.common.company}
                <input
                  name="company"
                  autoComplete="organization"
                  maxLength={120}
                  required
                />
              </label>
              <label>
                {copy.common.companySize}
                <select name="companySize" required defaultValue="">
                  <option value="" disabled>
                    —
                  </option>
                  <option value="1-10">1–10</option>
                  <option value="11-50">11–50</option>
                  <option value="51-250">51–250</option>
                  <option value="251-1000">251–1,000</option>
                  <option value="1000+">1,000+</option>
                </select>
              </label>
            </div>
          </fieldset>
          <fieldset className="application-section">
            <legend className="h3">{copy.common.infrastructure}</legend>
            <label>
              {copy.common.kubernetes}
              <textarea
                name="kubernetesUsage"
                rows={3}
                maxLength={500}
                required
              />
            </label>
            {type !== "pilot" && (
              <label>
                {copy.common.responsibility}
                <textarea
                  name="responsibility"
                  rows={3}
                  maxLength={500}
                  required
                />
              </label>
            )}
          </fieldset>
          <fieldset className="application-section">
            <legend className="h3">{copy.common.request}</legend>
            {type !== "pilot" && (
              <label>
                {copy.common.availability}
                <textarea
                  name="availability"
                  rows={3}
                  maxLength={500}
                  required
                />
              </label>
            )}
            <label>
              {formCopy.motivation}
              <textarea name="motivation" rows={5} maxLength={2000} required />
            </label>
          </fieldset>
          <label className="application-honeypot" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <div className="application-send">
            <label className="application-consent">
              <input name="acceptedContact" type="checkbox" required />
              <span>{copy.common.contact}</span>
            </label>
            <label className="application-consent">
              <input name="acceptedPrivacy" type="checkbox" required />
              <span>
                {copy.common.privacy}
                <a href={`/${locale}/confidentialite`} target="_blank">
                  {copy.common.privacyLink}
                </a>
                .
              </span>
            </label>
            <p className="application-privacy">{copy.common.privacyNote}</p>
            {state === "error" && (
              <p className="application-error" role="alert">
                {copy.common.error}
              </p>
            )}
            <button
              className="btn primary application-submit"
              type="submit"
              disabled={state === "sending"}
            >
              {state === "sending" ? copy.common.sending : formCopy.submit}
            </button>
          </div>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
