import { DollarSign, Calculator, Palette, Globe, TrendingUp, Users, BookOpen } from 'lucide-react'

export const ALL_COURSES = {
  finance: [
    { id: 'fin-300', code: 'FIN 300', name: 'Financial Markets', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'fin-321', code: 'FIN 321', name: 'Investments', credits: 3, prereqs: ['fin-300'], semester: 'Spring Junior', category: 'Core' },
    { id: 'fin-411', code: 'FIN 411', name: 'Corporate Finance', credits: 3, prereqs: ['fin-300'], semester: 'Spring Junior', category: 'Core' },
    { id: 'fin-423', code: 'FIN 423', name: 'Derivatives & Risk Mgmt', credits: 3, prereqs: ['fin-321'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'fin-431', code: 'FIN 431', name: 'International Finance', credits: 3, prereqs: ['fin-321'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'fin-445', code: 'FIN 445', name: 'Fixed Income Securities', credits: 3, prereqs: ['fin-321'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'fin-490', code: 'FIN 490', name: 'Finance Capstone', credits: 3, prereqs: ['fin-411', 'fin-321'], semester: 'Spring Senior', category: 'Capstone' },
  ],
  accountancy: [
    { id: 'accy-301', code: 'ACCY 301', name: 'Financial Reporting I', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'accy-302', code: 'ACCY 302', name: 'Financial Reporting II', credits: 3, prereqs: ['accy-301'], semester: 'Spring Junior', category: 'Core' },
    { id: 'accy-312', code: 'ACCY 312', name: 'Cost Accounting', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'accy-405', code: 'ACCY 405', name: 'Auditing Standards', credits: 3, prereqs: ['accy-302'], semester: 'Spring Junior', category: 'Core' },
    { id: 'accy-410', code: 'ACCY 410', name: 'Taxation I', credits: 3, prereqs: ['accy-301'], semester: 'Spring Junior', category: 'Core' },
    { id: 'accy-411', code: 'ACCY 411', name: 'Taxation II', credits: 3, prereqs: ['accy-410'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'accy-490', code: 'ACCY 490', name: 'Accountancy Capstone', credits: 3, prereqs: ['accy-302', 'accy-405'], semester: 'Spring Senior', category: 'Capstone' },
  ],
  marketing: [
    { id: 'badm-320', code: 'BADM 320', name: 'Marketing Management', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'badm-322', code: 'BADM 322', name: 'Consumer Behavior', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'badm-325', code: 'BADM 325', name: 'Marketing Research', credits: 3, prereqs: ['badm-320'], semester: 'Spring Junior', category: 'Core' },
    { id: 'badm-420', code: 'BADM 420', name: 'Digital Marketing', credits: 3, prereqs: ['badm-320'], semester: 'Spring Junior', category: 'Core' },
    { id: 'badm-425', code: 'BADM 425', name: 'Brand Strategy', credits: 3, prereqs: ['badm-322', 'badm-325'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-428', code: 'BADM 428', name: 'Marketing Analytics', credits: 3, prereqs: ['badm-325'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-490', code: 'BADM 490', name: 'Marketing Capstone', credits: 3, prereqs: ['badm-425'], semester: 'Spring Senior', category: 'Capstone' },
  ],
  is: [
    { id: 'badm-350', code: 'BADM 350', name: 'IT for Networked Orgs', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'badm-352', code: 'BADM 352', name: 'Database Management', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'badm-353', code: 'BADM 353', name: 'Systems Analysis & Design', credits: 3, prereqs: ['badm-350'], semester: 'Spring Junior', category: 'Core' },
    { id: 'badm-452', code: 'BADM 452', name: 'Business Analytics', credits: 3, prereqs: ['badm-352'], semester: 'Spring Junior', category: 'Core' },
    { id: 'badm-455', code: 'BADM 455', name: 'Digital Innovation', credits: 3, prereqs: ['badm-353'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-458', code: 'BADM 458', name: 'Cloud Computing', credits: 3, prereqs: ['badm-352'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-490', code: 'BADM 490', name: 'IS Capstone Project', credits: 3, prereqs: ['badm-353', 'badm-452'], semester: 'Spring Senior', category: 'Capstone' },
  ],
  scm: [
    { id: 'badm-335', code: 'BADM 335', name: 'SCM Fundamentals', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'badm-336', code: 'BADM 336', name: 'Logistics & Transportation', credits: 3, prereqs: ['badm-335'], semester: 'Spring Junior', category: 'Core' },
    { id: 'badm-435', code: 'BADM 435', name: 'Procurement & Sourcing', credits: 3, prereqs: ['badm-335'], semester: 'Fall Senior', category: 'Core' },
    { id: 'badm-438', code: 'BADM 438', name: 'SCM Analytics', credits: 3, prereqs: ['badm-335'], semester: 'Spring Junior', category: 'Elective' },
    { id: 'badm-440', code: 'BADM 440', name: 'Global SCM Strategy', credits: 3, prereqs: ['badm-435'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-442', code: 'BADM 442', name: 'Supply Chain Risk', credits: 3, prereqs: ['badm-335'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-490', code: 'BADM 490', name: 'SCM Capstone', credits: 3, prereqs: ['badm-435', 'badm-438'], semester: 'Spring Senior', category: 'Capstone' },
  ],
  mgmt: [
    { id: 'badm-310', code: 'BADM 310', name: 'Organizational Behavior', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'badm-311', code: 'BADM 311', name: 'Human Resource Mgmt', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'badm-312', code: 'BADM 312', name: 'Strategic Management', credits: 3, prereqs: ['badm-310'], semester: 'Spring Junior', category: 'Core' },
    { id: 'badm-410', code: 'BADM 410', name: 'Entrepreneurship', credits: 3, prereqs: ['badm-310'], semester: 'Spring Junior', category: 'Elective' },
    { id: 'badm-415', code: 'BADM 415', name: 'Leadership & Teams', credits: 3, prereqs: ['badm-310'], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-418', code: 'BADM 418', name: 'Negotiation', credits: 3, prereqs: [], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-490', code: 'BADM 490', name: 'Management Capstone', credits: 3, prereqs: ['badm-312'], semester: 'Spring Senior', category: 'Capstone' },
  ],
  busadmin: [
    { id: 'core-1', code: 'Concentration Course 1', name: 'Major Concentration Course 1', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'core-2', code: 'Concentration Course 2', name: 'Major Concentration Course 2', credits: 3, prereqs: [], semester: 'Fall Junior', category: 'Core' },
    { id: 'core-3', code: 'Concentration Course 3', name: 'Major Concentration Course 3', credits: 3, prereqs: [], semester: 'Spring Junior', category: 'Core' },
    { id: 'core-4', code: 'Concentration Course 4', name: 'Major Concentration Course 4', credits: 3, prereqs: [], semester: 'Spring Junior', category: 'Core' },
    { id: 'elective-1', code: 'Elective 1', name: 'Advanced Elective 1', credits: 3, prereqs: [], semester: 'Fall Senior', category: 'Elective' },
    { id: 'elective-2', code: 'Elective 2', name: 'Advanced Elective 2', credits: 3, prereqs: [], semester: 'Fall Senior', category: 'Elective' },
    { id: 'badm-490', code: 'BADM 490', name: 'Bus Admin Capstone', credits: 3, prereqs: [], semester: 'Spring Senior', category: 'Capstone' },
  ],
}

export const SEMESTERS = [
  'Fall Junior', 'Spring Junior', 'Fall Senior', 'Spring Senior',
  'Fall 5th Year', 'Spring 5th Year',
]

export const MAJOR_INFO = {
  finance: { name: 'Finance', icon: DollarSign, color: 'accent' },
  accountancy: { name: 'Accountancy', icon: Calculator, color: 'secondary' },
  marketing: { name: 'Marketing', icon: Palette, color: 'success' },
  is: { name: 'Information Systems', icon: Globe, color: 'warning' },
  scm: { name: 'Supply Chain Management', icon: TrendingUp, color: 'accent' },
  mgmt: { name: 'Management', icon: Users, color: 'secondary' },
  busadmin: { name: 'Business Administration', icon: BookOpen, color: 'success' },
}