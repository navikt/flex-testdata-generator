export const Kanaler = [
    { value: 'SKAN_IM', label: 'Skannet papir (Iron Mountain)' },
    { value: 'NAV_NO', label: 'nav.no (innlogget)' },
    { value: 'NAV_NO_UINNLOGGET', label: 'nav.no (uinnlogget)' },
]

export const TemaSkjema = [
    {
        value: 'SYK',
        label: 'Sykepenger',
        skjema: [
            {
                brevkode: 'UTL',
                tittel: 'Brev - utland',
            },
            {
                brevkode: 'VANL',
                tittel: 'Brev',
            },
            {
                brevkode: 'NAV 90-00.08',
                tittel: 'Klage/anke',
            },
            {
                brevkode: 'NAV 90-00.08 K',
                tittel: 'Klage',
            },
            {
                brevkode: 'NAV 90-00.08 A',
                tittel: 'Anke',
            },
            {
                brevkode: 'NAV 08-07.04D',
                tittel: 'Sykmelding D',
            },
            {
                brevkode: 'NAVp 08-07.04L',
                tittel: 'Vurdering av arbeidsmulighet / Sykmelding',
            },
            {
                brevkode: 'NAVp 08-07.04P',
                tittel: 'Vurdering av arbeidsmulighet / Sykmelding ved 7 uker',
            },
            {
                brevkode: 'NAVp 08-07.04Q',
                tittel: 'Vurdering av arbeidsmulighet / Sykmelding ved 17 uker',
            },
            {
                brevkode: 'NAVp 08-07.04R',
                tittel: 'Vurdering av arbeidsmulighet / Sykmelding ved 39 uker',
            },
            {
                brevkode: 'NAV 08-07.05',
                tittel: 'Egenmelding 365 - Egenmeldingskjema til NAV',
            },
            {
                brevkode: 'NAV 08-14.01',
                tittel: 'Søknad om refusjon av reisetilskudd til arbeidsreiser',
            },
            {
                brevkode: 'NAV 08-09.07',
                tittel: 'Søknad om å beholde sykepenger under opphold i utlandet',
            },
            {
                brevkode: 'NAV 08-47.05',
                tittel: 'Søknad om sykepenger - midlertidig ute av inntektsgivende arbeid',
            },
            {
                brevkode: 'NAV 08-09.06',
                tittel: 'Egenerklæring for utenlandske sykmeldinger (vedlegges sykmelding)',
            },
            {
                brevkode: 'NAV 08-35.01',
                tittel: 'Inntektsopplysninger for selvstendig næringsdrivende og/eller frilansere som skal ha sykepenger',
            },
            {
                brevkode: 'NAV 08-20.05',
                tittel: 'Søknad om unntak fra arbeidsgiveransvar for sykepenger til en arbeidstaker som lider av en langvarig eller kronisk sykdom',
            },
            {
                brevkode: 'NAV 08-20.12',
                tittel: 'Krav fra arbeidsgiveren om refusjon av sykepenger utbetalt til en arbeidstaker som er unntatt fra bestemmelsene om arbeidsgiveransvar',
            },
            {
                brevkode: 'NAV 08-30.01',
                tittel: 'Inntektopplysninger for arbeidstaker som skal ha sykepenger, foreldrepenger, svangerskapspenger, pleie- / opplæringspenger og omsorgspenger',
            },
            {
                brevkode: 'NAVe 08-20.12',
                tittel: 'Ettersendelse til krav fra arbeidsgiveren om refusjon av sykepenger utbetalt til en arbeidstaker som er unntatt fra bestemmelsene om arbeidsgiveransvar',
            },
            {
                brevkode: 'NAV 08-20.20',
                tittel: 'Søknad om unntak fra arbeidsgiveransvar for sykepenger til en arbeidstaker som har sykefravær pga. svangerskap, og som ikke kan omplasseres til annet arbeid i virksomheten',
            },
            {
                brevkode: 'NAV 96-01.01',
                tittel: 'Rettskjennelse fra Trygderetten',
            },
        ],
    },
    {
        value: 'SYM',
        label: 'Sykmeldinger',
        skjema: [
            {
                brevkode: '900023',
                tittel: 'Sykmelding - Utland',
            },
        ],
    },
    {
        value: 'MED',
        label: 'Medlemskap i folketrygden',
        skjema: [
            {
                brevkode: 'NAV 02-08.05',
                tittel: 'Søknad om medlemskap i folketrygden under opphold utenfor Norge',
            },
        ],
    },
    {
        value: 'AAP',
        label: 'Arbeidsavklaringspenger ',
        skjema: [
            {
                brevkode: 'VANL',
                tittel: 'Brev',
            },
            {
                brevkode: 'UTL',
                tittel: 'Brev - utland',
            },
            {
                brevkode: 'NAV 90-00.08',
                tittel: 'Klage/anke',
            },
            {
                brevkode: 'NAV 90-00.08 K',
                tittel: 'Klage',
            },
            {
                brevkode: 'NAV 90-00.08 A',
                tittel: 'Anke',
            },
            {
                brevkode: 'NAV 11-12.05',
                tittel: 'Søknad om reisestønad',
            },
            {
                brevkode: '900017',
                tittel: 'Manuelt korrigert meldekort',
            },
            {
                brevkode: 'NAV 11-13.05',
                tittel: 'Søknad om arbeidsavklaringspenger',
            },
            {
                brevkode: 'NAV 30-02.06',
                tittel: 'Egenvurdering - Ressurser og muligheter',
            },
            {
                brevkode: 'NAV 11-13.06',
                tittel: 'Søknad om gjenopptak av arbeidsavklaringspenger',
            },
            {
                brevkode: 'NAV 11-03.07',
                tittel: 'Søknad om å beholde arbeidsavklaringspenger under opphold i utlandet',
            },
            {
                brevkode: 'NAV 11-13.08',
                tittel: 'Søknad om arbeidsavklaringspenger under etablering av egen virksomhet (utviklingsfase)',
            },
            {
                brevkode: 'NAV 11-13.09',
                tittel: 'Søknad om arbeidsavklaringspenger under etablering av egen virksomhet (oppstartfase)',
            },
        ],
    },
]
