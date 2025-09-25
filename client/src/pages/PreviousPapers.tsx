import React, { useState } from 'react';
import { FileText, Download, Eye, Calendar, User, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import AuthModal from '@/components/AuthModal';

// Import PDF files
import dmsSummer2023 from '@/assets/pdfs/papers/DMS_313302_Summer_2023_Model_Answer.pdf';
import dmsWinter2023 from '@/assets/pdfs/papers/DMS_313302_Winter_2023_Question_Paper.pdf';
import dsuSummer2023 from '@/assets/pdfs/papers/DSU_313301_Summer_2023_Answer_Paper.pdf';
import dsuWinter2022 from '@/assets/pdfs/papers/DSU_313301_Winter_2022_Answer_Paper.pdf';
import oopSummer2023 from '@/assets/pdfs/papers/OOP_313304_Summer_2023_Model_Answer.pdf';
import oopWinter2023 from '@/assets/pdfs/papers/OOP_313304_Winter_2023_Paper.pdf';

const subjects = [
  { 
    shortName: 'DMS', 
    code: '313302', 
    fullName: 'DATABASE MANAGEMENT SYSTEM',
    papers: [
      { title: 'Summer 2023 Model Answer Paper PDF', pdfUrl: dmsSummer2023 },
      { title: 'Winter 2023 Question Paper PDF', pdfUrl: dmsWinter2023 }
    ]
  },
  { 
    shortName: 'DSU', 
    code: '313301', 
    fullName: 'DATA STRUCTURE USING C',
    papers: [
      { title: 'DSU 313301 Summer 2023 Answer Paper', pdfUrl: dsuSummer2023 },
      { title: 'DSU 313301 Winter 2022 Answer Paper', pdfUrl: dsuWinter2022 }
    ]
  },
  { 
    shortName: 'OOP', 
    code: '313304', 
    fullName: 'OBJECT ORIENTED PROGRAMMING USING C++',
    papers: [
      { title: 'OOP 313304 MSBTE Summer 2023 Model Answer Paper', pdfUrl: oopSummer2023 },
      { title: 'OOP 313304 MSBTE Winter 2023 Paper', pdfUrl: oopWinter2023 }
    ]
  },
  { 
    shortName: 'DTE', 
    code: '313303', 
    fullName: 'DIGITAL TECHNIQUES',
    papers: [
      { title: 'Model Answer Paper 1', pdfUrl: '' },
      { title: 'Model Answer Paper 2', pdfUrl: '' }
    ]
  }
];

const PreviousPapers: React.FC = () => {
  const { user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const handleSubjectClick = (subject: typeof subjects[0]) => {
    setSelectedSubject(subject.code);
  };

  const handleBackToSubjects = () => {
    setSelectedSubject(null);
  };

  const handleDownload = (pdfUrl: string, fileName: string) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    if (pdfUrl) {
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleView = (pdfUrl: string) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    if (pdfUrl) {
      window.open(pdfUrl, '_blank');
    }
  };

  // If a subject is selected, show the subject detail page
  if (selectedSubject) {
    const subject = subjects.find(s => s.code === selectedSubject);
    if (!subject) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={handleBackToSubjects}
            className="flex items-center gap-2"
            data-testid="button-back-to-subjects"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Subjects
          </Button>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-subject-title">
            {subject.fullName}
          </h1>
          <p className="text-muted-foreground">
            {subject.code} - Model Answer Papers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subject.papers.map((paper, paperIndex) => (
            <Card key={paperIndex} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  {paper.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {paper.pdfUrl ? (
                  <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden">
                    <iframe 
                      src={paper.pdfUrl} 
                      className="w-full h-full border-0"
                      title={paper.title}
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">PDF will be available soon</p>
                  </div>
                )}
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleView(paper.pdfUrl)}
                    className="flex-1"
                    disabled={!paper.pdfUrl}
                    data-testid={`button-view-paper-${paperIndex + 1}`}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View PDF
                  </Button>
                  <Button 
                    onClick={() => handleDownload(paper.pdfUrl, paper.title + '.pdf')}
                    variant="outline"
                    className="flex-1"
                    disabled={!paper.pdfUrl}
                    data-testid={`button-download-paper-${paperIndex + 1}`}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Authentication Modal */}
        {showAuthModal && (
          <AuthModal 
            open={showAuthModal} 
            onClose={() => setShowAuthModal(false)} 
          />
        )}
      </div>
    );
  }

  // Main subjects list view
  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" data-testid="text-page-title">Model Answer Papers</h1>
            <p className="text-muted-foreground mt-2">
              Previous Semester Papers - Access question papers organized by subjects and examination periods.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {subjects.map((subject, index) => (
            <Card 
              key={subject.code} 
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleSubjectClick(subject)}
              data-testid={`card-subject-${subject.shortName.toLowerCase()}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold mb-2">
                      {subject.shortName} {subject.code} MSBTE New Model Answer Papers
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="w-4 h-4" />
                      <span>Uploaded by Tanmay Chaudhari 1 September 2025</span>
                    </div>
                  </div>
                  <FileText className="w-8 h-8 text-blue-600 flex-shrink-0 ml-2" />
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Click to view and download model answer papers for {subject.fullName}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Authentication Modal */}
      {showAuthModal && (
        <AuthModal 
          open={showAuthModal} 
          onClose={() => setShowAuthModal(false)} 
        />
      )}
    </div>
  );
};

export default PreviousPapers;