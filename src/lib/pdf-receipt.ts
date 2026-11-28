// ==============================================================================
// LOHWS Official Donation Receipt Generator (PDFKit)
// ==============================================================================

import PDFDocument from 'pdfkit';

export interface ReceiptData {
  serialNumber: string;
  donorName: string;
  donorPhone: string;
  donorEmail?: string | null;
  donorPan?: string | null;
  amount: number;
  paymentMethod: string;
  transactionId?: string | null;
  date: Date;
  causeOrCampaign?: string;
}

export async function generateDonationReceiptBuffer(data: ReceiptData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    const buffers: Buffer[] = [];

    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.on('error', reject);

    // Header Branding
    doc.rect(40, 40, 515, 85).fill('#fff4ee');
    doc.fillColor('#e8562a').fontSize(18).text('LIGHT OF HUMAN WELFARE SOCIETY (LOHWS)', 55, 52, { bold: true } as any);
    doc.fillColor('#1c120d').fontSize(9).text('सेवा ही धर्म • Registered NGO (Madhya Pradesh)', 55, 75);
    doc.fillColor('#4b5563').fontSize(9).text('REGD. NO.: 04/14/01/19962 | SOCIETY PAN: AABAL8461L', 55, 88);
    doc.text('PNB VFJ Branch Jabalpur | A/C: 3243000100142903 | IFSC: PUNB0324300', 55, 101);
    doc.text('Helplines: +91 90392 16040, +91 79998 54880 | Website: lohws.org', 55, 114);

    // Receipt Meta
    doc.moveDown(4);
    doc.fillColor('#1c120d').fontSize(16).text('OFFICIAL DONATION RECEIPT', { align: 'center', underline: true });
    doc.moveDown();

    const startY = 175;
    doc.fontSize(11).fillColor('#1f2937');
    
    // Key Details Grid
    doc.text(`Receipt No: ${data.serialNumber}`, 55, startY);
    doc.text(`Date: ${data.date.toLocaleDateString('en-IN')}`, 380, startY);

    doc.text(`Donor Name: ${data.donorName}`, 55, startY + 25);
    doc.text(`Contact: ${data.donorPhone}`, 380, startY + 25);

    if (data.donorPan) {
      doc.text(`PAN: ${data.donorPan}`, 55, startY + 50);
    }
    doc.text(`Payment Mode: ${data.paymentMethod}`, 380, startY + 50);

    if (data.transactionId) {
      doc.text(`Transaction Ref: ${data.transactionId}`, 55, startY + 75);
    }

    // Amount Box
    doc.rect(55, startY + 110, 485, 45).fill('#0f766e');
    doc.fillColor('#ffffff').fontSize(14).text(`Contribution Amount: INR ₹${data.amount.toLocaleString('en-IN')} /-`, 75, startY + 124, { bold: true } as any);

    // Terms & Acknowledgment Note
    doc.fillColor('#4b5563').fontSize(9).text(
      'Thank you for your noble contribution toward helping underprivileged children, medical patients, and winter relief drives in Jabalpur. This contribution is utilized in strict accordance with the society charter.',
      55,
      startY + 180,
      { width: 485, align: 'justify' }
    );

    // Signature Area
    const signY = startY + 260;
    doc.fillColor('#1c120d').fontSize(10);
    doc.text('Authorized Signatory', 380, signY);
    doc.text('Mr. Santosh Paraste (Founder)', 380, signY + 15);
    doc.text('Light of Human Welfare Society', 380, signY + 30);

    doc.end();
  });
}
