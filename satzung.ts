// Satzung des SV Heslach e.V. – Text für das Lese-Modal auf der Seite „Unser Verein“.
//
// WICHTIG: Der Text muss mit dem PDF `public/documents/SV_Heslach-Satzung.pdf` übereinstimmen.
// Ändert sich die Satzung, müssen beide aktualisiert werden.
//
// Struktur: Paragraphen (§) → Einträge. Ein Eintrag ist entweder ein Textblock oder eine
// nummerierte Ziffer (1., 2., …), die ihrerseits Textblöcke enthält.
// Leerzeichen in „§ 12“, „1. Vorsitzender“, „15.338,76 €“ usw. sind geschützte Leerzeichen (\u00a0).

export type SatzungBlock =
  | { type: 'p'; text: string }
  | { type: 'dash'; items: string[] }
  | { type: 'abc'; items: { label: string; text: string }[] };

export type SatzungEntry =
  | SatzungBlock
  | { type: 'ziffer'; n: string; blocks: SatzungBlock[] };

export interface SatzungParagraph {
  no: number;
  title: string;
  entries: SatzungEntry[];
}

export const SATZUNG_TITLE = 'Satzung des SV Heslach e.V.';
export const SATZUNG_STAND = '10.06.2011'; // Beschlussdatum laut § 19
export const SATZUNG_PDF_URL = '/documents/SV_Heslach-Satzung.pdf';

