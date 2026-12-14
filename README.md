# flex-testdata-generator

App for å produserer test events på kafka i dev. F.eks. meldinger til ditt sykefravær

## Papirdokument

Papirdokument-siden legger ikke noe direkte på Kafka. Den kaller dokarkiv (`opprettJournalpost` i `src/client/dokarkivClient.ts`), som oppretter en journalpost. Joark sender så en hendelse på dokument-topicet, som blant annet `flex-joark-mottak` lytter på. Vi kan ikke produsere direkte på Joark-topicet, så dokarkiv er riktig vei inn.

- Tilgjengelige tema og skjemaer (brevkoder) er definert i `src/components/papirdokument/Temaskjema.ts`.
- Innsendingskanal (`kanal`) velges i GUI-et. Standard er `SKAN_IM`, i tillegg kan `NAV_NO` og `NAV_NO_UINNLOGGET` velges. Gyldige verdier valideres av dokarkiv mot kodeverket for mottakskanaler.
