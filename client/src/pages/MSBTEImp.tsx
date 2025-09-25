import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Eye, Download, User } from 'lucide-react';

// Import PDF files
import dmsPdf from '@/assets/pdfs/DMS_22319_Important_Questions.pdf';
import dsuPdf from '@/assets/pdfs/DSU_22317_Important_Questions.pdf';
import dtePdf from '@/assets/pdfs/DTE_22320_Important_Questions.pdf';
import oopPdf from '@/assets/pdfs/OOP_22316_Important_Questions.pdf';

const MSBTEImp: React.FC = () => {
  const subjects = [
    {
      id: 'dms-22319',
      code: '22319',
      title: 'Database Management System (DMS)',
      shortName: 'DMS',
      pdfUrl: dmsPdf,
      uploadedBy: 'Tanmay Chaudhari'
    },
    {
      id: 'dsu-22317',
      code: '22317', 
      title: 'Data Structure using C (DSU)',
      shortName: 'DSU',
      pdfUrl: dsuPdf,
      uploadedBy: 'Tanmay Chaudhari'
    },
    {
      id: 'dte-22320',
      code: '22320',
      title: 'Digital Techniques (DTE)',
      shortName: 'DTE', 
      pdfUrl: dtePdf,
      uploadedBy: 'Tanmay Chaudhari'
    },
    {
      id: 'oop-22316',
      code: '22316',
      title: 'Object Oriented Programming using C++ (OOP)',
      shortName: 'OOP',
      pdfUrl: oopPdf,
      uploadedBy: 'Tanmay Chaudhari'
    }
  ];

  const handleView = (pdfUrl: string) => {
    window.open(pdfUrl, '_blank');
  };

  const handleDownload = (pdfUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = fileName;
    link.click();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6" data-testid="text-page-title">
        MSBTE Important Questions & Answers
      </h1>
      
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Semester 3</h2>
        <p className="text-muted-foreground">
          Important questions and model answers for MSBTE Semester 3 subjects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjects.map((subject) => (
          <Card key={subject.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                {subject.title}
              </CardTitle>
              <div className="text-sm text-muted-foreground">
                Subject Code: {subject.code}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden">
                <iframe 
                  src={subject.pdfUrl}
                  className="w-full h-full border-0"
                  title={subject.title}
                />
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="w-4 h-4" />
                <span>Uploaded by {subject.uploadedBy}</span>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  onClick={() => handleView(subject.pdfUrl)}
                  className="flex-1"
                  data-testid={`button-view-${subject.id}`}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View PDF
                </Button>
                <Button 
                  onClick={() => handleDownload(subject.pdfUrl, `${subject.shortName}_${subject.code}_Important_Questions.pdf`)}
                  variant="outline"
                  className="flex-1"
                  data-testid={`button-download-${subject.id}`}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MSBTEImp;