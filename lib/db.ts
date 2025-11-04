// Simple file-based database for development
// In production, this should be replaced with Prisma + real database

import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  date: string;
  duration: number;
  service: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentId?: string;
  amount: number;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  published: boolean;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Availability {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  enabled: boolean;
}

export interface BlockedDate {
  id: string;
  date: string;
  reason?: string;
}

export interface Settings {
  id: string;
  therapistName: string;
  therapistTitle: string;
  therapistBio: string;
  therapistImage?: string;
  phone: string;
  email: string;
  address?: string;
  sessionDuration: number;
  sessionPrice: number;
  currency: string;
  bookingAdvanceHours: number;
}

class Database {
  private ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private readFile<T>(filename: string): T[] {
    this.ensureDataDir();
    const filepath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filepath)) {
      return [];
    }
    const data = fs.readFileSync(filepath, 'utf-8');
    return JSON.parse(data);
  }

  private writeFile<T>(filename: string, data: T[]) {
    this.ensureDataDir();
    const filepath = path.join(DATA_DIR, filename);
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
  }

  // Users
  getUsers(): User[] {
    return this.readFile<User>('users.json');
  }

  getUserByEmail(email: string): User | undefined {
    const users = this.getUsers();
    return users.find(u => u.email === email);
  }

  createUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const users = this.getUsers();
    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    this.writeFile('users.json', users);
    return newUser;
  }

  // Appointments
  getAppointments(): Appointment[] {
    return this.readFile<Appointment>('appointments.json');
  }

  getAppointmentById(id: string): Appointment | undefined {
    const appointments = this.getAppointments();
    return appointments.find(a => a.id === id);
  }

  createAppointment(appointment: Omit<Appointment, 'id' | 'createdAt'>): Appointment {
    const appointments = this.getAppointments();
    const newAppointment: Appointment = {
      ...appointment,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    appointments.push(newAppointment);
    this.writeFile('appointments.json', appointments);
    return newAppointment;
  }

  updateAppointment(id: string, updates: Partial<Appointment>): Appointment | undefined {
    const appointments = this.getAppointments();
    const index = appointments.findIndex(a => a.id === id);
    if (index === -1) return undefined;

    appointments[index] = { ...appointments[index], ...updates };
    this.writeFile('appointments.json', appointments);
    return appointments[index];
  }

  // Blog Posts
  getBlogPosts(): BlogPost[] {
    return this.readFile<BlogPost>('blog-posts.json');
  }

  getPublishedBlogPosts(): BlogPost[] {
    return this.getBlogPosts().filter(p => p.published);
  }

  getBlogPostBySlug(slug: string): BlogPost | undefined {
    const posts = this.getBlogPosts();
    return posts.find(p => p.slug === slug);
  }

  createBlogPost(post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>): BlogPost {
    const posts = this.getBlogPosts();
    const newPost: BlogPost = {
      ...post,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    posts.push(newPost);
    this.writeFile('blog-posts.json', posts);
    return newPost;
  }

  updateBlogPost(id: string, updates: Partial<BlogPost>): BlogPost | undefined {
    const posts = this.getBlogPosts();
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return undefined;

    posts[index] = { ...posts[index], ...updates, updatedAt: new Date().toISOString() };
    this.writeFile('blog-posts.json', posts);
    return posts[index];
  }

  deleteBlogPost(id: string): boolean {
    const posts = this.getBlogPosts();
    const filtered = posts.filter(p => p.id !== id);
    if (filtered.length === posts.length) return false;
    this.writeFile('blog-posts.json', filtered);
    return true;
  }

  // Availability
  getAvailability(): Availability[] {
    return this.readFile<Availability>('availability.json');
  }

  setAvailability(availability: Availability[]) {
    this.writeFile('availability.json', availability);
  }

  // Blocked Dates
  getBlockedDates(): BlockedDate[] {
    return this.readFile<BlockedDate>('blocked-dates.json');
  }

  addBlockedDate(blockedDate: Omit<BlockedDate, 'id'>): BlockedDate {
    const blocked = this.getBlockedDates();
    const newBlocked: BlockedDate = {
      ...blockedDate,
      id: crypto.randomUUID(),
    };
    blocked.push(newBlocked);
    this.writeFile('blocked-dates.json', blocked);
    return newBlocked;
  }

  removeBlockedDate(id: string): boolean {
    const blocked = this.getBlockedDates();
    const filtered = blocked.filter(b => b.id !== id);
    if (filtered.length === blocked.length) return false;
    this.writeFile('blocked-dates.json', filtered);
    return true;
  }

  // Settings
  getSettings(): Settings | null {
    const settings = this.readFile<Settings>('settings.json');
    return settings[0] || null;
  }

  updateSettings(updates: Partial<Settings>): Settings {
    const current = this.getSettings();
    const newSettings: Settings = current
      ? { ...current, ...updates }
      : {
          id: crypto.randomUUID(),
          therapistName: 'Dr. Sarah Johnson',
          therapistTitle: 'Licensed Therapist',
          therapistBio: 'Experienced therapist specializing in anxiety, depression, and relationship counseling.',
          phone: '+1 (555) 123-4567',
          email: 'contact@example.com',
          sessionDuration: 60,
          sessionPrice: 100,
          currency: 'EUR',
          bookingAdvanceHours: 24,
          ...updates,
        };
    this.writeFile('settings.json', [newSettings]);
    return newSettings;
  }
}

export const db = new Database();