export const SATZUNG: SatzungParagraph[] = [
  {
    no: 1,
    title: 'Name, Sitz und Vereinsjahr',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Der Verein führt den Namen „SV Heslach e.V.“' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Der Verein hat seinen Sitz in Stuttgart-Heslach und ist in das Vereinsregister des Amtsgerichts Stuttgart (Register-Nr.\u00a040) eingetragen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Das Vereinsjahr ist das Kalenderjahr.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Der Verein ist Mitglied des Württembergischen Landessportbundes. Der Verein und seine Mitglieder anerkennen als für sich verbindlich die Satzungsbestimmungen und Ordnungen des Württembergischen Landessportbundes und dessen Mitgliedsverbände, deren Sportarten im Verein betrieben werden.' },
        ],
      },
    ],
  },
  {
    no: 2,
    title: 'Zweck, Aufgaben und Grundsätze',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Vereinszweck ist die Pflege und Förderung des Sports. Der Verein setzt sich zur Aufgabe, nach dem Grundsatz der Freiwilligkeit und unter Ausschluss von parteipolitischen, rassistischen und konfessionellen Gesichtspunkten der Gesundheit der Allgemeinheit, insbesondere der Jugend zu dienen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Der Verein verfolgt ausschließlich und unmittelbar gemeinnützige Zwecke im Sinne des Abschnitts „Steuerbegünstigte Zwecke“ der Abgabenordnung. Der Verein ist selbstlos tätig – er verfolgt nicht in erster Linie eigenwirtschaftliche Zwecke. Mittel des Vereins dürfen nur für die satzungsmäßigen Zwecke verwendet werden. Die Mitglieder erhalten keine Zuwendungen aus Mitteln des Vereins und erhalten bei ihrem Ausscheiden oder bei Auflösung oder Aufhebung des Vereins weder einbezahlte Beiträge zurück, noch haben sie irgendeinen Anspruch auf Vereinsvermögen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Es darf keine Person durch Ausgaben, die dem Zweck des Vereins fremd sind, oder durch unverhältnismäßig hohe Vergütungen begünstigt werden.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Vereinsämter werden ehrenamtlich ausgeübt. Der Vorstand kann jedoch eine Aufwandsentschädigung im Sinne des neuen EStG §\u00a03 Nr.\u00a026\u00a0a für Vorstandsmitglieder beschließen, falls der Verein finanziell dazu in der Lage ist. Diese Aufwandsentschädigung darf aber 500,00\u00a0€ pro Jahr nicht übersteigen.' },
        ],
      },
    ],
  },
  {
    no: 3,
    title: 'Mitgliedschaft',
    entries: [
      { type: 'p', text: 'Der Verein besteht aus' },
      {
        type: 'dash',
        items: [
          'ordentlichen Mitgliedern (natürliche Personen)',
          'außerordentlichen Mitgliedern (juristische Personen und nicht rechtsfähige Vereine).',
        ],
      },
    ],
  },
  {
    no: 4,
    title: 'Erwerb der Mitgliedschaft',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Die Aufnahme eines Mitglieds erfolgt durch Beschluss des Vorstandes aufgrund eines schriftlichen Aufnahmeantrags, der an den Verein zu richten ist. Der Aufnahmeantrag Minderjähriger bedarf der Unterschrift der gesetzlichen Vertreter.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Eine Ablehnung des Aufnahmeantrages durch den Vorstand, die keiner Begründung bedarf, ist unanfechtbar.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Die ordentliche Mitgliedschaft beginnt rückwirkend zum 1. desjenigen Monats, in dem der Aufnahmeantrag gestellt worden ist. Sie wird mit der Bestätigung des Aufnahmeantrags durch den Vorstand wirksam.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Der Beginn der Mitgliedschaft eines außerordentlichen Mitglieds wird durch besondere Vereinbarung zwischen dem außerordentlichen Mitglied und dem Verein festgelegt.' },
        ],
      },
      {
        type: 'ziffer',
        n: '5.',
        blocks: [
          { type: 'p', text: 'Personen, die sich um die Förderung des Sports und der Jugend besonders verdient gemacht haben, können auf Beschluss des Vorstandes zu Ehrenmitgliedern ernannt werden.' },
        ],
      },
    ],
  },
  {
    no: 5,
    title: 'Beendigung der Mitgliedschaft',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Die Mitgliedschaft eines ordentlichen Mitglieds endet durch Austritt, Ausschluss oder Tod.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Der Austritt eines ordentlichen Mitglieds erfolgt durch schriftliche Erklärung an den Vorstand und ist jederzeit möglich. Für die Austrittserklärung Minderjähriger gelten die für den Aufnahmeantrag geltenden Regelungen entsprechend. Austritt oder Ausschluss entbinden nicht von der Verpflichtung, den Beitrag bis zum Schluss des laufenden Vereinsjahres voll zu entrichten.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Der Ausschluss eines ordentlichen Mitglieds kann durch den Vorstand beschlossen werden, wenn das Mitglied' },
          {
            type: 'dash',
            items: [
              'die Bestimmungen der Satzung, Ordnungen oder die Interessen des Vereins verletzt',
              'die Anordnungen oder Beschlüsse der Vereinsorgane nicht befolgt',
              'mit der Zahlung seiner finanziellen Verpflichtungen gegenüber dem Verein trotz zweimaliger schriftlicher Mahnung im Rückstand ist.',
            ],
          },
          { type: 'p', text: 'Vor der Entscheidung über den Ausschluss hat der Vorstand dem Mitglied Gelegenheit zu geben, sich mündlich oder schriftlich zu äußern, hierzu ist das Mitglied unter Einhaltung einer Mindestfrist von 10\u00a0Tagen schriftlich aufzufordern. Die Entscheidung über den Ausschluss ist schriftlich zu begründen und dem Betroffenen mittels eingeschriebenen Briefes bekannt zu geben. Gegen den Ausschlussbeschluss steht dem Betroffenen innerhalb eines Monats nach Zugang des Ausschlussbeschlusses ein Berufungsrecht an den Vereinsausschuss zu.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Die Beendigung der außerordentlichen Mitgliedschaft ergibt sich aus der zwischen dem außerordentlichen Mitglied und dem Verein getroffenen Vereinbarung.' },
        ],
      },
    ],
  },
  {
    no: 6,
    title: 'Beiträge und Dienstleistungen',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Die ordentlichen Mitglieder – Ehrenmitglieder ausgenommen – sind verpflichtet, jährliche Beiträge an den Verein zu zahlen. Die Höhe der Beiträge, der Aufnahmegebühren und der Umlagen wird von der Mitgliederversammlung festgesetzt. Durch die Mitgliederversammlung können auch sonstige Dienstleistungen, die von den Mitgliedern zu erbringen sind, beschlossen werden. Einzelheiten regelt die Beitragsordnung des Vereins, die vom Vereinsausschuss beschlossen wird.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Die Beiträge der außerordentlichen Mitglieder werden durch besondere Vereinbarung zwischen dem außerordentlichen Mitglied und dem Vorstand des Vereins festgesetzt.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Die Abteilungen des Vereins sind berechtigt, zusätzlich Abteilungsbeiträge, Aufnahmegebühren und Umlagen zu erheben. Dazu bedarf es eines wirksamen Beschlusses der Abteilungsversammlung und der Genehmigung durch den Vorstand des Vereins. Im Übrigen gelten die entsprechenden Regelungen dieser Satzung und der Beitragsordnung.' },
        ],
      },
    ],
  },
  {
    no: 7,
    title: 'Rechte und Pflichten der Mitglieder',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Für die Mitglieder sind diese Satzung und die Ordnungen des Vereins sowie die Beschlüsse der Vereinsorgane verbindlich. Die Mitglieder sind verpflichtet, die Vereinsinteressen zu fördern und alles zu unterlassen, was dem Ansehen und dem Zweck des Vereins entgegensteht.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Jedes über 16 Jahre alte ordentliche Mitglied ist berechtigt, an der Willensbildung im Verein durch Ausübung des Antrags-, Diskussions- und Stimmrechts an Mitgliederversammlungen teilzunehmen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Jedes über 18 Jahre alte ordentliche Mitglied ist wahlbar für die zu besetzenden Vereinsämter.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Die ordentlichen Mitglieder sind berechtigt, an allen Veranstaltungen des Vereins teilzunehmen und die Einrichtungen des Vereins zu benutzen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '5.',
        blocks: [
          { type: 'p', text: 'Die Ausübung der Mitgliedschaftsrechte kann nicht übertragen werden.' },
        ],
      },
      {
        type: 'ziffer',
        n: '6.',
        blocks: [
          { type: 'p', text: 'Die außerordentlichen Mitglieder sind berechtigt, nach Maßgabe der vom Vorstand gefassten Beschlüsse bestimmte Einrichtungen des Vereins zu benutzen. Außerordentliche Mitglieder haben kein Stimmrecht und kein aktives und passives Wahlrecht. Es steht ihnen das Recht zu, an der Mitgliederversammlung teilzunehmen.' },
        ],
      },
    ],
  },
  {
    no: 8,
    title: 'Organe und ihre Willensbildung',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Die Organe des Vereins sind' },
          {
            type: 'dash',
            items: [
              'die Mitgliederversammlung',
              'der Vereinsausschuss',
              'der Vorstand.',
            ],
          },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Die Organe beschließen durch Abstimmungen und Wahlen. Jeder Stimmberechtigte hat nur eine Stimme.' },
          { type: 'p', text: 'Abgestimmt wird offen, es sei denn, ein Antrag auf geheime Abstimmung ist mit Mehrheit angenommen worden. Die Beschlüsse werden, soweit die Satzung nichts anderes bestimmt, mit einfacher Stimmenmehrheit der abgegebenen Stimmen gefasst. Stimmenthaltungen und ungültige Stimmen werden nicht mitgezählt.' },
          { type: 'p', text: 'Die Mitgliederversammlung ist ohne Rücksicht auf die Zahl der anwesenden Mitglieder beschlussfähig. Im Vereinsausschuss und im Vorstand ist Beschlussfähigkeit nur gegeben, wenn mehr als ein Drittel der Stimmberechtigten anwesend ist.' },
          { type: 'p', text: 'Wahlen werden geheim mit Stimmzetteln vorgenommen. Es kann offen gewählt werden, wenn kein in der Versammlung anwesendes Mitglied widerspricht. Gewählt ist, wer mehr als die Hälfte der Stimmen der anwesenden Stimmberechtigten erhalten hat. Wird eine solche Mehrheit bei der Wahl nicht erreicht, findet zwischen den beiden Bewerbern mit den meisten Stimmen eine Stichwahl statt, bei der die einfache Stimmenmehrheit entscheidet. Bei Stimmengleichheit entscheidet das Los.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Ziffer\u00a02 gilt für andere Gremien des Vereins, die nicht Organe sind entsprechend.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Über Versammlungen der Vereinsorgane sind Niederschriften zu fertigen, die vom Leiter der Versammlung und vom Protokollführer zu unterzeichnen sind und enthalten müssen:' },
          {
            type: 'dash',
            items: [
              'Ort und Tag der Versammlung',
              'Bezeichnung des Vorsitzenden und des Protokollführers',
              'die anwesenden Personen',
              'Feststellungen über die ordnungsgemäße Einberufung der Versammlung',
              'Feststellung der Tagesordnung mit Angaben darüber, ob, wann und wie diese ordnungsgemäß bekanntgemacht wurde, oder ob dies satzungsgemäß nicht zu erfolgen brauchte',
              'Feststellung der Beschlussfähigkeit, soweit für diese Vorschriften bestehen',
              'gestellte Anträge',
              'die gefassten Beschlüsse und vorgenommenen Wahlen, jeweils mit Angabe über die Art der Abstimmung und ihr (ziffernmäßig) genaues Ergebnis.',
            ],
          },
        ],
      },
    ],
  },
  {
    no: 9,
    title: 'Mitgliederversammlung',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Die ordentliche Mitgliederversammlung findet einmal jährlich im 1.\u00a0Kalenderhalbjahr statt.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Die Mitgliederversammlung ist vom 1.\u00a0Vorsitzenden, bei dessen Verhinderung vom stellvertretenden Vorsitzenden durch Rundschreiben unter Einhaltung einer Frist von 4\u00a0Wochen und unter Bekanntmachung der Tagesordnung, in der die Gegenstände der Beschlussfassung zu bezeichnen sind, einzuberufen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Die Mitgliederversammlung hat folgende Aufgaben:' },
          {
            type: 'dash',
            items: [
              'Entgegennahme der Jahresberichte des Vorstandes',
              'Entgegennahme der Berichte der Kassenprüfer',
              'Entlastung des Vorstandes',
              'Wahl des Vorstandes',
              'Wahl der Kassenprüfer',
              'Festsetzung der Beiträge, Aufnahmegebühren, Umlagen und sonstiger Dienstleistungspflichten gemäß §\u00a06 der Vereinssatzung',
              'Beratung und Beschlussfassung über gemäß nachfolgender Ziffer\u00a04 eingegangene bzw. vorliegende Anträge',
              'Entscheidung über Grundsatzfragen, die durch den Vereinsausschuss oder den Vorstand der Mitgliederversammlung zur Entscheidung vorgelegt werden',
              'Beschlussfassung über Satzungsänderungen und Auflösung des Vereins.',
            ],
          },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Anträge zur Mitgliederversammlung können vom Vorstand und jedem Mitglied gestellt werden. Sie müssen spätestens 2\u00a0Wochen vor der Mitgliederversammlung schriftlich mit Begründung beim 1.\u00a0Vorsitzenden eingereicht werden. Später eingehende Anträge können nur beraten und beschlossen werden, wenn mehr als die Hälfte der anwesenden stimmberechtigten Mitglieder die Dringlichkeit anerkennen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '5.',
        blocks: [
          { type: 'p', text: 'Beschlüsse über Satzungsänderungen erfordern eine Mehrheit von zwei Dritteln der abgegebenen Stimmen. Beschlüsse über die Auflösung des Vereins erfordern eine Mehrheit von drei Vierteln der abgegebenen Stimmen. In beiden Fällen werden Stimmenthaltungen und ungültige Stimmen nicht mitgezählt.' },
        ],
      },
    ],
  },
  {
    no: 10,
    title: 'Außerordentliche Mitgliederversammlungen',
    entries: [
      { type: 'p', text: 'Der Vorstand kann außerordentliche Mitgliederversammlungen einberufen. Der Vorstand ist dazu verpflichtet, wenn' },
      {
        type: 'dash',
        items: [
          'es das Interesse des Vereins erfordert',
          'die Einberufung von mindestens einem Viertel der stimmberechtigten Vereinsmitglieder unter Angabe des Zwecks und des Grundes gegenüber dem Vorstand schriftlich verlangt wird. In diesem Fall muss die Mitgliederversammlung innerhalb von 2\u00a0Monaten nach Eingang des Antrags stattfinden.',
        ],
      },
      { type: 'p', text: 'Die Einladung der Mitglieder zu einer außerordentlichen Mitgliederversammlung muss mindestens 2\u00a0Wochen vorher unter Angabe der Tagesordnung durch Rundschreiben erfolgen.' },
    ],
  },
  {
    no: 11,
    title: 'Vereinsausschuss',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Dem Vereinsausschuss gehören an:' },
          {
            type: 'abc',
            items: [
              { label: 'a)', text: 'die Mitglieder des Vorstands' },
              { label: 'b)', text: 'die Abteilungsleiter oder deren Stellvertreter' },
              { label: 'c)', text: 'die Jugendleiter der Abteilungen.' },
            ],
          },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Die Einberufung des Vereinsausschusses erfolgt durch den 1.\u00a0Vorsitzenden, bei dessen Verhinderung durch den stellvertretenden Vorsitzenden. Sind sowohl der 1.\u00a0Vorsitzende als auch der stellvertretende Vorsitzende verhindert, kann der Vereinsausschuss auch durch den Schatzmeister oder den Schriftführer einberufen werden. Die Einberufung geschieht nach Bedarf, jedoch mindestens vierteljährlich einmal.' },
          { type: 'p', text: 'Der Vereinsausschuss muss einberufen werden, wenn dies schriftlich von mindestens 4\u00a0Mitgliedern des Vereinsausschusses unter Angabe des Zwecks und der Gründe beantragt wird.' },
          { type: 'p', text: 'Der 1.\u00a0Vorsitzende oder der stellvertretende Vorsitzende, bei Verhinderung beider, der Schatzmeister oder der Schriftführer, leiten die Sitzungen des Vereinsausschusses.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Der Vereinsausschuss hat das Recht, Mitglieder des Vereinsausschusses, die nicht Mitglieder des Vorstands sind, von ihrem Amt abzuberufen. Die Abberufung eines Abteilungsleiters ist jedoch nur möglich, wenn mindestens zwei Drittel der anwesenden Mitglieder des Vereinsausschusses schriftlich zustimmen.' },
          { type: 'p', text: 'Der Vereinsausschuss hat weiter das Recht, vakant gebliebene oder vakant gewordene Vereinsämter bis zur nächsten Hauptversammlung kommissarisch durch Ernennung zu besetzen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Dem Vereinsausschuss obliegt:' },
          {
            type: 'abc',
            items: [
              { label: 'a)', text: 'die Beschlussfassung über die Ordnungen des Vereins' },
              { label: 'b)', text: 'die Beschlussfassung über die Gründung und Auflösung von Abteilungen' },
              { label: 'c)', text: 'die Zustimmung zu außergewöhnlichen Geschäften nach §\u00a012 Ziffer\u00a06 der Vereinssatzung' },
              { label: 'd)', text: 'Berufungen gegen Ausschlussbeschlüsse des Vorstandes' },
              { label: 'e)', text: 'die Beschlussfassung über gemeinsame Veranstaltungen geselliger und sportlicher Art' },
              { label: 'f)', text: 'gegenseitige Information zwischen den einzelnen Abteilungen und zwischen Abteilungen und Vorstand' },
              { label: 'g)', text: 'Besprechung und Beschlussfassung über Grundsatzfragen des Vereins.' },
            ],
          },
        ],
      },
    ],
  },
  {
    no: 12,
    title: 'Vorstand',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Den Vorstand bilden' },
          {
            type: 'abc',
            items: [
              { label: 'a)', text: 'der 1.\u00a0Vorsitzende' },
              { label: 'b)', text: 'der stellvertretende Vorsitzende' },
              { label: 'c)', text: 'der Schatzmeister' },
              { label: 'd)', text: 'der Schriftführer.' },
            ],
          },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Vorstand im Sinne des §\u00a026 BGB sind' },
          {
            type: 'abc',
            items: [
              { label: 'a)', text: 'der 1.\u00a0Vorsitzende' },
              { label: 'b)', text: 'der stellvertretende Vorsitzende' },
              { label: 'c)', text: 'der Schatzmeister.' },
            ],
          },
          { type: 'p', text: 'Der Verein wird gerichtlich und außergerichtlich durch je 2\u00a0der genannten Vorstandsmitglieder gemeinsam vertreten.' },
          { type: 'p', text: 'Im Innenverhältnis des Vereins darf der Schatzmeister seine Vertretungsmacht nur bei Verhinderung des 1.\u00a0Vorsitzenden oder des stellvertretenden Vorsitzenden ausüben.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Der Vorstand wird von der Mitgliederversammlung für die Dauer von 2\u00a0Jahren gewählt. Er bleibt bis zur satzungsgemäßen Neuwahl im Amt.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Bei vorzeitigem Ausscheiden eines Vorstandsmitglieds kann der Vorstand bis zur nächsten Mitgliederversammlung ein neues Mitglied kommissarisch berufen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '5.',
        blocks: [
          { type: 'p', text: 'Der Vorstand erledigt alle laufenden Vereinsangelegenheiten, insbesondere obliegt ihm die Verwaltung des Vereinsvermögens. Er ist für alle Aufgaben zuständig, die nicht durch die Satzung einem anderen Vereinsorgan zugewiesen sind.' },
          { type: 'p', text: 'Die Zuständigkeiten der einzelnen Vorstandsmitglieder können in einem Aufgabenverteilungsplan festgelegt werden.' },
        ],
      },
      {
        type: 'ziffer',
        n: '6.',
        blocks: [
          { type: 'p', text: 'Der Vorstand muss zu nachfolgenden außergewöhnlichen Geschäften die Genehmigung des Vereinsausschusses einholen:' },
          {
            type: 'dash',
            items: [
              'Erwerb, Veräußerung und Belastung von Grundstücken und Grundstücksrechten',
              'Aufnahme von Krediten, soweit sie die Höhe von 15.338,76\u00a0€ im Einzelfall übersteigen die Gewährung von Finanzkrediten',
              'Eingehung von Wechselverbindlichkeiten',
              'Erwerb und Veräußerung von Effekten',
              'Eingehung von Verbindlichkeiten aus Bürgschaft, Schuldbeitritt und Schuldübernahme',
              'Durchführung von Bauarbeiten (Neubauten, Umbauten) und Vornahme von Reparaturen an Mobilien und Immobilien, wenn die Kosten im Einzelfall 15.338,76\u00a0€ übersteigen',
              'Erwerb und Veräußerung von Mobilien im Einzelwert von mehr als 15.338,76\u00a0€',
              'Abschluss von Verträgen, die den Verein auf mehr als 1\u00a0Jahr binden oder zur Zahlung von mehr als 1.022,58\u00a0€ monatlich verpflichten.',
            ],
          },
        ],
      },
      {
        type: 'ziffer',
        n: '7.',
        blocks: [
          { type: 'p', text: 'Der Vorstand fasst seine Beschlüsse mit einfacher Mehrheit. Bei Stimmengleichheit entscheidet die Stimme des 1.\u00a0Vorsitzenden, bei dessen Abwesenheit, die seines Vertreters.' },
          { type: 'p', text: 'Der Vorstand ist beschlussfähig, wenn mehr als ein Drittel der Vorstandsmitglieder anwesend sind. Er ist aber nur beschlussfähig, wenn entweder der 1.\u00a0Vorsitzende oder der stellvertretende Vorsitzende anwesend ist.' },
        ],
      },
      {
        type: 'ziffer',
        n: '8.',
        blocks: [
          { type: 'p', text: 'Der Vorstand kann beschließen, dass für bestimmte Aufgabenbereiche Ausschüsse gebildet werden.' },
        ],
      },
      {
        type: 'ziffer',
        n: '9.',
        blocks: [
          { type: 'p', text: 'Der 1.\u00a0Vorsitzende und der stellvertretende Vorsitzende sind berechtigt, an den Sitzungen sämtlicher Ausschüsse und Abteilungen teilzunehmen und jederzeit Einblick in deren Tätigkeit zu nehmen und Auskünfte zu verlangen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '10.',
        blocks: [
          { type: 'p', text: 'Der Vorstand kann sich zur Besorgung der laufenden Geschäfte des Vereins auch haupt- oder nebenamtlich beschäftigter Personen bedienen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '11.',
        blocks: [
          { type: 'p', text: 'Der Vorstand hat das Recht, die Führung der Geschäfte der Abteilungen zu überwachen und gegebenenfalls durch Weisungen und Anordnungen einzugreifen.' },
        ],
      },
    ],
  },
  {
    no: 13,
    title: 'Ordnungen',
    entries: [
      { type: 'p', text: 'Zur Durchführung dieser Satzung kann sich der Verein eine Geschäftsordnung, eine Finanzordnung, eine Beitragsordnung, eine Ehrungsordnung sowie eine Jugendordnung geben. Mit Ausnahme der Geschäftsordnung, die von der Mitgliederversammlung zu beschließen ist, ist der Vereinsausschuss für den Erlass der Ordnungen zuständig.' },
    ],
  },
  {
    no: 14,
    title: 'Abteilungen',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Für die im Verein betriebenen Sportarten bestehen Abteilungen oder werden im Bedarfsfalle durch Beschluss des Vereinsausschusses gegründet.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Bei den im Verein gebildeten Abteilungen handelt es sich um unselbständige Unterorganisationen des Vereins, die auch nicht als jeweils eigener nicht rechtsfähiger Verein bewertet werden können.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Die Abteilungen werden durch den Abteilungsleiter, dessen Stellvertreter, den Kassenwart und den Jugendleiter, geleitet. Der Abteilungsleiter ist besonderer Vertreter gemäß §\u00a030 BGB.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Die Mitglieder der Abteilungsleitung werden in der Abteilungsversammlung gewählt. Die Abteilungsleitung ist gegenüber den Organen des Vereins verantwortlich.' },
        ],
      },
      {
        type: 'ziffer',
        n: '5.',
        blocks: [
          { type: 'p', text: 'Die Abteilungen verwalten die ihnen zugewiesenen Mittel sowie die eigenen Einnahmen selbständig. Sie dürfen Verbindlichkeiten nur für satzungsgemäße Zwecke im Rahmen der vorhandenen Mittel eingehen. Die Kassenführung kann jederzeit vom Vorstand geprüft werden.' },
        ],
      },
      {
        type: 'ziffer',
        n: '6.',
        blocks: [
          { type: 'p', text: 'Die Abteilungsversammlungen sind berechtigt, Abteilungsbeiträge, Aufnahmegebühren, Umlagen und Dienstleistungspflichten zu beschließen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '7.',
        blocks: [
          { type: 'p', text: 'Abteilungsleiter dürfen keine Dauerschuldverhältnisse und keine rechtsgeschäftlichen Verpflichtungen über einen Gegenstandswert von 511,29\u00a0€ eingehen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '8.',
        blocks: [
          { type: 'p', text: 'Das Vermögen der Abteilungen ist Eigentum des Vereins. Alle Einnahmen und Ausgaben der Abteilung sind ordnungsgemäß zu verbuchen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '9.',
        blocks: [
          { type: 'p', text: 'Die Abteilungen können sich eine Abteilungsordnung geben, die von der Abteilungsversammlung zu beschließen ist. Sie ist dem Vorstand zur Genehmigung vorzulegen.' },
        ],
      },
    ],
  },
  {
    no: 15,
    title: 'Strafbestimmungen',
    entries: [
      { type: 'p', text: 'Der Vorstand kann folgende Ordnungsmaßnahmen gegen sämtliche Mitglieder des Vereins verhängen, wenn sie gegen die Satzung oder die Ordnungen des Vereins verstoßen oder wenn sie das Ansehen, die Ehre oder das Vermögen des Vereins schädigen.' },
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Verweis' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Zeitlich begrenztes Verbot der Teilnahme am Sportbetrieb und an Veranstaltungen des Vereins' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Ausschluss gem. §\u00a05 Ziffer\u00a03 der Vereinssatzung.' },
        ],
      },
    ],
  },
  {
    no: 16,
    title: 'Kassenprüfer',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Die Mitgliederversammlung wählt aus dem Kreis der stimmberechtigten volljährigen Mitglieder mindestens 2\u00a0Kassenprüfer, die weder dem Vorstand noch dem Vereinsausschuss angehören dürfen. Die Abteilungen verfahren entsprechend.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Die Kassenprüfer prüfen die Ordnungsmäßigkeit der Buchführung und der Belege des Vereins, die Kassenführung der Abteilungen sowie sonstiger Kassen sachlich und rechnerisch und bestätigen dies durch ihre Unterschrift. Der Mitgliederversammlung ist hierüber zu berichten.' },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Bei vorgefundenen Mängeln müssen die Kassenprüfer zuvor dem Vorstand berichten.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Bei ordnungsgemäßer Führung der Kassengeschäfte beantragen die Kassenprüfer die Entlastung.' },
        ],
      },
    ],
  },
  {
    no: 17,
    title: 'Auflösung des Vereins',
    entries: [
      {
        type: 'ziffer',
        n: '1.',
        blocks: [
          { type: 'p', text: 'Die Auflösung des Vereins kann nur in einer außerordentlichen Mitgliederversammlung beschlossen werden mit dem einzigen Tagesordnungspunkt „Auflösung des Vereins“.' },
        ],
      },
      {
        type: 'ziffer',
        n: '2.',
        blocks: [
          { type: 'p', text: 'Die Einberufung einer solchen Mitgliederversammlung darf nur erfolgen, wenn es' },
          {
            type: 'abc',
            items: [
              { label: 'a)', text: 'der Vorstand mit einer Mehrheit von drei Vierteln aller seiner Mitglieder beschlossen hat oder' },
              { label: 'b)', text: 'von zwei Dritteln der stimmberechtigten Mitglieder des Vereins schriftlich gefordert wurde.' },
            ],
          },
        ],
      },
      {
        type: 'ziffer',
        n: '3.',
        blocks: [
          { type: 'p', text: 'Die Auflösung des Vereins kann nur mit einer Mehrheit von drei Vierteln der erschienenen stimmberechtigten Mitglieder beschlossen werden. Die Abstimmung ist namentlich vorzunehmen.' },
        ],
      },
      {
        type: 'ziffer',
        n: '4.',
        blocks: [
          { type: 'p', text: 'Für den Fall der Auflösung bestellt die Mitgliederversammlung 2\u00a0Liquidatoren, die die Geschäfte des Vereins abzuwickeln haben.' },
        ],
      },
      {
        type: 'ziffer',
        n: '5.',
        blocks: [
          { type: 'p', text: 'Bei Auflösung oder Aufhebung des Vereins oder bei Wegfall steuerbegünstigter Zwecke fällt das Vermögen des Vereins an eine juristische Person des öffentlichen Rechts oder eine andere steuerbegünstigte Körperschaft zwecks Verwendung für die Förderung des Sports.' },
        ],
      },
    ],
  },
  {
    no: 18,
    title: 'Gerichtsstand',
    entries: [
      { type: 'p', text: 'Gerichtsstand für alle Streitigkeiten aus dieser Satzung und aus ihren abgeleiteten Ansprüchen ist Stuttgart.' },
    ],
  },
  {
    no: 19,
    title: 'Inkrafttreten',
    entries: [
      { type: 'p', text: 'Diese Satzung wurde in der Mitgliederversammlung am 10.\u00a06.\u00a02011 beschlossen und ersetzt die bisherige Satzung vom 27.\u00a06.\u00a02008. Sie tritt mit ihrer Eintragung ins Vereinsregister in Kraft.' },
    ],
  },
];
