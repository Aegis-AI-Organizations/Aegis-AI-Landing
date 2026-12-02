import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/Language";
import ApplicationForm from "./ApplicationForm";

vi.mock("../site/motion", () => ({
  useMagnetic: () => ({ current: null }),
  useScrollTo: () => () => {},
}));
vi.mock("next/navigation", () => ({ usePathname: () => "/fr/candidature" }));
vi.mock("@/lib/attribution", async (original) => ({
  ...(await original<Record<string, unknown>>()),
  attributionFieldsForSubmission: () => ({ utm_source: "linkedin" }),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ApplicationForm", () => {
  it("renders the pilot flow and submits its data", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response('{"ok":true}', { status: 201 }));
    render(
      <LanguageProvider locale="fr">
        <ApplicationForm type="pilot" />
      </LanguageProvider>,
    );
    expect(
      screen.getByRole("heading", { name: /Candidate au programme pilote/ }),
    ).toBeInTheDocument();

    const values: Record<string, string> = {
      firstName: "Enzo",
      lastName: "Gaggiotti",
      workEmail: "enzo@example.com",
      role: "CTO",
      company: "Aegis",
      companySize: "11-50",
      kubernetesUsage: "Trois clusters",
      responsibility: "Responsable plateforme",
      availability: "Mardi matin",
      motivation: "Tester la plateforme",
    };
    for (const [name, value] of Object.entries(values)) {
      fireEvent.change(document.querySelector(`[name="${name}"]`)!, {
        target: { value },
      });
    }
    fireEvent.click(document.querySelector('[name="acceptedContact"]')!);
    fireEvent.click(document.querySelector('[name="acceptedPrivacy"]')!);
    fireEvent.submit(document.querySelector("form")!);

    await waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
    const init = fetchMock.mock.calls[0][1] as RequestInit;
    expect(JSON.parse(init.body as string)).toEqual(
      expect.objectContaining({
        formType: "pilot",
        workEmail: "enzo@example.com",
        acceptedContact: true,
        acceptedPrivacy: true,
        utm_source: "linkedin",
      }),
    );
    expect(
      await screen.findByRole("heading", { name: "Demande reçue." }),
    ).toBeInTheDocument();
  });

  it("renders English UX copy", () => {
    render(
      <LanguageProvider locale="en">
        <ApplicationForm type="ux" />
      </LanguageProvider>,
    );
    expect(
      screen.getByRole("heading", { name: "Join an UX research round." }),
    ).toBeInTheDocument();
  });
});
