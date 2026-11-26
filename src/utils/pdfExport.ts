import { jsPDF } from 'jspdf';
import {
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
  STUDY_FLASHCARDS,
  STUDY_NOTEBOOK_UNITS
} from '../data/lessonContent';

const ATTRIBUTION_FOOTER =
  '© 2026 Prof.ssa Cinzia Scala · Laboratorio di Tecnologia · Licenza Creative Commons CC BY-NC-SA 4.0';

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN_X = 16;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const TOP_Y = 18;
const BOTTOM_LIMIT = 278;

function sanitizePdfText(raw: string): string {
  return raw
    .replace(/→/g, '->')
    .replace(/↔/g, '<->')
    .replace(/₂/g, '2')
    .replace(/₃/g, '3')
    .replace(/’|‘/g, "'")
    .replace(/“|”/g, '"')
    .replace(/–|—/g, '-')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/×/g, 'x')
    .replace(/€|€/g, 'EUR');
}

function addAllPageFooters(doc: jsPDF): void {
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(203, 213, 225); // slate-300
    doc.setLineWidth(0.3);
    doc.line(MARGIN_X, 283, PAGE_WIDTH - MARGIN_X, 283);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139); // slate-500
    doc.text(sanitizePdfText(ATTRIBUTION_FOOTER), MARGIN_X, 288);
    doc.text(`Pagina ${i} di ${totalPages}`, PAGE_WIDTH - MARGIN_X, 288, {
      align: 'right'
    });
  }
}

function drawDocumentBanner(
  doc: jsPDF,
  eyebrow: string,
  title: string,
  subtitle: string
): number {
  doc.setFillColor(29, 78, 216); // blue-700
  doc.rect(0, 0, PAGE_WIDTH, 4, 'F');

  let y = TOP_Y;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(29, 78, 216);
  doc.text(sanitizePdfText(eyebrow.toUpperCase()), MARGIN_X, y);
  y += 6.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(15, 23, 42); // slate-900
  const titleLines = doc.splitTextToSize(sanitizePdfText(title), CONTENT_WIDTH) as string[];
  doc.text(titleLines, MARGIN_X, y);
  y += titleLines.length * 7 + 1.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105); // slate-600
  const subLines = doc.splitTextToSize(sanitizePdfText(subtitle), CONTENT_WIDTH) as string[];
  doc.text(subLines, MARGIN_X, y);
  y += subLines.length * 4.5 + 4;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y);
  return y + 7;
}

