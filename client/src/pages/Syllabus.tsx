import React from 'react';
import { Download, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Import PDF files
import dataStructurePdf from '@/assets/pdfs/313301-DATA_STRUCTURE_USING_C.pdf';
import databasePdf from '@/assets/pdfs/313302-DATABASE_MANAGEMENT_SYSTEM.pdf';
import digitalTechniquesPdf from '@/assets/pdfs/313303-DIGITAL_TECHNIQUES.pdf';
import oopPdf from '@/assets/pdfs/313304-OBJECT_ORIENTED_PROGRAMMING_USING_CPP.pdf';
import computerGraphicsPdf from '@/assets/pdfs/313001-COMPUTER_GRAPHICS.pdf';
import constitutionPdf from '@/assets/pdfs/313002-ESSENCE_OF_INDIAN_CONSTITUTION.pdf';

const subjects = [
  { name: 'DATA STRUCTURE USING C', code: '313301', pdfUrl: dataStructurePdf },
  { name: 'DATABASE MANAGEMENT SYSTEM', code: '313302', pdfUrl: databasePdf },
  { name: 'DIGITAL TECHNIQUES', code: '313303', pdfUrl: digitalTechniquesPdf },
  { name: 'OBJECT-ORIENTED PROGRAMMING USING C++', code: '313304', pdfUrl: oopPdf },
  { name: 'COMPUTER GRAPHICS', code: '313001', pdfUrl: computerGraphicsPdf },
  { name: 'ESSENCE OF INDIAN CONSTITUTION', code: '313002', pdfUrl: constitutionPdf }
];

const Syllabus: React.FC = () => {
  const handleDownload = (subjectName: string, subjectCode: string, pdfUrl: string) => {
    // Create a temporary link element and trigger download
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `${subjectCode}-${subjectName.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center" data-testid="text-page-title">
        MSBTE 3rd SEM Syllabus
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg font-semibold mb-2" data-testid={`text-subject-name-${index}`}>
                    {subject.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground font-mono">
                    {subject.code}
                  </p>
                </div>
                <BookOpen className="w-8 h-8 text-blue-600 flex-shrink-0 ml-2" />
              </div>
            </CardHeader>
            
            <CardContent>
              <Button 
                onClick={() => handleDownload(subject.name, subject.code, subject.pdfUrl)}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
                data-testid={`button-download-${index}`}
              >
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Syllabus;