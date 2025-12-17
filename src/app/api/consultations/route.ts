import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const consultationsFilePath = path.join(process.cwd(), 'consultations.json');

export async function POST(request: NextRequest) {
  try {
    const consultationData = await request.json();

    // Read existing consultations
    let consultations = [];
    if (fs.existsSync(consultationsFilePath)) {
      const fileContent = fs.readFileSync(consultationsFilePath, 'utf-8');
      consultations = JSON.parse(fileContent);
    }

    // Add new consultation with timestamp
    const newConsultation = {
      id: Date.now().toString(),
      ...consultationData,
      submittedAt: new Date().toISOString(),
    };

    consultations.push(newConsultation);

    // Write back to file
    fs.writeFileSync(consultationsFilePath, JSON.stringify(consultations, null, 2));

    return NextResponse.json({
      success: true,
      message: 'Consultation booked successfully',
      id: newConsultation.id
    });
  } catch (error) {
    console.error('Error saving consultation:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to book consultation' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    if (!fs.existsSync(consultationsFilePath)) {
      return NextResponse.json([]);
    }

    const fileContent = fs.readFileSync(consultationsFilePath, 'utf-8');
    const consultations = JSON.parse(fileContent);

    return NextResponse.json(consultations);
  } catch (error) {
    console.error('Error reading consultations:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to retrieve consultations' },
      { status: 500 }
    );
  }
}
