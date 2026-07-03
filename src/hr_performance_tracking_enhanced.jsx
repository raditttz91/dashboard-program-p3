import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ScatterChart, Scatter
} from 'recharts';
import {
  Menu, X, Home, Users, BookOpen, TrendingUp, Settings,
  ChevronRight, CheckCircle, Clock, AlertCircle, Zap,
  Filter, Download, Plus, Star, Eye, FileText, Calendar,
  Award, Phone, Mail, MapPin, User, Briefcase, BarChart3
} from 'lucide-react';

const HRPerformanceAppEnhanced = () => {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [syncStatus, setSyncStatus] = useState('synced');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedSupervision, setSelectedSupervision] = useState(null);

  // ===================== ENHANCED EMPLOYEE DATA =====================
  // Guru Regular + Structural Positions
  const dummyEmployees = [
    // PAUD Teachers
    {
      id: 'G001',
      name: 'Ibu Siti Nursyamah',
      category: 'Teacher',
      department: 'PAUD',
      position: 'Guru PAUD',
      email: 'siti.nursyamah@school.id',
      phone: '+62812345001',
      joinDate: '2019-08-15',
      performanceScore: 4.3,
      programsEnrolled: 3,
      programsCompleted: 2,
      attendance: 95,
      englishProficiency: 2,
      skills: ['Child Psychology', 'Creative Teaching', 'Classroom Management'],
      activePrograms: ['PROG001', 'PROG004', 'PROG008'],
      lastUpdate: '2024-01-20T10:30:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-15'
    },
    {
      id: 'S001',
      name: 'Ibu Maya Kusuma',
      category: 'Structural',
      structuralPosition: 'Kepala Sekolah',
      department: 'PAUD',
      position: 'Kepala TK Bunga Matahari',
      email: 'maya.kusuma@school.id',
      phone: '+62812346001',
      joinDate: '2016-06-01',
      performanceScore: 4.8,
      programsEnrolled: 5,
      programsCompleted: 4,
      attendance: 98,
      englishProficiency: 3,
      skills: ['School Leadership', 'Strategic Planning', 'Teacher Mentoring', 'Budget Management'],
      activePrograms: ['PROG009', 'PROG010', 'PROG011'],
      lastUpdate: '2024-01-20T14:30:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-18'
    },
    {
      id: 'S002',
      name: 'Ibu Retno Sari',
      category: 'Structural',
      structuralPosition: 'Wakil Kepala Sekolah',
      department: 'PAUD',
      position: 'Wakil Kepala TK Bunga Matahari',
      email: 'retno.sari@school.id',
      phone: '+62812346002',
      joinDate: '2017-08-10',
      performanceScore: 4.6,
      programsEnrolled: 4,
      programsCompleted: 3,
      attendance: 96,
      englishProficiency: 3,
      skills: ['Educational Management', 'Curriculum Development', 'Staff Development'],
      activePrograms: ['PROG010', 'PROG011'],
      lastUpdate: '2024-01-20T13:00:00Z',
      supervisionStatus: 'pending',
      lastSupervisionDate: '2024-01-10'
    },
    {
      id: 'G002',
      name: 'Pak Ahmad Wijaya',
      category: 'Teacher',
      department: 'SD',
      position: 'Guru Bahasa Inggris SD',
      email: 'ahmad.wijaya@school.id',
      phone: '+62812345002',
      joinDate: '2018-06-10',
      performanceScore: 4.5,
      programsEnrolled: 5,
      programsCompleted: 3,
      attendance: 97,
      englishProficiency: 4,
      skills: ['Language Teaching', 'Digital Literacy', 'Student Engagement'],
      activePrograms: ['PROG002', 'PROG005', 'PROG008', 'PROG012'],
      lastUpdate: '2024-01-20T11:15:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-17'
    },
    {
      id: 'S003',
      name: 'Pak Suryanto',
      category: 'Structural',
      structuralPosition: 'Kepala Sekolah',
      department: 'SD',
      position: 'Kepala SD Negeri 1',
      email: 'suryanto@school.id',
      phone: '+62812346003',
      joinDate: '2014-07-15',
      performanceScore: 4.9,
      programsEnrolled: 6,
      programsCompleted: 5,
      attendance: 99,
      englishProficiency: 3,
      skills: ['School Leadership', 'Community Engagement', 'Strategic Planning'],
      activePrograms: ['PROG009', 'PROG010', 'PROG011'],
      lastUpdate: '2024-01-20T15:00:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-16'
    },
    {
      id: 'S004',
      name: 'Ibu Sinta Wijaya',
      category: 'Structural',
      structuralPosition: 'Wakil Kepala Sekolah',
      department: 'SD',
      position: 'Wakil Kepala SD Negeri 1',
      email: 'sinta.wijaya@school.id',
      phone: '+62812346004',
      joinDate: '2015-08-20',
      performanceScore: 4.7,
      programsEnrolled: 5,
      programsCompleted: 4,
      attendance: 97,
      englishProficiency: 3,
      skills: ['Academic Excellence', 'Curriculum Innovation', 'Teacher Development'],
      activePrograms: ['PROG010', 'PROG011'],
      lastUpdate: '2024-01-20T14:15:00Z',
      supervisionStatus: 'in-progress',
      lastSupervisionDate: '2024-01-19'
    },
    {
      id: 'G003',
      name: 'Ibu Dewi Kartika',
      category: 'Teacher',
      department: 'SMP',
      position: 'Guru Matematika SMP',
      email: 'dewi.kartika@school.id',
      phone: '+62812345003',
      joinDate: '2017-07-20',
      performanceScore: 4.2,
      programsEnrolled: 5,
      programsCompleted: 4,
      attendance: 94,
      englishProficiency: 2,
      skills: ['Mathematics Pedagogy', 'Problem Solving', 'Assessment'],
      activePrograms: ['PROG003', 'PROG006', 'PROG008', 'PROG012'],
      lastUpdate: '2024-01-20T12:00:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-14'
    },
    {
      id: 'S005',
      name: 'Pak Bambang Setiawan',
      category: 'Structural',
      structuralPosition: 'Kepala Sekolah',
      department: 'SMP',
      position: 'Kepala SMP Negeri 2',
      email: 'bambang.setiawan@school.id',
      phone: '+62812346005',
      joinDate: '2013-06-10',
      performanceScore: 4.85,
      programsEnrolled: 6,
      programsCompleted: 5,
      attendance: 98,
      englishProficiency: 3,
      skills: ['Educational Leadership', 'Innovation Management', 'Student Welfare'],
      activePrograms: ['PROG009', 'PROG010', 'PROG011'],
      lastUpdate: '2024-01-20T15:30:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-19'
    },
    {
      id: 'S006',
      name: 'Ibu Endang Heriyani',
      category: 'Structural',
      structuralPosition: 'Wakil Kepala Sekolah',
      department: 'SMP',
      position: 'Wakil Kepala SMP Negeri 2',
      email: 'endang.heriyani@school.id',
      phone: '+62812346006',
      joinDate: '2016-07-01',
      performanceScore: 4.5,
      programsEnrolled: 4,
      programsCompleted: 3,
      attendance: 96,
      englishProficiency: 2,
      skills: ['Curriculum Management', 'Quality Assurance', 'Staff Coordination'],
      activePrograms: ['PROG010', 'PROG011'],
      lastUpdate: '2024-01-20T13:45:00Z',
      supervisionStatus: 'pending',
      lastSupervisionDate: '2024-01-12'
    },
    {
      id: 'G004',
      name: 'Pak Budi Santoso',
      category: 'Teacher',
      department: 'SMA',
      position: 'Guru Fisika SMA',
      email: 'budi.santoso@school.id',
      phone: '+62812345004',
      joinDate: '2016-08-05',
      performanceScore: 4.6,
      programsEnrolled: 6,
      programsCompleted: 5,
      attendance: 96,
      englishProficiency: 3,
      skills: ['Physics Education', 'Laboratory Management', 'Research Methodology'],
      activePrograms: ['PROG005', 'PROG007', 'PROG008', 'PROG012'],
      lastUpdate: '2024-01-20T13:30:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-16'
    },
    {
      id: 'S007',
      name: 'Pak Darmawan Harjanto',
      category: 'Structural',
      structuralPosition: 'Kepala Sekolah',
      department: 'SMA',
      position: 'Kepala SMA Negeri 3',
      email: 'darmawan.harjanto@school.id',
      phone: '+62812346007',
      joinDate: '2012-08-15',
      performanceScore: 4.9,
      programsEnrolled: 7,
      programsCompleted: 6,
      attendance: 99,
      englishProficiency: 4,
      skills: ['Strategic Educational Leadership', 'Academic Excellence', 'Institution Building'],
      activePrograms: ['PROG009', 'PROG010', 'PROG011'],
      lastUpdate: '2024-01-20T16:00:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-18'
    },
    {
      id: 'S008',
      name: 'Ibu Lestari Wijaya',
      category: 'Structural',
      structuralPosition: 'Wakil Kepala Sekolah',
      department: 'SMA',
      position: 'Wakil Kepala SMA Negeri 3',
      email: 'lestari.wijaya@school.id',
      phone: '+62812346008',
      joinDate: '2014-07-10',
      performanceScore: 4.8,
      programsEnrolled: 6,
      programsCompleted: 5,
      attendance: 98,
      englishProficiency: 3,
      skills: ['Academic Management', 'Performance Excellence', 'Innovation Leadership'],
      activePrograms: ['PROG010', 'PROG011'],
      lastUpdate: '2024-01-20T15:45:00Z',
      supervisionStatus: 'in-progress',
      lastSupervisionDate: '2024-01-20'
    },
    {
      id: 'G005',
      name: 'Ibu Rani Susilawati',
      category: 'Teacher',
      department: 'PAUD',
      position: 'Guru PAUD',
      email: 'rani.susilawati@school.id',
      phone: '+62812345005',
      joinDate: '2020-01-15',
      performanceScore: 3.9,
      programsEnrolled: 3,
      programsCompleted: 1,
      attendance: 92,
      englishProficiency: 1,
      skills: ['Early Child Development', 'Play-Based Learning'],
      activePrograms: ['PROG001', 'PROG008', 'PROG012'],
      lastUpdate: '2024-01-20T09:45:00Z',
      supervisionStatus: 'pending',
      lastSupervisionDate: '2024-01-08'
    },
    {
      id: 'G006',
      name: 'Pak Hendra Kusuma',
      category: 'Teacher',
      department: 'SD',
      position: 'Guru IPA SD',
      email: 'hendra.kusuma@school.id',
      phone: '+62812345006',
      joinDate: '2019-02-10',
      performanceScore: 4.1,
      programsEnrolled: 4,
      programsCompleted: 2,
      attendance: 93,
      englishProficiency: 2,
      skills: ['Science Pedagogy', 'Experimental Design', 'Lab Management'],
      activePrograms: ['PROG002', 'PROG004', 'PROG008'],
      lastUpdate: '2024-01-20T10:00:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-17'
    },
    {
      id: 'G007',
      name: 'Ibu Linda Wijaya',
      category: 'Teacher',
      department: 'SMP',
      position: 'Guru Bahasa Indonesia SMP',
      email: 'linda.wijaya@school.id',
      phone: '+62812345007',
      joinDate: '2018-03-15',
      performanceScore: 4.4,
      programsEnrolled: 5,
      programsCompleted: 4,
      attendance: 95,
      englishProficiency: 2,
      skills: ['Language Arts', 'Literature', 'Student Assessment'],
      activePrograms: ['PROG003', 'PROG006', 'PROG008', 'PROG012'],
      lastUpdate: '2024-01-20T11:30:00Z',
      supervisionStatus: 'pending',
      lastSupervisionDate: '2024-01-13'
    },
    {
      id: 'G008',
      name: 'Pak Rudi Hermawan',
      category: 'Teacher',
      department: 'SMA',
      position: 'Guru Kimia SMA',
      email: 'rudi.hermawan@school.id',
      phone: '+62812345008',
      joinDate: '2015-09-01',
      performanceScore: 4.7,
      programsEnrolled: 7,
      programsCompleted: 6,
      attendance: 97,
      englishProficiency: 3,
      skills: ['Chemistry Education', 'Lab Safety', 'Advanced Teaching Methods'],
      activePrograms: ['PROG005', 'PROG007', 'PROG008', 'PROG012'],
      lastUpdate: '2024-01-20T14:00:00Z',
      supervisionStatus: 'completed',
      lastSupervisionDate: '2024-01-15'
    }
  ];

  // ===================== ENHANCED PROGRAMS =====================
  const dummyPrograms = [
    {
      id: 'PROG001',
      title: 'Early Childhood Development & Play-Based Learning',
      category: 'PAUD',
      description: 'Program komprehensif untuk meningkatkan kompetensi pengajaran berbasis bermain',
      startDate: '2024-01-15',
      endDate: '2024-03-31',
      duration: '12 weeks',
      status: 'In Progress',
      instructor: 'Dr. Lisa Retnowati',
      enrolledCount: 2,
      totalHours: 40,
      completedHours: 24,
      progress: 60,
      targetAudience: 'PAUD Teachers',
      skills: ['Child Psychology', 'Creative Teaching', 'Classroom Management'],
      enrolledEmployees: ['G001', 'G005'],
      evaluationType: 'Attendance & Competency',
      syncTimestamp: '2024-01-20T10:30:00Z'
    },
    {
      id: 'PROG002',
      title: 'English Language Teaching for Primary School',
      category: 'SD',
      description: 'Meningkatkan kemampuan mengajar Bahasa Inggris dengan metode komunikatif',
      startDate: '2024-01-22',
      endDate: '2024-04-15',
      duration: '14 weeks',
      status: 'In Progress',
      instructor: 'Mr. Jonathan Smith',
      enrolledCount: 2,
      totalHours: 45,
      completedHours: 15,
      progress: 33,
      targetAudience: 'SD Teachers',
      skills: ['Language Teaching', 'Digital Literacy', 'Student Engagement'],
      enrolledEmployees: ['G002', 'G006'],
      evaluationType: 'Attendance & Competency',
      syncTimestamp: '2024-01-20T11:15:00Z'
    },
    {
      id: 'PROG003',
      title: 'Mathematics Pedagogy & Problem-Solving Strategies',
      category: 'SMP',
      description: 'Mengembangkan strategi pengajaran matematika yang interaktif dan engaging',
      startDate: '2024-01-10',
      endDate: '2024-03-20',
      duration: '10 weeks',
      status: 'In Progress',
      instructor: 'Prof. Agus Sutrisno',
      enrolledCount: 2,
      totalHours: 35,
      completedHours: 28,
      progress: 80,
      targetAudience: 'SMP Teachers',
      skills: ['Mathematics Pedagogy', 'Problem Solving', 'Assessment'],
      enrolledEmployees: ['G003', 'G007'],
      evaluationType: 'Attendance & Competency',
      syncTimestamp: '2024-01-20T12:00:00Z'
    },
    {
      id: 'PROG004',
      title: 'Digital Literacy & Technology Integration in Teaching',
      category: 'SD',
      description: 'Integrasi teknologi digital dalam pembelajaran untuk meningkatkan engagement siswa',
      startDate: '2024-02-01',
      endDate: '2024-04-30',
      duration: '13 weeks',
      status: 'Planned',
      instructor: 'Ibu Hendry Kusuma',
      enrolledCount: 2,
      totalHours: 40,
      completedHours: 0,
      progress: 0,
      targetAudience: 'All Teachers',
      skills: ['Digital Literacy', 'Online Learning', 'Educational Apps'],
      enrolledEmployees: ['G001', 'G006'],
      evaluationType: 'Attendance & Competency',
      syncTimestamp: '2024-01-20T10:00:00Z'
    },
    {
      id: 'PROG005',
      title: 'Advanced Science Teaching Methods',
      category: 'SMA',
      description: 'Metode pengajaran sains tingkat lanjut dengan laboratory management',
      startDate: '2024-01-25',
      endDate: '2024-04-30',
      duration: '15 weeks',
      status: 'In Progress',
      instructor: 'Dr. Bambang Subardi',
      enrolledCount: 2,
      totalHours: 50,
      completedHours: 18,
      progress: 36,
      targetAudience: 'SMA Science Teachers',
      skills: ['Laboratory Management', 'Research Methodology', 'Experiment Design'],
      enrolledEmployees: ['G002', 'G008'],
      evaluationType: 'Attendance & Competency',
      syncTimestamp: '2024-01-20T13:30:00Z'
    },
    {
      id: 'PROG006',
      title: 'Assessment & Evaluation Strategies',
      category: 'SMP',
      description: 'Strategi penilaian formatif dan sumatif yang efektif dan valid',
      startDate: '2024-02-05',
      endDate: '2024-04-20',
      duration: '11 weeks',
      status: 'Planned',
      instructor: 'Prof. Tri Djoko Wahyono',
      enrolledCount: 2,
      totalHours: 38,
      completedHours: 0,
      progress: 0,
      targetAudience: 'SMP Teachers',
      skills: ['Assessment Design', 'Rubric Development', 'Student Feedback'],
      enrolledEmployees: ['G003', 'G007'],
      evaluationType: 'Attendance & Competency',
      syncTimestamp: '2024-01-20T12:00:00Z'
    },
    {
      id: 'PROG007',
      title: 'Leadership & Professional Development for Senior Teachers',
      category: 'SMA',
      description: 'Pengembangan kepemimpinan dan mentoring untuk guru berpengalaman',
      startDate: '2024-02-10',
      endDate: '2024-05-10',
      duration: '13 weeks',
      status: 'Planned',
      instructor: 'Dr. Sudarman Wibowo',
      enrolledCount: 2,
      totalHours: 45,
      completedHours: 0,
      progress: 0,
      targetAudience: 'Senior SMA Teachers',
      skills: ['Leadership', 'Mentoring', 'Curriculum Development'],
      enrolledEmployees: ['G004', 'G008'],
      evaluationType: 'Attendance & Competency',
      syncTimestamp: '2024-01-20T14:00:00Z'
    },
    // ===================== NEW PROGRAMS =====================
    {
      id: 'PROG008',
      title: 'Attendance Excellence & Professional Commitment',
      category: 'All Levels',
      description: 'Program monitoring kehadiran dan komitmen profesional dengan target 95% attendance rate',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      duration: '52 weeks',
      status: 'Ongoing',
      instructor: 'Biro HRD Kepegawaian',
      enrolledCount: 14,
      totalHours: 0,
      completedHours: 0,
      progress: 0,
      targetAudience: 'All Staff',
      skills: ['Professional Responsibility', 'Punctuality', 'Work Ethics'],
      enrolledEmployees: ['G001', 'G002', 'G003', 'G004', 'G005', 'G006', 'G007', 'G008', 'S001', 'S002', 'S003', 'S004', 'S005', 'S006', 'S007', 'S008'],
      evaluationType: 'Attendance Based (Monthly Target: 95%)',
      performanceMetric: 'attendance_percentage',
      syncTimestamp: '2024-01-20T10:00:00Z'
    },
    {
      id: 'PROG009',
      title: 'School Leadership & Educational Management',
      category: 'Leadership',
      description: 'Program kepemimpinan sekolah dan manajemen pendidikan untuk kepala sekolah dan wakil kepala',
      startDate: '2024-01-20',
      endDate: '2024-06-30',
      duration: '26 weeks',
      status: 'In Progress',
      instructor: 'Prof. Suwarno M.Pd',
      enrolledCount: 4,
      totalHours: 60,
      completedHours: 24,
      progress: 40,
      targetAudience: 'Kepala Sekolah & Wakil Kepala Sekolah',
      skills: ['Strategic Planning', 'Budget Management', 'Teacher Development', 'Change Management'],
      enrolledEmployees: ['S001', 'S003', 'S005', 'S007'],
      evaluationType: 'Competency Based Assessment',
      syncTimestamp: '2024-01-20T15:00:00Z'
    },
    {
      id: 'PROG010',
      title: 'Manajemen Pendidikan & Pengembangan Kurikulum',
      category: 'Leadership',
      description: 'Program pengembangan kompetensi manajemen pendidikan dan inovasi kurikulum',
      startDate: '2024-01-25',
      endDate: '2024-07-15',
      duration: '26 weeks',
      status: 'In Progress',
      instructor: 'Dr. Didik Nurhadiyanto',
      enrolledCount: 8,
      totalHours: 55,
      completedHours: 20,
      progress: 36,
      targetAudience: 'Kepala & Wakil Kepala Sekolah',
      skills: ['Curriculum Innovation', 'Quality Management', 'Staff Supervision', 'Performance Management'],
      enrolledEmployees: ['S001', 'S002', 'S003', 'S004', 'S005', 'S006', 'S007', 'S008'],
      evaluationType: 'Competency Based Assessment',
      syncTimestamp: '2024-01-20T14:30:00Z'
    },
    {
      id: 'PROG011',
      title: 'Advanced English Proficiency for Educators',
      category: 'Language',
      description: 'Program peningkatan kemampuan Bahasa Inggris untuk tenaga pendidik (A2 ke B1/B2)',
      startDate: '2024-02-01',
      endDate: '2024-08-31',
      duration: '26 weeks',
      status: 'In Progress',
      instructor: 'Ms. Catherine Brown & Tim Native Speaker',
      enrolledCount: 16,
      totalHours: 80,
      completedHours: 28,
      progress: 35,
      targetAudience: 'All Educators',
      skills: ['English Speaking', 'English Writing', 'Communication', 'TOEIC Preparation'],
      enrolledEmployees: dummyEmployees.map(e => e.id),
      evaluationType: 'Language Proficiency Test (TOEIC/Cambridge)',
      performanceMetric: 'english_proficiency',
      syncTimestamp: '2024-01-20T16:00:00Z'
    },
    {
      id: 'PROG012',
      title: 'Teaching English to Speakers of Other Languages (TESOL)',
      category: 'Language',
      description: 'Program khusus untuk guru mengajar Bahasa Inggris dengan metode TESOL',
      startDate: '2024-02-15',
      endDate: '2024-05-30',
      duration: '15 weeks',
      status: 'In Progress',
      instructor: 'Mr. David Johnson',
      enrolledCount: 5,
      totalHours: 50,
      completedHours: 18,
      progress: 36,
      targetAudience: 'English Teachers',
      skills: ['TESOL Methodology', 'Communicative Approach', 'Student Engagement', 'Assessment Strategies'],
      enrolledEmployees: ['G002', 'G004', 'G007', 'G008', 'S007'],
      evaluationType: 'Competency Based Assessment',
      syncTimestamp: '2024-01-20T16:30:00Z'
    }
  ];

  // ===================== SUPERVISION REPORTS =====================
  const dummySupervisionReports = [
    {
      id: 'SV001',
      supervisorId: 'HRD001',
      supervisorName: 'Biro HRD Kepegawaian',
      employeeId: 'G001',
      employeeName: 'Ibu Siti Nursyamah',
      department: 'PAUD',
      supervisionDate: '2024-01-15',
      supervisionType: 'Regular Supervision',
      status: 'Completed',
      overallRating: 4.2,
      assessmentAreas: {
        teachingQuality: { score: 4.3, feedback: 'Metode pengajaran kreatif dan engaging untuk anak PAUD' },
        attendance: { score: 95, feedback: 'Kehadiran baik, 95% dari total hari kerja' },
        programCompletion: { score: 60, feedback: 'Sedang menjalani 3 program pengembangan' },
        englishProficiency: { score: 2, feedback: 'Level pemula, perlu ditingkatkan melalui PROG011' },
        studentEngagement: { score: 4.2, feedback: 'Siswa sangat tertarik dengan pembelajaran' },
        collaboration: { score: 4.0, feedback: 'Baik dalam berkolaborasi dengan rekan kerja' }
      },
      recommendations: [
        'Tingkatkan kemampuan Bahasa Inggris melalui program Advanced English Proficiency',
        'Pertahankan kualitas mengajar yang sudah baik',
        'Fokus pada program play-based learning yang sedang berjalan'
      ],
      nextSupervisionDate: '2024-04-15',
      notes: 'Guru yang berdedikasi dengan potensi besar untuk berkembang'
    },
    {
      id: 'SV002',
      supervisorId: 'HRD001',
      supervisorName: 'Biro HRD Kepegawaian',
      employeeId: 'S001',
      employeeName: 'Ibu Maya Kusuma',
      department: 'PAUD',
      supervisionDate: '2024-01-18',
      supervisionType: 'Structural Leadership Supervision',
      status: 'Completed',
      overallRating: 4.7,
      assessmentAreas: {
        schoolLeadership: { score: 4.8, feedback: 'Kepemimpinan yang visioner dan inspiratif' },
        managementSkill: { score: 4.7, feedback: 'Manajemen sekolah sangat efisien dan terukur' },
        attendance: { score: 98, feedback: 'Kehadiran konsisten 98%, menjadi teladan bagi staff' },
        programCompletion: { score: 80, feedback: 'Sudah menyelesaikan 4 dari 5 program leadership' },
        englishProficiency: { score: 3, feedback: 'Kemampuan English intermediate, terus berkembang' },
        staffDevelopment: { score: 4.8, feedback: 'Sangat mendukung pengembangan guru-guru di bawahnya' }
      },
      recommendations: [
        'Lanjutkan program kepemimpinan untuk sertifikasi formal',
        'Pertahankan standar kehadiran sebagai role model',
        'Fokus pada mentoring guru-guru junior'
      ],
      nextSupervisionDate: '2024-04-18',
      notes: 'Kepala sekolah berprestasi dengan dedikasi luar biasa dalam pengembangan institusi'
    },
    {
      id: 'SV003',
      supervisorId: 'HRD001',
      supervisorName: 'Biro HRD Kepegawaian',
      employeeId: 'G002',
      employeeName: 'Pak Ahmad Wijaya',
      department: 'SD',
      supervisionDate: '2024-01-17',
      supervisionType: 'Regular Supervision',
      status: 'Completed',
      overallRating: 4.4,
      assessmentAreas: {
        teachingQuality: { score: 4.5, feedback: 'Pembelajaran Bahasa Inggris dengan metode komunikatif sangat baik' },
        attendance: { score: 97, feedback: 'Kehadiran sangat konsisten 97%' },
        programCompletion: { score: 60, feedback: 'Sedang mengikuti 4 program pengembangan' },
        englishProficiency: { score: 4, feedback: 'Level advanced, bisa menjadi peer trainer' },
        studentEngagement: { score: 4.5, feedback: 'Siswa sangat antusias dengan pembelajaran Bahasa Inggris' },
        peerMentoring: { score: 4.3, feedback: 'Sering membantu guru lain dalam mengajar Bahasa Inggris' }
      },
      recommendations: [
        'Pertahankan dan asah kemampuan English proficiency sebagai mentor',
        'Libatkan dalam mentoring guru junior untuk pengajaran Bahasa Inggris',
        'Lanjutkan program TESOL untuk certified teacher'
      ],
      nextSupervisionDate: '2024-04-17',
      notes: 'Guru yang sangat kompeten dan potensi menjadi lead teacher untuk English'
    },
    {
      id: 'SV004',
      supervisorId: 'HRD001',
      supervisorName: 'Biro HRD Kepegawaian',
      employeeId: 'S003',
      employeeName: 'Pak Suryanto',
      department: 'SD',
      supervisionDate: '2024-01-16',
      supervisionType: 'Structural Leadership Supervision',
      status: 'Completed',
      overallRating: 4.85,
      assessmentAreas: {
        schoolLeadership: { score: 4.9, feedback: 'Memimpin dengan strategi yang jelas dan terukur' },
        managementSkill: { score: 4.9, feedback: 'Manajemen administratif dan akademik sempurna' },
        attendance: { score: 99, feedback: 'Kehadiran luar biasa 99%, role model utama' },
        programCompletion: { score: 83, feedback: 'Telah menyelesaikan 5 dari 6 program leadership' },
        englishProficiency: { score: 3, feedback: 'Memahami pentingnya English, sedang dalam program PROG011' },
        communityEngagement: { score: 4.8, feedback: 'Hubungan dengan orang tua dan masyarakat sangat baik' }
      },
      recommendations: [
        'Pertahankan excellence dalam kepemimpinan sekolah',
        'Terus kembangkan kemampuan English untuk komunikasi internasional',
        'Jadilah mentor untuk kepala sekolah lain'
      ],
      nextSupervisionDate: '2024-04-16',
      notes: 'Kepala sekolah berprestasi, recommended untuk menjadi trainer kepemimpinan pendidikan'
    },
    {
      id: 'SV005',
      supervisorId: 'HRD001',
      supervisorName: 'Biro HRD Kepegawaian',
      employeeId: 'G005',
      employeeName: 'Ibu Rani Susilawati',
      department: 'PAUD',
      supervisionDate: '2024-01-08',
      supervisionType: 'Regular Supervision - Mentoring Needed',
      status: 'Completed',
      overallRating: 3.7,
      assessmentAreas: {
        teachingQuality: { score: 3.8, feedback: 'Pengajaran cukup baik namun perlu improvement' },
        attendance: { score: 92, feedback: 'Kehadiran 92%, perlu peningkatan ke 95%' },
        programCompletion: { score: 33, feedback: 'Baru menyelesaikan 1 dari 3 program' },
        englishProficiency: { score: 1, feedback: 'Level sangat pemula, needs intensive support' },
        studentEngagement: { score: 3.6, feedback: 'Cukup baik namun perlu lebih interaktif' },
        professionalism: { score: 3.5, feedback: 'Perlu meningkatkan komitmen profesional' }
      },
      recommendations: [
        'Prioritas: Ikuti Attendance Excellence program (PROG008) untuk mencapai 95%',
        'Intensive coaching untuk meningkatkan teaching quality',
        'Daftar PROG011 untuk meningkatkan English proficiency dengan mendapat support',
        'Mentoring regular dari guru senior'
      ],
      nextSupervisionDate: '2024-03-08',
      notes: 'Guru junior yang membutuhkan pembinaan intensif dan support system yang kuat'
    },
    {
      id: 'SV006',
      supervisorId: 'HRD001',
      supervisorName: 'Biro HRD Kepegawaian',
      employeeId: 'S005',
      employeeName: 'Pak Bambang Setiawan',
      department: 'SMP',
      supervisionDate: '2024-01-19',
      supervisionType: 'Structural Leadership Supervision',
      status: 'Completed',
      overallRating: 4.8,
      assessmentAreas: {
        schoolLeadership: { score: 4.9, feedback: 'Kepemimpinan yang transformasional dan inspiring' },
        managementSkill: { score: 4.8, feedback: 'Manajemen sekolah sangat profesional' },
        attendance: { score: 98, feedback: 'Kehadiran konsisten 98%' },
        programCompletion: { score: 83, feedback: 'Menyelesaikan 5 dari 6 program dengan baik' },
        englishProficiency: { score: 3, feedback: 'Intermediate level, terus belajar' },
        innovationLeadership: { score: 4.8, feedback: 'Mendorong inovasi dalam pembelajaran' }
      },
      recommendations: [
        'Terus pimpin inovasi pembelajaran di sekolah',
        'Mentor untuk kepala sekolah dalam region',
        'Tingkatkan English proficiency untuk networking internasional'
      ],
      nextSupervisionDate: '2024-04-19',
      notes: 'Pemimpin pendidikan yang visioner dengan track record excellent'
    },
    {
      id: 'SV007',
      supervisorId: 'HRD001',
      supervisorName: 'Biro HRD Kepegawaian',
      employeeId: 'G004',
      employeeName: 'Pak Budi Santoso',
      department: 'SMA',
      supervisionDate: '2024-01-16',
      supervisionType: 'Regular Supervision',
      status: 'Completed',
      overallRating: 4.6,
      assessmentAreas: {
        teachingQuality: { score: 4.7, feedback: 'Pengajaran Fisika dengan practical approach sangat efektif' },
        attendance: { score: 96, feedback: 'Kehadiran baik 96%' },
        programCompletion: { score: 83, feedback: 'Sudah menyelesaikan 5 dari 6 program' },
        englishProficiency: { score: 3, feedback: 'Intermediate level, adequate untuk teaching' },
        researchSkill: { score: 4.7, feedback: 'Mengembangkan research-based learning' },
        mentoring: { score: 4.5, feedback: 'Baik dalam membimbing siswa untuk research' }
      },
      recommendations: [
        'Pertahankan excellence dalam praktik pembelajaran berbasis research',
        'Tingkatkan English untuk publikasi internasional',
        'Libatkan dalam pengembangan lab facilities'
      ],
      nextSupervisionDate: '2024-04-16',
      notes: 'Guru senior yang sangat berdedikasi dan innovative dalam pendidikan sains'
    },
    {
      id: 'SV008',
      supervisorId: 'HRD001',
      supervisorName: 'Biro HRD Kepegawaian',
      employeeId: 'S007',
      employeeName: 'Pak Darmawan Harjanto',
      department: 'SMA',
      supervisionDate: '2024-01-18',
      supervisionType: 'Structural Leadership Supervision',
      status: 'Completed',
      overallRating: 4.88,
      assessmentAreas: {
        schoolLeadership: { score: 4.9, feedback: 'Visioner leader yang membangun SMA excellence' },
        strategicPlanning: { score: 4.9, feedback: 'Strategic planning yang sangat matang dan terukur' },
        attendance: { score: 99, feedback: 'Attendance luar biasa 99%, model role model' },
        programCompletion: { score: 100, feedback: 'Sudah menyelesaikan 6 dari 7 program' },
        englishProficiency: { score: 4, feedback: 'Advanced English level, bisa engage internasional' },
        institutionBuilding: { score: 4.9, feedback: 'Membangun institusi yang sustainable dan berkualitas' }
      },
      recommendations: [
        'Pertahankan standar excellence kepemimpinan',
        'Jadilah advocate untuk pendidikan berkualitas di regional/nasional',
        'Leverage English proficiency untuk international partnerships',
        'Mentoring untuk emerging leaders'
      ],
      nextSupervisionDate: '2024-04-18',
      notes: 'Kepala SMA berprestasi superior, recommended untuk peran strategis tingkat regional'
    }
  ];

  // Performance Trend Data
  const performanceTrendData = [
    { month: 'Sep', PAUD: 3.8, SD: 4.0, SMP: 4.1, SMA: 4.3 },
    { month: 'Oct', PAUD: 3.9, SD: 4.1, SMP: 4.2, SMA: 4.4 },
    { month: 'Nov', PAUD: 4.0, SD: 4.2, SMP: 4.3, SMA: 4.5 },
    { month: 'Dec', PAUD: 4.1, SD: 4.2, SMP: 4.2, SMA: 4.6 },
    { month: 'Jan', PAUD: 4.2, SD: 4.3, SMP: 4.2, SMA: 4.7 }
  ];

  // Attendance Data
  const attendanceData = [
    { name: 'G001', attendance: 95, target: 95, department: 'PAUD' },
    { name: 'G002', attendance: 97, target: 95, department: 'SD' },
    { name: 'G003', attendance: 94, target: 95, department: 'SMP' },
    { name: 'G004', attendance: 96, target: 95, department: 'SMA' },
    { name: 'G005', attendance: 92, target: 95, department: 'PAUD' },
    { name: 'G006', attendance: 93, target: 95, department: 'SD' },
    { name: 'G007', attendance: 95, target: 95, department: 'SMP' },
    { name: 'G008', attendance: 97, target: 95, department: 'SMA' },
    { name: 'S001', attendance: 98, target: 95, department: 'PAUD' },
    { name: 'S003', attendance: 99, target: 95, department: 'SD' },
    { name: 'S005', attendance: 98, target: 95, department: 'SMP' },
    { name: 'S007', attendance: 99, target: 95, department: 'SMA' }
  ];

  // English Proficiency Distribution
  const englishProficiencyData = [
    { level: 'Beginner (1)', count: 4, color: '#EF4444' },
    { level: 'Elementary (2)', count: 6, color: '#F59E0B' },
    { level: 'Intermediate (3)', count: 4, color: '#3B82F6' },
    { level: 'Upper-Intermediate (4)', count: 2, color: '#10B981' }
  ];

  // Supervision Summary
  const supervisionSummary = [
    { status: 'Completed', count: 6, color: '#10B981' },
    { status: 'In Progress', count: 2, color: '#3B82F6' },
    { status: 'Pending', count: 4, color: '#F59E0B' }
  ];

  // Filter logic
  const filteredEmployees = 
    (selectedDepartment === 'all' ? dummyEmployees : dummyEmployees.filter(emp => emp.department === selectedDepartment)) &
    (selectedCategory === 'all' ? dummyEmployees : dummyEmployees.filter(emp => emp.category === selectedCategory));

  // Calculate statistics
  const totalTeachers = dummyEmployees.length;
  const avgPerformance = (dummyEmployees.reduce((sum, emp) => sum + emp.performanceScore, 0) / totalTeachers).toFixed(2);
  const totalPrograms = dummyPrograms.length;
  const completedSupervisions = dummySupervisionReports.filter(r => r.status === 'Completed').length;
  const avgAttendance = (dummyEmployees.reduce((sum, emp) => sum + emp.attendance, 0) / totalTeachers).toFixed(1);

  // Trigger sync animation
  useEffect(() => {
    const interval = setInterval(() => {
      setSyncStatus(prev => prev === 'synced' ? 'syncing' : 'synced');
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const NavItem = ({ icon: Icon, label, value, onClick, active }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
        active 
          ? 'bg-white/20 backdrop-blur-md text-indigo-600 border border-white/30' 
          : 'text-gray-700 hover:bg-white/10'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const GlassCard = ({ children, className = '' }) => (
    <div className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all ${className}`}>
      {children}
    </div>
  );

  const StatCard = ({ label, value, change, icon: Icon }) => (
    <GlassCard>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white/70 text-sm font-medium">{label}</p>
          <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
          {change && (
            <p className={`text-sm mt-2 ${change.positive ? 'text-green-400' : 'text-red-400'}`}>
              {change.positive ? '↑' : '↓'} {change.value}
            </p>
          )}
        </div>
        <div className="p-3 rounded-lg bg-gradient-to-br from-indigo-500/20 to-cyan-500/20">
          <Icon size={24} className="text-indigo-400" />
        </div>
      </div>
    </GlassCard>
  );

  const RatingBadge = ({ score, max = 5 }) => {
    const percentage = (score / max) * 100;
    const color = percentage >= 80 ? '#10B981' : percentage >= 60 ? '#F59E0B' : '#EF4444';
    return (
      <div className="text-center">
        <div className="relative w-12 h-12 mx-auto mb-2">
          <svg className="transform -rotate-90 w-12 h-12">
            <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke={color}
              strokeWidth="2"
              strokeDasharray={`${(percentage / 100) * 125.6} 125.6`}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">{score.toFixed(1)}</span>
        </div>
        <p className="text-xs text-white/70">Rating</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 border-r border-white/10 backdrop-blur-xl bg-white/5 flex flex-col overflow-y-auto`}>
          <div className="p-6 flex items-center justify-between">
            {sidebarOpen && <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">HRM</h1>}
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/10 rounded-lg">
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-2">
            <NavItem 
              icon={Home} 
              label="Dashboard" 
              active={activeNav === 'dashboard'}
              onClick={() => setActiveNav('dashboard')}
            />
            <NavItem 
              icon={Users} 
              label="Employees" 
              active={activeNav === 'employees'}
              onClick={() => setActiveNav('employees')}
            />
            <NavItem 
              icon={BookOpen} 
              label="Programs" 
              active={activeNav === 'programs'}
              onClick={() => setActiveNav('programs')}
            />
            <NavItem 
              icon={Eye} 
              label="Supervisi" 
              active={activeNav === 'supervision'}
              onClick={() => setActiveNav('supervision')}
            />
            <NavItem 
              icon={TrendingUp} 
              label="Performance" 
              active={activeNav === 'performance'}
              onClick={() => setActiveNav('performance')}
            />
            <NavItem 
              icon={BarChart3} 
              label="Analytics" 
              active={activeNav === 'analytics'}
              onClick={() => setActiveNav('analytics')}
            />
          </nav>

          {sidebarOpen && (
            <div className="p-4 border-t border-white/10">
              <GlassCard className="p-4 text-center">
                <p className="text-sm text-white/70">Logged in as</p>
                <p className="font-semibold mt-1">Admin HRD</p>
              </GlassCard>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Bar */}
          <div className="border-b border-white/10 backdrop-blur-xl bg-white/5 px-8 py-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">HR Performance Tracking System</h2>
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${syncStatus === 'syncing' ? 'bg-amber-500/20 border border-amber-500/30' : 'bg-green-500/20 border border-green-500/30'}`}>
                <div className={`w-2 h-2 rounded-full ${syncStatus === 'syncing' ? 'bg-amber-400 animate-pulse' : 'bg-green-400'}`}></div>
                <span className="text-sm font-medium">{syncStatus === 'syncing' ? 'Syncing...' : 'Synced'}</span>
              </div>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                <Settings size={20} />
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-auto px-8 py-6">
            {/* DASHBOARD */}
            {activeNav === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <StatCard 
                    label="Total Staff"
                    value={totalTeachers}
                    icon={Users}
                    change={{ positive: true, value: '+2' }}
                  />
                  <StatCard 
                    label="Avg Performance"
                    value={avgPerformance}
                    icon={TrendingUp}
                    change={{ positive: true, value: '+0.15' }}
                  />
                  <StatCard 
                    label="Avg Attendance"
                    value={`${avgAttendance}%`}
                    icon={Calendar}
                    change={{ positive: true, value: '+2%' }}
                  />
                  <StatCard 
                    label="Supervisi Selesai"
                    value={completedSupervisions}
                    icon={Eye}
                    change={{ positive: true, value: '+2' }}
                  />
                  <StatCard 
                    label="Active Programs"
                    value={dummyPrograms.filter(p => p.status === 'In Progress').length}
                    icon={BookOpen}
                    change={{ positive: true, value: '+1' }}
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Quick Supervision Summary */}
                  <GlassCard>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Eye size={20} className="text-indigo-400" />
                      Supervisi Summary
                    </h3>
                    <div className="space-y-3">
                      {supervisionSummary.map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <span className="font-medium">{item.status}</span>
                          </div>
                          <span className="text-2xl font-bold">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* English Proficiency */}
                  <GlassCard>
                    <h3 className="text-xl font-bold mb-4">English Proficiency Distribution</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={englishProficiencyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="level" stroke="rgba(255,255,255,0.5)" angle={-45} textAnchor="end" height={80} />
                        <YAxis stroke="rgba(255,255,255,0.5)" />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
                        <Bar dataKey="count" fill="#06B6D4" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </GlassCard>
                </div>

                {/* Recent Supervisions */}
                <GlassCard>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Zap size={20} className="text-amber-400" />
                    Recent Supervision Activity
                  </h3>
                  <div className="space-y-3">
                    {dummySupervisionReports.slice(0, 5).map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-all">
                        <div>
                          <p className="font-medium">{report.employeeName}</p>
                          <p className="text-sm text-white/60">{report.supervisionType}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div>
                            <p className="text-xs text-white/60">Rating</p>
                            <p className="font-bold text-indigo-400">{report.overallRating}</p>
                          </div>
                          {report.status === 'Completed' && <CheckCircle size={16} className="text-green-400" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}

            {/* EMPLOYEES */}
            {activeNav === 'employees' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Personnel Management</h2>
                  <div className="flex gap-2">
                    <select 
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white text-sm"
                    >
                      <option value="all">All Categories</option>
                      <option value="Teacher">Teachers</option>
                      <option value="Structural">Structural Positions</option>
                    </select>
                    <select 
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white text-sm"
                    >
                      <option value="all">All Departments</option>
                      <option value="PAUD">PAUD</option>
                      <option value="SD">SD</option>
                      <option value="SMP">SMP</option>
                      <option value="SMA">SMA</option>
                    </select>
                    <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 hover:shadow-lg transition-all flex items-center gap-2 text-sm">
                      <Plus size={16} /> Add Staff
                    </button>
                  </div>
                </div>

                <div className="grid gap-4">
                  {filteredEmployees.map((employee) => (
                    <GlassCard key={employee.id} className="hover:bg-white/15 cursor-pointer" onClick={() => setSelectedEmployee(employee)}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-3">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-400 to-cyan-400 flex items-center justify-center text-white font-bold text-lg">
                              {employee.name.split(' ')[0][0]}{employee.name.split(' ')[1][0]}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="text-lg font-bold">{employee.name}</h3>
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                  employee.category === 'Structural' 
                                    ? 'bg-amber-500/30 text-amber-300' 
                                    : 'bg-blue-500/30 text-blue-300'
                                }`}>
                                  {employee.category === 'Structural' ? employee.structuralPosition : 'Teacher'}
                                </span>
                              </div>
                              <p className="text-white/70">{employee.position}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-3">
                            <div>
                              <p className="text-white/70 text-xs">Performance</p>
                              <p className="text-lg font-bold text-indigo-400">{employee.performanceScore}/5.0</p>
                            </div>
                            <div>
                              <p className="text-white/70 text-xs">Attendance</p>
                              <p className="text-lg font-bold text-green-400">{employee.attendance}%</p>
                            </div>
                            <div>
                              <p className="text-white/70 text-xs">English Level</p>
                              <p className="text-lg font-bold text-cyan-400">{employee.englishProficiency}/5</p>
                            </div>
                            <div>
                              <p className="text-white/70 text-xs">Programs</p>
                              <p className="text-lg font-bold text-amber-400">{employee.programsEnrolled}</p>
                            </div>
                            <div>
                              <p className="text-white/70 text-xs">Supervision</p>
                              <p className={`text-sm font-bold ${
                                employee.supervisionStatus === 'completed' ? 'text-green-400' :
                                employee.supervisionStatus === 'in-progress' ? 'text-yellow-400' :
                                'text-gray-400'
                              }`}>
                                {employee.supervisionStatus}
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {employee.skills.slice(0, 3).map((skill, i) => (
                              <span key={i} className="px-2 py-1 rounded text-xs bg-indigo-500/30 text-indigo-300">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <button className="p-2 hover:bg-white/10 rounded-lg">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* SUPERVISION REPORTS */}
            {activeNav === 'supervision' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Supervision & Assessment Reports</h2>
                  <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 hover:shadow-lg transition-all flex items-center gap-2 text-sm">
                    <Download size={16} /> Export Report
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <GlassCard>
                    <p className="text-white/70 text-sm">Total Supervision</p>
                    <p className="text-3xl font-bold text-indigo-400 mt-2">{dummySupervisionReports.length}</p>
                  </GlassCard>
                  <GlassCard>
                    <p className="text-white/70 text-sm">Completed</p>
                    <p className="text-3xl font-bold text-green-400 mt-2">{dummySupervisionReports.filter(r => r.status === 'Completed').length}</p>
                  </GlassCard>
                  <GlassCard>
                    <p className="text-white/70 text-sm">In Progress</p>
                    <p className="text-3xl font-bold text-yellow-400 mt-2">{dummySupervisionReports.filter(r => r.status === 'In Progress').length}</p>
                  </GlassCard>
                  <GlassCard>
                    <p className="text-white/70 text-sm">Pending</p>
                    <p className="text-3xl font-bold text-gray-400 mt-2">{dummySupervisionReports.filter(r => r.status === 'Pending').length}</p>
                  </GlassCard>
                </div>

                <div className="grid gap-4">
                  {dummySupervisionReports.map((report) => (
                    <GlassCard 
                      key={report.id} 
                      className="hover:bg-white/15 cursor-pointer"
                      onClick={() => setSelectedSupervision(report)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-cyan-400 flex items-center justify-center text-white font-bold">
                              {report.employeeName.split(' ')[1][0]}
                            </div>
                            <div>
                              <h3 className="text-lg font-bold">{report.employeeName}</h3>
                              <p className="text-sm text-white/70">{report.supervisionType}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-3">
                            <div>
                              <p className="text-xs text-white/70">Tanggal</p>
                              <p className="font-semibold">{new Date(report.supervisionDate).toLocaleDateString('id-ID')}</p>
                            </div>
                            <div>
                              <p className="text-xs text-white/70">Departemen</p>
                              <p className="font-semibold">{report.department}</p>
                            </div>
                            <div>
                              <p className="text-xs text-white/70">Status</p>
                              <p className={`font-semibold text-sm ${
                                report.status === 'Completed' ? 'text-green-400' :
                                report.status === 'In Progress' ? 'text-yellow-400' :
                                'text-gray-400'
                              }`}>
                                {report.status}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-white/70">Overall Rating</p>
                              <p className="font-bold text-indigo-400">{report.overallRating}/5.0</p>
                            </div>
                            <div>
                              <p className="text-xs text-white/70">Next Supervision</p>
                              <p className="font-semibold text-sm">{new Date(report.nextSupervisionDate).toLocaleDateString('id-ID')}</p>
                            </div>
                            <div>
                              <p className="text-xs text-white/70">Assessment Areas</p>
                              <p className="font-semibold text-sm">{Object.keys(report.assessmentAreas).length} items</p>
                            </div>
                          </div>

                          {/* Assessment Summary */}
                          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                            <p className="text-xs text-white/70 mb-2">Key Assessments:</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                              {Object.entries(report.assessmentAreas).slice(0, 4).map(([key, value]) => (
                                <div key={key} className="text-xs">
                                  <p className="text-white/70 capitalize">{key}</p>
                                  <p className="font-bold text-indigo-400">{typeof value.score === 'number' ? value.score.toFixed(1) : value.score}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Recommendations */}
                          <div className="mt-3 p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                            <p className="text-xs text-white/70 mb-2">Rekomendasi Pengembangan:</p>
                            <ul className="text-xs space-y-1">
                              {report.recommendations.slice(0, 2).map((rec, i) => (
                                <li key={i} className="flex gap-2">
                                  <span className="text-indigo-400">•</span>
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-white/10 rounded-lg mt-2">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </GlassCard>
                  ))}
                </div>

                {/* Supervision Detail Modal */}
                {selectedSupervision && (
                  <GlassCard className="fixed inset-4 z-50 overflow-y-auto max-h-[90vh]">
                    <button 
                      onClick={() => setSelectedSupervision(null)}
                      className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-lg"
                    >
                      <X size={20} />
                    </button>
                    
                    <div className="max-w-4xl mx-auto">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h2 className="text-3xl font-bold">{selectedSupervision.employeeName}</h2>
                          <p className="text-white/70 mt-1">{selectedSupervision.supervisionType}</p>
                        </div>
                        <RatingBadge score={selectedSupervision.overallRating} />
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 rounded-lg bg-white/5 border border-white/10">
                        <div>
                          <p className="text-white/70 text-sm">Tanggal Supervisi</p>
                          <p className="font-semibold mt-1">{new Date(selectedSupervision.supervisionDate).toLocaleDateString('id-ID')}</p>
                        </div>
                        <div>
                          <p className="text-white/70 text-sm">Departemen</p>
                          <p className="font-semibold mt-1">{selectedSupervision.department}</p>
                        </div>
                        <div>
                          <p className="text-white/70 text-sm">Status</p>
                          <p className="font-semibold mt-1" style={{ color: selectedSupervision.status === 'Completed' ? '#4ADE80' : selectedSupervision.status === 'In Progress' ? '#FBBF24' : '#D1D5DB' }}>
                            {selectedSupervision.status}
                          </p>
                        </div>
                        <div>
                          <p className="text-white/70 text-sm">Next Supervision</p>
                          <p className="font-semibold mt-1">{new Date(selectedSupervision.nextSupervisionDate).toLocaleDateString('id-ID')}</p>
                        </div>
                      </div>

                      {/* Assessment Areas */}
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold mb-4">Detailed Assessment</h3>
                        <div className="grid gap-3">
                          {Object.entries(selectedSupervision.assessmentAreas).map(([key, value]) => (
                            <div key={key} className="p-4 rounded-lg bg-white/5 border border-white/10">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="font-semibold capitalize text-lg">{key.replace(/([A-Z])/g, ' $1').trim()}</h4>
                                <span className="text-2xl font-bold text-indigo-400">{value.score}</span>
                              </div>
                              <p className="text-white/70">{value.feedback}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recommendations */}
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold mb-4">Rekomendasi Pengembangan</h3>
                        <ul className="space-y-2">
                          {selectedSupervision.recommendations.map((rec, i) => (
                            <li key={i} className="flex gap-3 p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                              <span className="text-indigo-400 font-bold mt-1">{i + 1}.</span>
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Notes */}
                      <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                        <p className="text-white/70 text-sm mb-2">Catatan Supervisi:</p>
                        <p className="text-white italic">{selectedSupervision.notes}</p>
                      </div>
                    </div>
                  </GlassCard>
                )}
              </div>
            )}

            {/* PROGRAMS */}
            {activeNav === 'programs' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Development Programs</h2>
                  <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 hover:shadow-lg transition-all flex items-center gap-2 text-sm">
                    <Plus size={16} /> New Program
                  </button>
                </div>

                <div className="grid gap-4">
                  {dummyPrograms.map((program) => (
                    <GlassCard key={program.id} className="hover:bg-white/15 cursor-pointer">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold">{program.title}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              program.status === 'Completed' ? 'bg-green-500/30 text-green-300' :
                              program.status === 'In Progress' ? 'bg-blue-500/30 text-blue-300' :
                              program.status === 'Ongoing' ? 'bg-purple-500/30 text-purple-300' :
                              'bg-amber-500/30 text-amber-300'
                            }`}>
                              {program.status}
                            </span>
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/30 text-indigo-300">
                              {program.category}
                            </span>
                          </div>
                          <p className="text-white/70 mb-3">{program.description}</p>
                          
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                            <div>
                              <p className="text-white/70 text-xs">Duration</p>
                              <p className="font-semibold">{program.duration}</p>
                            </div>
                            <div>
                              <p className="text-white/70 text-xs">Enrolled</p>
                              <p className="font-semibold">{program.enrolledCount} staff</p>
                            </div>
                            <div>
                              <p className="text-white/70 text-xs">Total Hours</p>
                              <p className="font-semibold">{program.totalHours}h</p>
                            </div>
                            <div>
                              <p className="text-white/70 text-xs">Evaluation</p>
                              <p className="font-semibold text-sm text-cyan-400">{program.evaluationType}</p>
                            </div>
                            <div>
                              <p className="text-white/70 text-xs">Progress</p>
                              <p className="font-semibold text-indigo-400">{program.progress}%</p>
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="mb-3">
                            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full transition-all"
                                style={{ width: `${program.progress}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {program.skills.slice(0, 4).map((skill, i) => (
                              <span key={i} className="px-2 py-1 rounded text-xs bg-white/10 text-white/80">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <button className="p-2 hover:bg-white/10 rounded-lg mt-2">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* PERFORMANCE */}
            {activeNav === 'performance' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Performance Analytics</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Performance Trend */}
                  <GlassCard>
                    <h3 className="text-xl font-bold mb-4">Performance Trend by Department</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={performanceTrendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis stroke="rgba(255,255,255,0.5)" />
                        <YAxis stroke="rgba(255,255,255,0.5)" domain={[3.5, 5]} />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
                        <Legend />
                        <Line type="monotone" dataKey="PAUD" stroke="#EC4899" strokeWidth={2} dot={{ fill: '#EC4899' }} />
                        <Line type="monotone" dataKey="SD" stroke="#3B82F6" strokeWidth={2} dot={{ fill: '#3B82F6' }} />
                        <Line type="monotone" dataKey="SMP" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981' }} />
                        <Line type="monotone" dataKey="SMA" stroke="#F59E0B" strokeWidth={2} dot={{ fill: '#F59E0B' }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </GlassCard>

                  {/* Attendance vs Target */}
                  <GlassCard>
                    <h3 className="text-xl font-bold mb-4">Attendance Performance (Target: 95%)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={attendanceData.slice(0, 8)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                        <YAxis stroke="rgba(255,255,255,0.5)" domain={[80, 100]} />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
                        <Legend />
                        <Bar dataKey="attendance" fill="#10B981" name="Attendance %" radius={[8, 8, 0, 0]} />
                        <Bar dataKey="target" fill="rgba(255,255,255,0.2)" name="Target 95%" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </GlassCard>
                </div>

                {/* Individual Performance */}
                <GlassCard>
                  <h3 className="text-xl font-bold mb-4">Individual Performance Scores</h3>
                  <div className="space-y-3">
                    {dummyEmployees.map((employee) => (
                      <div key={employee.id} className="p-4 rounded-lg bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-semibold">{employee.name}</h4>
                            <p className="text-sm text-white/60">{employee.position}</p>
                          </div>
                          <span className="text-2xl font-bold text-indigo-400">{employee.performanceScore}</span>
                        </div>
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full"
                                style={{ width: `${(employee.performanceScore / 5) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="text-right text-xs text-white/60">
                            Attendance: {employee.attendance}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}

            {/* ANALYTICS */}
            {activeNav === 'analytics' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Comprehensive Analytics Dashboard</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Attendance Distribution */}
                  <GlassCard>
                    <h3 className="text-xl font-bold mb-4">Attendance Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <ScatterChart>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="attendance" name="Attendance %" stroke="rgba(255,255,255,0.5)" />
                        <YAxis dataKey="performanceScore" name="Performance Score" stroke="rgba(255,255,255,0.5)" />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
                        <Scatter name="Teachers" data={dummyEmployees.filter(e => e.category === 'Teacher')} fill="#3B82F6" />
                        <Scatter name="Structural" data={dummyEmployees.filter(e => e.category === 'Structural')} fill="#F59E0B" />
                      </ScatterChart>
                    </ResponsiveContainer>
                  </GlassCard>

                  {/* Program Enrollment by Type */}
                  <GlassCard>
                    <h3 className="text-xl font-bold mb-4">Program Categories Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={[
                        { category: 'Teaching', count: 5, fill: '#3B82F6' },
                        { category: 'Leadership', count: 3, fill: '#F59E0B' },
                        { category: 'Language', count: 2, fill: '#10B981' },
                        { category: 'Attendance', count: 1, fill: '#06B6D4' }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="category" stroke="rgba(255,255,255,0.5)" />
                        <YAxis stroke="rgba(255,255,255,0.5)" />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} />
                        <Bar dataKey="count" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </GlassCard>
                </div>

                {/* Staff by Category */}
                <GlassCard>
                  <h3 className="text-xl font-bold mb-4">Staff Distribution</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <p className="text-white/70 text-sm">Total Teachers</p>
                      <p className="text-3xl font-bold text-blue-400 mt-2">{dummyEmployees.filter(e => e.category === 'Teacher').length}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <p className="text-white/70 text-sm">Kepala Sekolah</p>
                      <p className="text-3xl font-bold text-amber-400 mt-2">{dummyEmployees.filter(e => e.structuralPosition === 'Kepala Sekolah').length}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <p className="text-white/70 text-sm">Wakil Kepala</p>
                      <p className="text-3xl font-bold text-purple-400 mt-2">{dummyEmployees.filter(e => e.structuralPosition === 'Wakil Kepala Sekolah').length}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <p className="text-white/70 text-sm">Avg Performance</p>
                      <p className="text-3xl font-bold text-green-400 mt-2">{avgPerformance}</p>
                    </div>
                  </div>
                </GlassCard>

                {/* Program Progress Summary */}
                <GlassCard>
                  <h3 className="text-xl font-bold mb-4">Program Completion Matrix</h3>
                  <div className="grid gap-3">
                    {dummyPrograms.map((program) => (
                      <div key={program.id} className="p-3 rounded-lg bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-sm">{program.title}</h4>
                            <p className="text-xs text-white/60">{program.category} • {program.enrolledCount} enrolled</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            program.progress === 100 ? 'bg-green-500/30 text-green-300' :
                            program.progress >= 50 ? 'bg-blue-500/30 text-blue-300' :
                            'bg-gray-500/30 text-gray-300'
                          }`}>
                            {program.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full transition-all"
                            style={{ width: `${program.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRPerformanceAppEnhanced;