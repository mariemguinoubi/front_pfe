export interface MedicalImage {
  id: string;
  filename: string;
  uploadDate: string;
  examType: string;
  fileNumber: string; // <-- Nouveau champ
}