export function downloadDispensaPdf(
  studentNotes?: Record<string, string>,
  checkedPoints?: Record<string, boolean>
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  let y = drawDocumentBanner(
    doc,
    'Laboratorio di Tecnologia · Dispensa di Studio',
    "L'Energia Elettrica: dalla Centrale a Casa",
    'Schede di ripasso, schemi di trasformazione energetica, glossario essenziale e domande di preparazione orale.'
  );

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > BOTTOM_LIMIT) {
      doc.addPage();
      y = TOP_Y;
    }
  };

  const drawSectionHeading = (label: string) => {
    ensureSpace(14);
    doc.setFillColor(241, 245, 249); // slate-100
    doc.roundedRect(MARGIN_X, y - 4.5, CONTENT_WIDTH, 8.5, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizePdfText(label), MARGIN_X + 3, y + 1.2);
    y += 9;
  };

  // 1. Study Chapters
  STUDY_NOTEBOOK_UNITS.forEach((unit) => {
    drawSectionHeading(`${unit.chapterNumber}: ${unit.title}`);

    // Key formula box
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    const formulaText = sanitizePdfText(`Schema chiave: ${unit.keyFormula}`);
    const formulaLines = doc.splitTextToSize(formulaText, CONTENT_WIDTH - 6) as string[];
    const formulaH = formulaLines.length * 4.2 + 4;
    ensureSpace(formulaH + 4);
    doc.setFillColor(239, 246, 255); // blue-50
    doc.setDrawColor(191, 219, 254); // blue-200
    doc.roundedRect(MARGIN_X, y, CONTENT_WIDTH, formulaH, 1.5, 1.5, 'FD');
    doc.setTextColor(30, 64, 175); // blue-800
    doc.text(formulaLines, MARGIN_X + 3, y + 4.3);
    y += formulaH + 4;

    // Study points
    unit.points.forEach((pt, index) => {
      const prefix = checkedPoints?.[pt.id] ? '[OK] ' : `${index + 1}. `;
      const heading = sanitizePdfText(`${prefix}${pt.label}`);
      const body = sanitizePdfText(pt.text);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      const headLines = doc.splitTextToSize(heading, CONTENT_WIDTH - 4) as string[];

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const bodyLines = doc.splitTextToSize(body, CONTENT_WIDTH - 4) as string[];

      const blockH = headLines.length * 4.5 + bodyLines.length * 4.2 + 3.5;
      ensureSpace(blockH);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(headLines, MARGIN_X + 2, y);
      y += headLines.length * 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85); // slate-700
      doc.text(bodyLines, MARGIN_X + 2, y);
      y += bodyLines.length * 4.2 + 3;
    });

    // Remember box
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const remLines = doc.splitTextToSize(
      sanitizePdfText(`Da ricordare: ${unit.rememberBox}`),
      CONTENT_WIDTH - 6
    ) as string[];
    const remH = remLines.length * 4.2 + 5;
    ensureSpace(remH + 4);
    doc.setFillColor(255, 251, 235); // amber-50
    doc.setDrawColor(253, 230, 138); // amber-200
    doc.roundedRect(MARGIN_X, y, CONTENT_WIDTH, remH, 1.5, 1.5, 'FD');
    doc.setTextColor(120, 53, 15); // amber-900
    doc.text(remLines, MARGIN_X + 3, y + 4.5);
    y += remH + 4;

    // Student notes if filled
    const note = studentNotes?.[unit.id]?.trim();
    if (note) {
      const noteLines = doc.splitTextToSize(
        sanitizePdfText(`Appunti personali: ${note}`),
        CONTENT_WIDTH - 6
      ) as string[];
      const noteH = noteLines.length * 4.2 + 5;
      ensureSpace(noteH + 4);
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(MARGIN_X, y, CONTENT_WIDTH, noteH, 1.5, 1.5, 'FD');
      doc.setTextColor(51, 65, 85);
      doc.text(noteLines, MARGIN_X + 3, y + 4.5);
      y += noteH + 5;
    } else {
      y += 3;
    }
  });

  // 2. Glossary
  drawSectionHeading('Glossario Essenziale dei Termini Tecnici');
  GLOSSARY_TERMS.forEach((item) => {
    const titleStr = sanitizePdfText(
      item.referenceValue ? `${item.term} (${item.referenceValue})` : item.term
    );
    const defStr = sanitizePdfText(item.simpleDefinition);
    const anaStr = sanitizePdfText(`Analogia: ${item.analogy}`);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    const titleLines = doc.splitTextToSize(titleStr, CONTENT_WIDTH - 4) as string[];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const defLines = doc.splitTextToSize(defStr, CONTENT_WIDTH - 4) as string[];
    const anaLines = doc.splitTextToSize(anaStr, CONTENT_WIDTH - 4) as string[];

    const blockH =
      titleLines.length * 4.5 + defLines.length * 4 + anaLines.length * 4 + 4.5;
    ensureSpace(blockH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(29, 78, 216);
    doc.text(titleLines, MARGIN_X + 2, y);
    y += titleLines.length * 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(30, 41, 59);
    doc.text(defLines, MARGIN_X + 2, y);
    y += defLines.length * 4;

    doc.setFont('helvetica', 'italic');
    doc.setTextColor(71, 85, 105);
    doc.text(anaLines, MARGIN_X + 2, y);
    y += anaLines.length * 4 + 3.5;
  });

  // 3. Flashcards
  drawSectionHeading('Allenamento Orale: Domande Rapide di Ripasso');
  STUDY_FLASHCARDS.forEach((fc, idx) => {
    const qStr = sanitizePdfText(`${idx + 1}. ${fc.question}`);
    const aStr = sanitizePdfText(`Risposta: ${fc.answer}`);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    const qLines = doc.splitTextToSize(qStr, CONTENT_WIDTH - 4) as string[];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const aLines = doc.splitTextToSize(aStr, CONTENT_WIDTH - 4) as string[];

    const blockH = qLines.length * 4.4 + aLines.length * 4.1 + 4;
    ensureSpace(blockH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    doc.text(qLines, MARGIN_X + 2, y);
    y += qLines.length * 4.4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(51, 65, 85);
    doc.text(aLines, MARGIN_X + 2, y);
    y += aLines.length * 4.1 + 3.5;
  });

  addAllPageFooters(doc);
  doc.save('Dispensa-Energia-Elettrica.pdf');
}

export function downloadVerificaPdf(includeSolutions: boolean): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const title = includeSolutions
    ? 'Verifica Finale: Energia Elettrica (Griglia Soluzioni Docente)'
    : 'Verifica di Tecnologia: Centrale Elettrica, Rete e Consumi';

  const subtitle = includeSolutions
    ? 'Versione riservata al docente con risposte esatte evidenziate e spiegazione didattica.'
    : 'Leggi con attenzione ogni domanda e segna con una X una sola risposta tra le opzioni A, B, C, D.';

  let y = drawDocumentBanner(
    doc,
    includeSolutions
      ? 'Laboratorio di Tecnologia · Chiave di Correzione'
      : 'Laboratorio di Tecnologia · Verifica Scritta',
    title,
    subtitle
  );

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > BOTTOM_LIMIT) {
      doc.addPage();
      y = TOP_Y;
    }
  };

  if (!includeSolutions) {
    // Student name / class / date box
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(MARGIN_X, y, CONTENT_WIDTH, 16, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    doc.text('Nome e Cognome: ______________________________________', MARGIN_X + 4, y + 6.5);
    doc.text('Classe: _________', MARGIN_X + 125, y + 6.5);
    doc.text('Data: _______________', MARGIN_X + 4, y + 12.8);
    doc.text('Punteggio: ______ / 10', MARGIN_X + 125, y + 12.8);
    y += 22;
  } else {
    // Quick summary answer grid
    const letters = ['A', 'B', 'C', 'D'];
    const summaryText = QUIZ_QUESTIONS.map(
      (q, idx) => `${idx + 1}:${letters[q.correctIndex]}`
    ).join('   |   ');

    doc.setFillColor(236, 253, 245); // emerald-50
    doc.setDrawColor(167, 243, 208); // emerald-200
    doc.roundedRect(MARGIN_X, y, CONTENT_WIDTH, 12, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(6, 95, 70);
    doc.text('Griglia rapida risposte esatte:', MARGIN_X + 4, y + 4.8);
    doc.setFont('courier', 'bold');
    doc.text(summaryText, MARGIN_X + 4, y + 9.5);
    y += 18;
  }

  const optionLetters = ['A', 'B', 'C', 'D'];

  QUIZ_QUESTIONS.forEach((q, qIndex) => {
    const qHeader = sanitizePdfText(`Domanda ${qIndex + 1} (${q.topic})`);
    const qBody = sanitizePdfText(q.question);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    const qLines = doc.splitTextToSize(qBody, CONTENT_WIDTH - 4) as string[];

    const optionLayouts = q.options.map((opt, optIdx) => {
      const isRight = includeSolutions && optIdx === q.correctIndex;
      const prefix = includeSolutions
        ? isRight
          ? `[X] ${optionLetters[optIdx]}) `
          : `[ ] ${optionLetters[optIdx]}) `
        : `[ ] ${optionLetters[optIdx]}) `;
      doc.setFont('helvetica', isRight ? 'bold' : 'normal');
      doc.setFontSize(9);
      const lines = doc.splitTextToSize(
        sanitizePdfText(prefix + opt),
        CONTENT_WIDTH - 10
      ) as string[];
      return { lines, isRight };
    });

    let explanationLines: string[] = [];
    if (includeSolutions) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      explanationLines = doc.splitTextToSize(
        sanitizePdfText(`Spiegazione: ${q.explanation}`),
        CONTENT_WIDTH - 8
      ) as string[];
    }

    const totalBlockH =
      5 +
      qLines.length * 4.6 +
      optionLayouts.reduce((sum, item) => sum + item.lines.length * 4.2 + 1.5, 0) +
      (includeSolutions ? explanationLines.length * 4 + 6 : 0) +
      6;

    ensureSpace(totalBlockH);

    // Topic tag
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(29, 78, 216);
    doc.text(qHeader.toUpperCase(), MARGIN_X, y);
    y += 4.5;

    // Question text
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(15, 23, 42);
    doc.text(qLines, MARGIN_X, y);
    y += qLines.length * 4.6 + 1.5;

    // Options
    optionLayouts.forEach(({ lines, isRight }) => {
      doc.setFont('helvetica', isRight ? 'bold' : 'normal');
      doc.setFontSize(9);
      if (isRight) {
        doc.setTextColor(6, 95, 70); // emerald-800
      } else {
        doc.setTextColor(51, 65, 85);
      }
      doc.text(lines, MARGIN_X + 4, y);
      y += lines.length * 4.2 + 1.5;
    });

    if (includeSolutions && explanationLines.length > 0) {
      const boxH = explanationLines.length * 4 + 4;
      doc.setFillColor(239, 246, 255);
      doc.setDrawColor(191, 219, 254);
      doc.roundedRect(MARGIN_X + 2, y, CONTENT_WIDTH - 4, boxH, 1.2, 1.2, 'FD');
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 58, 138);
      doc.text(explanationLines, MARGIN_X + 5, y + 4);
      y += boxH + 3;
    }

    // Divider line
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.line(MARGIN_X, y + 1, PAGE_WIDTH - MARGIN_X, y + 1);
    y += 6;
  });

  addAllPageFooters(doc);
  doc.save(
    includeSolutions
      ? 'Verifica-Energia-Elettrica-Soluzioni-Docente.pdf'
      : 'Verifica-Energia-Elettrica-Studenti.pdf'
  );
}
