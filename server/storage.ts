import { 
  type User, type InsertUser,
  type Paper, type InsertPaper, 
  type Project, type InsertProject,
  type Event, type InsertEvent,
  type Assignment, type InsertAssignment,
  type Content, type InsertContent
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Content operations
  getContent(key: string): Promise<Content | undefined>;
  getAllContent(): Promise<Content[]>;
  upsertContent(content: InsertContent): Promise<Content>;
  
  // Paper operations
  getAllPapers(): Promise<Paper[]>;
  getPapersByStream(stream: string, year: string): Promise<Paper[]>;
  createPaper(paper: InsertPaper): Promise<Paper>;
  updatePaper(id: string, paper: Partial<InsertPaper>): Promise<Paper | undefined>;
  deletePaper(id: string): Promise<boolean>;
  
  // Project operations
  getAllProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  getProjectByNumber(groupNumber: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  
  // Event operations
  getAllEvents(): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;
  
  // Assignment operations
  getAllAssignments(): Promise<Assignment[]>;
  getAssignmentsByStream(stream: string, year: string): Promise<Assignment[]>;
  createAssignment(assignment: InsertAssignment): Promise<Assignment>;
  updateAssignment(id: string, assignment: Partial<InsertAssignment>): Promise<Assignment | undefined>;
  deleteAssignment(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private content: Map<string, Content>;
  private papers: Map<string, Paper>;
  private projects: Map<string, Project>;
  private events: Map<string, Event>;
  private assignments: Map<string, Assignment>;

  constructor() {
    this.users = new Map();
    this.content = new Map();
    this.papers = new Map();
    this.projects = new Map();
    this.events = new Map();
    this.assignments = new Map();
    
    // Initialize default content
    this.initializeDefaultContent();
  }
  
  private initializeDefaultContent() {
    const defaultContent = [
      { key: 'home_title', value: 'Welcome to YB Patil Hub', type: 'text' },
      { key: 'home_subtitle', value: 'Your gateway to academic excellence', type: 'text' },
      { key: 'about_text', value: 'YB Patil Hub is a comprehensive educational platform for MSBTE students.', type: 'text' },
    ];
    
    defaultContent.forEach(item => {
      const content: Content = {
        id: randomUUID(),
        key: item.key,
        value: item.value,
        type: item.type,
        updatedAt: new Date(),
        updatedBy: null
      };
      this.content.set(item.key, content);
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date(),
      isAdmin: false
    };
    this.users.set(id, user);
    return user;
  }
  
  // Content operations
  async getContent(key: string): Promise<Content | undefined> {
    return this.content.get(key);
  }
  
  async getAllContent(): Promise<Content[]> {
    return Array.from(this.content.values());
  }
  
  async upsertContent(insertContent: InsertContent): Promise<Content> {
    const existing = this.content.get(insertContent.key);
    const content: Content = {
      id: existing?.id || randomUUID(),
      key: insertContent.key,
      value: insertContent.value,
      type: insertContent.type || 'text',
      updatedAt: new Date(),
      updatedBy: insertContent.updatedBy || null,
    };
    this.content.set(insertContent.key, content);
    return content;
  }
  
  // Paper operations
  async getAllPapers(): Promise<Paper[]> {
    return Array.from(this.papers.values());
  }
  
  async getPapersByStream(stream: string, year: string): Promise<Paper[]> {
    return Array.from(this.papers.values()).filter(
      paper => paper.stream === stream && paper.year === year
    );
  }
  
  async createPaper(insertPaper: InsertPaper): Promise<Paper> {
    const id = randomUUID();
    const paper: Paper = {
      id,
      title: insertPaper.title,
      subjectCode: insertPaper.subjectCode,
      term: insertPaper.term,
      stream: insertPaper.stream,
      year: insertPaper.year,
      fileUrl: insertPaper.fileUrl,
      uploadedBy: insertPaper.uploadedBy || null,
      downloadCount: 0,
      createdAt: new Date(),
    };
    this.papers.set(id, paper);
    return paper;
  }
  
  async updatePaper(id: string, updateData: Partial<InsertPaper>): Promise<Paper | undefined> {
    const existing = this.papers.get(id);
    if (!existing) return undefined;
    
    const updated: Paper = { ...existing, ...updateData };
    this.papers.set(id, updated);
    return updated;
  }
  
  async deletePaper(id: string): Promise<boolean> {
    return this.papers.delete(id);
  }
  
  // Project operations
  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }
  
  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }
  
  async getProjectByNumber(groupNumber: number): Promise<Project | undefined> {
    return Array.from(this.projects.values()).find(
      project => project.groupNumber === groupNumber
    );
  }
  
  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      id,
      title: insertProject.title,
      description: insertProject.description || null,
      components: insertProject.components || null,
      price: insertProject.price || null,
      imageUrl: insertProject.imageUrl || null,
      videoUrl: insertProject.videoUrl || null,
      tags: insertProject.tags || null,
      groupNumber: insertProject.groupNumber,
      teamMembers: insertProject.teamMembers || null,
      createdAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }
  
  async updateProject(id: string, updateData: Partial<InsertProject>): Promise<Project | undefined> {
    const existing = this.projects.get(id);
    if (!existing) return undefined;
    
    const updated: Project = { ...existing, ...updateData };
    this.projects.set(id, updated);
    return updated;
  }
  
  // Event operations
  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }
  
  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = {
      id,
      title: insertEvent.title,
      description: insertEvent.description,
      location: insertEvent.location,
      date: insertEvent.date,
      hostedBy: insertEvent.hostedBy || null,
      isApproved: false,
      createdAt: new Date(),
    };
    this.events.set(id, event);
    return event;
  }
  
  async updateEvent(id: string, updateData: Partial<InsertEvent>): Promise<Event | undefined> {
    const existing = this.events.get(id);
    if (!existing) return undefined;
    
    const updated: Event = { ...existing, ...updateData };
    this.events.set(id, updated);
    return updated;
  }
  
  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }
  
  // Assignment operations
  async getAllAssignments(): Promise<Assignment[]> {
    return Array.from(this.assignments.values());
  }
  
  async getAssignmentsByStream(stream: string, year: string): Promise<Assignment[]> {
    return Array.from(this.assignments.values()).filter(
      assignment => assignment.stream === stream && assignment.year === year
    );
  }
  
  async createAssignment(insertAssignment: InsertAssignment): Promise<Assignment> {
    const id = randomUUID();
    const assignment: Assignment = {
      id,
      title: insertAssignment.title,
      description: insertAssignment.description,
      subject: insertAssignment.subject,
      fileUrl: insertAssignment.fileUrl,
      uploadedBy: insertAssignment.uploadedBy || null,
      stream: insertAssignment.stream,
      year: insertAssignment.year,
      createdAt: new Date(),
    };
    this.assignments.set(id, assignment);
    return assignment;
  }
  
  async updateAssignment(id: string, updateData: Partial<InsertAssignment>): Promise<Assignment | undefined> {
    const existing = this.assignments.get(id);
    if (!existing) return undefined;
    
    const updated: Assignment = { ...existing, ...updateData };
    this.assignments.set(id, updated);
    return updated;
  }
  
  async deleteAssignment(id: string): Promise<boolean> {
    return this.assignments.delete(id);
  }
}

export const storage = new MemStorage();
