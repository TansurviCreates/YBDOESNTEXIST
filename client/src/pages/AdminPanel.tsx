import React, { useState, useEffect } from 'react';
import { 
  Settings, Upload, Edit, FileText, Wrench, Calendar, 
  Image, Video, Plus, Save, Trash2, Users, BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileUpload } from '@/components/ui/file-upload';
import { useAuth } from '@/contexts/AuthContext';
import { 
  useProjectByNumber, useSaveProject, 
  useSavePaper, useSaveAssignment, useSaveEvent,
  useContent, useSaveContent 
} from '@/hooks/useAdminContent';
import type { UploadResult } from '@/lib/fileUpload';

const subjects = [
  'Data Structure Using C',
  'Database Management System', 
  'Digital Techniques',
  'Object Oriented Programming Using C++',
  'Computer Graphics',
  'Essence of Indian Constitution'
];

const examPeriods = [
  'Summer 2024',
  'Winter 2023',
  'Summer 2023', 
  'Winter 2022',
  'Summer 2022',
  'Winter 2021'
];

const streams = ['Computer', 'Civil', 'Mechanical', 'ENTC'];
const years = ['1st', '2nd', '3rd'];

const AdminPanel: React.FC = () => {
  const { userProfile } = useAuth();
  const [selectedProject, setSelectedProject] = useState(1);
  const [activeTab, setActiveTab] = useState('projects');
  
  // Project data
  const [projectData, setProjectData] = useState({
    title: '',
    description: '',
    components: '',
    price: '',
    teamMembers: '',
    imageUrl: '',
    videoUrl: ''
  });
  
  // Paper data
  const [paperData, setPaperData] = useState({
    subject: '',
    term: '',
    stream: '',
    year: '',
    fileUrl: '',
    title: ''
  });
  
  // Assignment data
  const [assignmentData, setAssignmentData] = useState({
    title: '',
    description: '',
    subject: '',
    stream: '',
    year: '',
    fileUrl: ''
  });
  
  // Event data
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    location: '',
    date: ''
  });
  
  // Content data
  const [contentData, setContentData] = useState({
    key: '',
    value: '',
    type: 'text'
  });

  // Hooks
  const { data: project, isLoading: projectLoading } = useProjectByNumber(selectedProject);
  const { data: contentList } = useContent();
  const saveProject = useSaveProject();
  const savePaper = useSavePaper();
  const saveAssignment = useSaveAssignment();
  const saveEvent = useSaveEvent();
  const saveContent = useSaveContent();

  // Load project data when selected project changes
  useEffect(() => {
    if (project) {
      setProjectData({
        title: project.title || '',
        description: project.description || '',
        components: project.components || '',
        price: project.price?.toString() || '',
        teamMembers: project.teamMembers?.join(', ') || '',
        imageUrl: project.imageUrl || '',
        videoUrl: project.videoUrl || ''
      });
    } else {
      // Clear form for new project
      setProjectData({
        title: '',
        description: '',
        components: '',
        price: '',
        teamMembers: '',
        imageUrl: '',
        videoUrl: ''
      });
    }
  }, [project]);

  // Check if user is admin
  if (!userProfile?.isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="pt-6 text-center">
            <Settings className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Access Denied</h3>
            <p className="text-muted-foreground">
              You need administrator privileges to access this panel.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Handler functions
  const handleProjectSave = () => {
    const teamMembersArray = projectData.teamMembers
      .split(',')
      .map(member => member.trim())
      .filter(member => member);
    
    saveProject.mutate({
      id: project?.id,
      data: {
        title: projectData.title,
        description: projectData.description,
        components: projectData.components,
        price: parseInt(projectData.price) || 0,
        teamMembers: teamMembersArray,
        groupNumber: selectedProject,
        imageUrl: projectData.imageUrl,
        videoUrl: projectData.videoUrl,
        tags: null
      }
    });
  };

  const handlePaperUpload = (result: UploadResult) => {
    const updatedPaperData = { ...paperData, fileUrl: result.url };
    setPaperData(updatedPaperData);
    
    if (paperData.subject && paperData.term && paperData.stream && paperData.year) {
      savePaper.mutate({
        title: `${paperData.subject} - ${paperData.term}`,
        subjectCode: paperData.subject,
        term: paperData.term,
        stream: paperData.stream,
        year: paperData.year,
        fileUrl: result.url,
        uploadedBy: userProfile?.uid || null
      });
    }
  };

  const handleAssignmentUpload = (result: UploadResult) => {
    if (assignmentData.title && assignmentData.subject && assignmentData.stream && assignmentData.year) {
      saveAssignment.mutate({
        title: assignmentData.title,
        description: assignmentData.description,
        subject: assignmentData.subject,
        fileUrl: result.url,
        stream: assignmentData.stream,
        year: assignmentData.year,
        uploadedBy: userProfile?.uid || null
      });
    }
  };

  const handleEventSave = () => {
    if (eventData.title && eventData.description && eventData.location && eventData.date) {
      saveEvent.mutate({
        data: {
          title: eventData.title,
          description: eventData.description,
          location: eventData.location,
          date: new Date(eventData.date),
          hostedBy: userProfile?.uid || null
        }
      });
    }
  };

  const handleContentSave = () => {
    if (contentData.key && contentData.value) {
      saveContent.mutate({
        key: contentData.key,
        value: contentData.value,
        type: contentData.type,
        updatedBy: userProfile?.uid || null
      });
    }
  };

  const handleImageUpload = (result: UploadResult) => {
    setProjectData({ ...projectData, imageUrl: result.url });
  };

  const handleVideoUpload = (result: UploadResult) => {
    setProjectData({ ...projectData, videoUrl: result.url });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-admin-panel-title">Admin Panel</h1>
          <p className="text-muted-foreground mt-2">
            Manage all content, upload files, and edit website information.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          <span className="text-sm font-medium">Administrator Mode</span>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="projects" data-testid="tab-projects">
            <Wrench className="w-4 h-4 mr-2" />
            DTE Projects
          </TabsTrigger>
          <TabsTrigger value="papers" data-testid="tab-papers">
            <FileText className="w-4 h-4 mr-2" />
            Question Papers
          </TabsTrigger>
          <TabsTrigger value="assignments" data-testid="tab-assignments">
            <BookOpen className="w-4 h-4 mr-2" />
            Assignments
          </TabsTrigger>
          <TabsTrigger value="events" data-testid="tab-events">
            <Calendar className="w-4 h-4 mr-2" />
            Events
          </TabsTrigger>
          <TabsTrigger value="content" data-testid="tab-content">
            <Edit className="w-4 h-4 mr-2" />
            Page Content
          </TabsTrigger>
        </TabsList>

        {/* DTE Projects Management */}
        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                Manage DTE Projects (1-19)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Label htmlFor="project-select">Select Project:</Label>
                <Select value={selectedProject.toString()} onValueChange={(value) => setSelectedProject(parseInt(value))}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 19 }, (_, i) => (
                      <SelectItem key={i + 1} value={`${i + 1}`}>
                        Project {i + 1}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="project-title">Project Title</Label>
                    <Input
                      id="project-title"
                      value={projectData.title}
                      onChange={(e) => setProjectData({...projectData, title: e.target.value})}
                      placeholder="Enter project title"
                    />
                  </div>

                  <div>
                    <Label htmlFor="project-description">Description</Label>
                    <Textarea
                      id="project-description"
                      value={projectData.description}
                      onChange={(e) => setProjectData({...projectData, description: e.target.value})}
                      placeholder="Enter project description"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="project-components">Components</Label>
                    <Textarea
                      id="project-components"
                      value={projectData.components}
                      onChange={(e) => setProjectData({...projectData, components: e.target.value})}
                      placeholder="List all components required"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="project-price">Price (₹)</Label>
                    <Input
                      id="project-price"
                      type="number"
                      value={projectData.price}
                      onChange={(e) => setProjectData({...projectData, price: e.target.value})}
                      placeholder="Enter price"
                    />
                  </div>

                  <div>
                    <Label htmlFor="project-team">Team Members</Label>
                    <Input
                      id="project-team"
                      value={projectData.teamMembers}
                      onChange={(e) => setProjectData({...projectData, teamMembers: e.target.value})}
                      placeholder="Comma separated names"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Project Image</Label>
                    <FileUpload
                      type="image"
                      accept="image/*"
                      onUpload={handleImageUpload}
                    />
                    {projectData.imageUrl && (
                      <p className="text-sm text-green-600 mt-2">✓ Image uploaded</p>
                    )}
                  </div>

                  <div>
                    <Label>Project Video</Label>
                    <FileUpload
                      accept="video/*"
                      onUpload={handleVideoUpload}
                    />
                    {projectData.videoUrl && (
                      <p className="text-sm text-green-600 mt-2">✓ Video uploaded</p>
                    )}
                  </div>

                  <Button 
                    className="w-full" 
                    data-testid="button-save-project"
                    onClick={handleProjectSave}
                    disabled={saveProject.isPending}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {saveProject.isPending ? 'Saving...' : 'Save Project'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Question Papers Management */}
        <TabsContent value="papers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Upload Question Papers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Subject</Label>
                  <Select value={paperData.subject} onValueChange={(value) => setPaperData({...paperData, subject: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map(subject => (
                        <SelectItem key={subject} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Exam Period</Label>
                  <Select value={paperData.term} onValueChange={(value) => setPaperData({...paperData, term: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select exam period" />
                    </SelectTrigger>
                    <SelectContent>
                      {examPeriods.map(period => (
                        <SelectItem key={period} value={period}>
                          {period}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Stream</Label>
                  <Select value={paperData.stream} onValueChange={(value) => setPaperData({...paperData, stream: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stream" />
                    </SelectTrigger>
                    <SelectContent>
                      {streams.map(stream => (
                        <SelectItem key={stream} value={stream}>
                          {stream}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Year</Label>
                  <Select value={paperData.year} onValueChange={(value) => setPaperData({...paperData, year: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map(year => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Upload PDF</Label>
                <FileUpload
                  type="pdf"
                  accept=".pdf"
                  onUpload={handlePaperUpload}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Assignments Management */}
        <TabsContent value="assignments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Upload Assignments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="assignment-title">Assignment Title</Label>
                  <Input
                    id="assignment-title"
                    value={assignmentData.title}
                    onChange={(e) => setAssignmentData({...assignmentData, title: e.target.value})}
                    placeholder="Enter assignment title"
                  />
                </div>

                <div>
                  <Label>Subject</Label>
                  <Select value={assignmentData.subject} onValueChange={(value) => setAssignmentData({...assignmentData, subject: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map(subject => (
                        <SelectItem key={subject} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Stream</Label>
                  <Select value={assignmentData.stream} onValueChange={(value) => setAssignmentData({...assignmentData, stream: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stream" />
                    </SelectTrigger>
                    <SelectContent>
                      {streams.map(stream => (
                        <SelectItem key={stream} value={stream}>
                          {stream}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Year</Label>
                  <Select value={assignmentData.year} onValueChange={(value) => setAssignmentData({...assignmentData, year: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map(year => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="assignment-description">Assignment Description</Label>
                <Textarea
                  id="assignment-description"
                  value={assignmentData.description}
                  onChange={(e) => setAssignmentData({...assignmentData, description: e.target.value})}
                  placeholder="Describe what the assignment is about"
                  rows={4}
                />
              </div>

              <div>
                <Label>Upload Assignment PDF</Label>
                <FileUpload
                  type="pdf"
                  accept=".pdf"
                  onUpload={handleAssignmentUpload}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Events Management */}
        <TabsContent value="events" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Create Events
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="event-title">Event Title</Label>
                  <Input
                    id="event-title"
                    value={eventData.title}
                    onChange={(e) => setEventData({...eventData, title: e.target.value})}
                    placeholder="Enter event title"
                  />
                </div>

                <div>
                  <Label htmlFor="event-date">Event Date</Label>
                  <Input
                    id="event-date"
                    type="date"
                    value={eventData.date}
                    onChange={(e) => setEventData({...eventData, date: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="event-location">Location</Label>
                <Input
                  id="event-location"
                  value={eventData.location}
                  onChange={(e) => setEventData({...eventData, location: e.target.value})}
                  placeholder="Enter event location"
                />
              </div>

              <div>
                <Label htmlFor="event-description">Event Description</Label>
                <Textarea
                  id="event-description"
                  value={eventData.description}
                  onChange={(e) => setEventData({...eventData, description: e.target.value})}
                  placeholder="Describe the event details"
                  rows={4}
                />
              </div>

              <Button 
                className="w-full" 
                data-testid="button-save-event"
                onClick={handleEventSave}
                disabled={saveEvent.isPending}
              >
                <Plus className="w-4 h-4 mr-2" />
                {saveEvent.isPending ? 'Creating...' : 'Create Event'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Page Content Management */}
        <TabsContent value="content" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Edit className="w-5 h-5" />
                Edit Dynamic Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="content-key">Content Key</Label>
                  <Select value={contentData.key} onValueChange={(value) => setContentData({...contentData, key: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select content to edit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home_title">Home Page Title</SelectItem>
                      <SelectItem value="home_subtitle">Home Page Subtitle</SelectItem>
                      <SelectItem value="about_text">About Page Text</SelectItem>
                      <SelectItem value="contact_info">Contact Information</SelectItem>
                      <SelectItem value="announcement">Site Announcement</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Content Type</Label>
                  <Select value={contentData.type} onValueChange={(value) => setContentData({...contentData, type: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="html">HTML</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="content-value">Content Value</Label>
                <Textarea
                  id="content-value"
                  value={contentData.value}
                  onChange={(e) => setContentData({...contentData, value: e.target.value})}
                  placeholder="Enter the content text"
                  rows={6}
                />
              </div>

              <div className="flex gap-2">
                <Button 
                  className="flex-1" 
                  data-testid="button-save-content"
                  onClick={handleContentSave}
                  disabled={saveContent.isPending}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saveContent.isPending ? 'Saving...' : 'Save Content'}
                </Button>
                <Button variant="outline" className="flex-1">
                  Preview Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Show existing content */}
          {contentList && contentList.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Existing Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {contentList.map(content => (
                    <div key={content.id} className="flex justify-between items-center p-2 border rounded">
                      <div>
                        <span className="font-medium">{content.key}</span>
                        <p className="text-sm text-muted-foreground truncate max-w-md">
                          {content.value}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setContentData({
                          key: content.key,
                          value: content.value,
                          type: content.type
                        })}
                      >
                        Edit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPanel;