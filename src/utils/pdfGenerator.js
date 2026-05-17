import { jsPDF } from 'jspdf';

function extractQualificationFromBio(bio = ''){
  // try to match common qualifications from bio text
  const qMatch = bio.match(/(PhD|Ph\.D|M(?:\.Sc|Sc)|MBBS|B(?:\.Sc|Sc)|M(?:\.Tech|Tech)|MCA|B(?:\.Tech|Tech)|MBA|Doctor)/i);
  return qMatch ? qMatch[0].replace(/\./g,'') : null;
}

function safe(val, fallback='N/A'){
  return val === undefined || val === null || String(val).trim() === '' ? fallback : val;
}

export function generateResumePDF(tutor = {}){
  try {
    const name = safe(tutor.name, 'Unknown');
    const subject = safe(tutor.subject, 'N/A');
    const qualification = safe(tutor.qualification, extractQualificationFromBio(tutor.bio) || 'N/A');
    const experience = (tutor.experience !== undefined && tutor.experience !== null) ? `${tutor.experience} years` : 'N/A';
    const specialization = (Array.isArray(tutor.tags) && tutor.tags.length) ? tutor.tags.join(', ') : safe(tutor.specialization, 'N/A');
    const location = safe(tutor.location, 'N/A');
    const rating = (tutor.rating !== undefined && tutor.rating !== null) ? Number(tutor.rating).toFixed(1) : 'N/A';
    const bio = safe(tutor.bio, '');

    // Auto-generated summary paragraph using available data (no hard-coded tutor text)
    const summaryParts = [];
    if (qualification && qualification !== 'N/A') summaryParts.push(`${qualification}`);
    if (subject && subject !== 'N/A') summaryParts.push(`specializes in ${subject}`);
    if (specialization && specialization !== 'N/A') summaryParts.push(`areas: ${specialization}`);
    if (tutor.experience !== undefined && tutor.experience !== null) summaryParts.push(`${tutor.experience} years of experience`);
    if (location && location !== 'N/A') summaryParts.push(`based in ${location}`);
    if (rating && rating !== 'N/A') summaryParts.push(`rated ${rating}/5`);

    const summary = `${name} — ${summaryParts.join(', ')}. ${bio}`.trim();

    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const margin = 40;
    let cursorY = 60;

    doc.setFont('helvetica');
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text(name, margin, cursorY);

    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    cursorY += 22;

    // small info block
    doc.setFontSize(11);
    doc.text(`Subject / Expertise: ${subject}`, margin, cursorY);
    cursorY += 16;
    doc.text(`Qualification: ${qualification}`, margin, cursorY);
    cursorY += 16;
    doc.text(`Experience: ${experience}`, margin, cursorY);
    cursorY += 16;
    doc.text(`Specialization: ${specialization}`, margin, cursorY);
    cursorY += 16;
    doc.text(`Location: ${location}`, margin, cursorY);
    cursorY += 16;
    doc.text(`Rating: ${rating}/5`, margin, cursorY);
    cursorY += 26;

    // Summary (wrap text)
    doc.setFontSize(12);
    const splitSummary = doc.splitTextToSize(summary, 520);
    doc.text(splitSummary, margin, cursorY);

    // Footer / small note
    const fileName = `${name.replace(/\s+/g, '_')}_Resume.pdf`;
    doc.save(fileName);
  } catch (err) {
    // graceful fail: log and alert user minimally
    // avoid throwing so UI remains responsive
    // eslint-disable-next-line no-console
    console.error('PDF generation failed', err);
    alert('Unable to generate resume PDF. Please try again.');
  }
}

export default generateResumePDF;