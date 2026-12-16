import config from "@payload-config";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";

function thirtyDaysAgo() {
  return new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
}

type CampaignRow = {
  campaign: string;
  source: string;
  views: number;
  conversions: number;
};

export async function AttributionDashboard() {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) redirect("/admin/login");

  const since = thirtyDaysAgo();
  const result = await payload.find({
    collection: "attribution-events",
    overrideAccess: true,
    pagination: false,
    sort: "-createdAt",
    where: { createdAt: { greater_than_equal: since } },
  });

  const rows = new Map<string, CampaignRow>();
  let views = 0;
  let conversions = 0;
  let faqOpens = 0;
  let formStarts = 0;
  let formSubmits = 0;
  let audienceClicks = 0;
  let pilotFallbacks = 0;
  for (const event of result.docs) {
    const campaign = event.utm_campaign || "(sans campagne)";
    const source = event.utm_source || "(inconnue)";
    const key = `${source}\u0000${campaign}`;
    const row = rows.get(key) ?? { campaign, source, views: 0, conversions: 0 };
    if (event.eventType === "attributed_page_view") {
      views += 1;
      row.views += 1;
    }
    if (event.eventType === "pilot_cta_click") {
      conversions += 1;
      row.conversions += 1;
    }
    if (event.eventType === "faq_item_open") faqOpens += 1;
    if (event.eventType === "application_form_start") formStarts += 1;
    if (event.eventType === "application_form_submit") formSubmits += 1;
    if (
      event.eventType === "audience_click_kubernetes" ||
      event.eventType === "audience_click_devops_infogerance"
    ) {
      audienceClicks += 1;
    }
    if (
      event.eventType === "pilot_cta_click_kubernetes" ||
      event.eventType === "pilot_cta_click_devops_infogerance"
    ) {
      pilotFallbacks += 1;
    }
    rows.set(key, row);
  }
  const rate = views ? (conversions / views) * 100 : 0;
  const campaigns = [...rows.values()].sort(
    (a, b) => b.views - a.views || b.conversions - a.conversions,
  );

  return (
    <main style={{ padding: "32px", maxWidth: 1120 }}>
      <p style={{ color: "#768398", margin: 0 }}>30 derniers jours</p>
      <h1 style={{ marginTop: 6 }}>Acquisition & conversion</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: 16,
          margin: "28px 0",
        }}
      >
        {[
          ["Visites attribuées", views],
          ["Clics pilote", conversions],
          ["Taux de conversion", `${rate.toFixed(1)} %`],
          ["Campagnes", campaigns.length],
          ["Clics audience", audienceClicks],
          ["Ouvertures FAQ", faqOpens],
          ["Formulaires démarrés", formStarts],
          ["Candidatures envoyées", formSubmits],
          ["Replis vers le pilote (persona)", pilotFallbacks],
        ].map(([label, value]) => (
          <section
            key={label}
            style={{
              border: "1px solid #293345",
              borderRadius: 10,
              padding: 18,
            }}
          >
            <div style={{ color: "#94a0b4", fontSize: 13 }}>{label}</div>
            <strong style={{ display: "block", fontSize: 28, marginTop: 8 }}>
              {value}
            </strong>
          </section>
        ))}
      </div>
      <section
        style={{
          border: "1px solid #293345",
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        <div
          style={{ padding: "18px 20px", borderBottom: "1px solid #293345" }}
        >
          <strong>Résultats par campagne</strong>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {[
                  "Source",
                  "Campagne",
                  "Visites",
                  "Clics pilote",
                  "Conversion",
                ].map((label) => (
                  <th
                    key={label}
                    style={{
                      textAlign: "left",
                      padding: "12px 20px",
                      color: "#94a0b4",
                      fontSize: 12,
                    }}
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {campaigns.length ? (
                campaigns.map((row) => (
                  <tr
                    key={`${row.source}:${row.campaign}`}
                    style={{ borderTop: "1px solid #293345" }}
                  >
                    <td style={{ padding: "14px 20px" }}>{row.source}</td>
                    <td style={{ padding: "14px 20px" }}>{row.campaign}</td>
                    <td style={{ padding: "14px 20px" }}>{row.views}</td>
                    <td style={{ padding: "14px 20px" }}>{row.conversions}</td>
                    <td style={{ padding: "14px 20px" }}>
                      {row.views
                        ? `${((row.conversions / row.views) * 100).toFixed(
                            1,
                          )} %`
                        : "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} style={{ padding: 24, color: "#94a0b4" }}>
                    Aucune visite UTM enregistrée sur cette période.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      <p style={{ color: "#768398", fontSize: 13, marginTop: 16 }}>
        Mesure sans cookie persistant, adresse IP ni donnée personnelle. Une
        attribution reste limitée à la session du navigateur.
      </p>
    </main>
  );
}
