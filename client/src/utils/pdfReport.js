import { jsPDF } from 'jspdf';

export function downloadTestResultPdf({ user, test, attempt, rank, totalParticipants }) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header Banner (Navy Blue + Orange accent)
  doc.setFillColor(15, 37, 87);
  doc.rect(0, 0, pageWidth, 88, 'F');
  doc.setFillColor(249, 115, 22);
  doc.rect(0, 88, pageWidth, 5, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('AP CONSTABLE 2027 – MOCK TEST REPORT', 40, 40);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Your Preparation. Your Practice. Your Selection.', 40, 60);
  doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth - 190, 60);

  // Candidate & Test Info
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(`Test: ${test?.title || 'Mock Test'}`, 40, 125);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text(`Candidate: ${user?.name || 'Student'} (${user?.email || ''})`, 40, 145);
  doc.text(`District: ${user?.district || 'Andhra Pradesh'}   |   Category: ${user?.target_category || 'OC'}`, 40, 162);
  doc.text(`Submitted At: ${attempt?.submitted_at || ''}`, 40, 179);

  // Summary Boxes
  const mins = Math.floor((attempt?.time_taken_seconds || 0) / 60);
  const secs = (attempt?.time_taken_seconds || 0) % 60;
  const summaryRows = [
    ['Total Marks Scored', `${attempt?.total_marks_scored} / ${attempt?.max_marks}`],
    ['Accuracy Percentage', `${attempt?.accuracy_percent}%`],
    ['Correct Answers', `${attempt?.correct_count}`],
    ['Incorrect Answers', `${attempt?.incorrect_count}`],
    ['Unattempted Questions', `${attempt?.unattempted_count}`],
    ['Time Taken', `${mins}m ${secs}s`],
    ['Rank', rank ? `#${rank} out of ${totalParticipants}` : 'Disabled / Practice']
  ];

  let y = 205;
  doc.setFillColor(241, 245, 249);
  doc.rect(40, y, pageWidth - 80, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.text('Performance Metric', 52, y + 16);
  doc.text('Value', 340, y + 16);
  y += 24;

  doc.setFont('helvetica', 'normal');
  for (const [label, val] of summaryRows) {
    doc.setDrawColor(226, 232, 240);
    doc.line(40, y + 22, pageWidth - 40, y + 22);
    doc.text(label, 52, y + 15);
    doc.setFont('helvetica', 'bold');
    doc.text(String(val), 340, y + 15);
    doc.setFont('helvetica', 'normal');
    y += 22;
  }

  // Subject Breakdown Table
  y += 24;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Subject-Wise Breakdown', 40, y);
  y += 12;

  doc.setFillColor(15, 37, 87);
  doc.rect(40, y, pageWidth - 80, 22, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9.5);
  doc.text('Subject', 50, y + 14);
  doc.text('Total', 270, y + 14);
  doc.text('Correct', 325, y + 14);
  doc.text('Wrong', 385, y + 14);
  doc.text('Marks', 440, y + 14);
  doc.text('Accuracy', 498, y + 14);
  y += 22;

  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'normal');

  const breakdown = attempt?.subject_breakdown || {};
  for (const [subj, s] of Object.entries(breakdown)) {
    if (y > 760) {
      doc.addPage();
      y = 45;
    }
    doc.setDrawColor(226, 232, 240);
    doc.line(40, y + 20, pageWidth - 40, y + 20);
    doc.text(subj.slice(0, 34), 50, y + 14);
    doc.text(String(s.total), 275, y + 14);
    doc.text(String(s.correct), 332, y + 14);
    doc.text(String(s.incorrect), 392, y + 14);
    doc.text(String(s.marks), 445, y + 14);
    doc.text(`${s.accuracy}%`, 502, y + 14);
    y += 20;
  }

  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('AP CONSTABLE 2027 | Developed by B Phaneendra Satya', 40, pageHeight - 28);

  doc.save(`AP-Constable-2027-Result-${attempt?.id || 'Report'}.pdf`);
}
